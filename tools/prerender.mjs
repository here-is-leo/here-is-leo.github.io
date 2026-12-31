// Pre-render the default (Persian) content into the static HTML of every page.
// Crawlers and no-JS visitors then see the real content; script.js still re-renders on load.
// Usage: node prerender.mjs <baseURL> <siteDir>
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";

const base = process.argv[2];
const site = process.argv[3];

const PAGES = {
  "index.html": ["hero-content", "hero-avatar", "stats-grid", "skills-tag", "skills-title", "skills-subtitle", "skills-grid", "focus-tag", "focus-title", "focus-subtitle", "focus-grid", "projects-tag", "projects-title", "projects-subtitle", "projects-grid", "donation-badge", "donation-title", "donation-sub", "donateBtn", "donate-message", "about-preview-title", "about-preview-desc", "about-preview-cta", "contact-tag", "contact-title", "contact-subtitle", "contact-grid", "footer-text"],
  "about.html": ["hero-avatar", "about-hero-title", "about-hero-subtitle", "intro-tag", "intro-text", "stats-grid", "edu-tag", "edu-title", "timeline", "about-skills-tag", "about-skills-title", "about-skills-tags", "lang-tag", "lang-title", "lang-tags", "github-tag", "github-text", "github-link", "footer-text"],
  "projects.html": ["projects-hero-title", "projects-hero-subtitle", "projects-grid", "footer-text"],
  "repos.html": ["repos-title", "repos-subtitle", "repos-grid", "footer-text"],
  "resume.html": ["resume-title", "resume-subtitle", "resume-download", "hero-avatar", "resume-content", "footer-text"],
  "blog.html": ["blog-title", "blog-subtitle", "blog-grid", "footer-text"],
};

const browser = await chromium.launch();
for (const [page, ids] of Object.entries(PAGES)) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const p = await ctx.newPage();
  // no motion layer: the plain renderer output is what we want to snapshot
  await p.route(/motion\.js|vendor\/gsap/, (r) => r.abort());
  await p.addInitScript(() => {
    localStorage.setItem("site-design", "classic");
    localStorage.setItem("site-theme", "dark");
    localStorage.setItem("site-lang", "fa");
  });
  await p.goto(base + page, { waitUntil: "load" });
  await p.waitForTimeout(2600);
  const result = await p.evaluate((ids) => {
    // undo the fallback-system decorations so the snapshot is plain markup
    document.querySelectorAll("[data-split]").forEach((h) => {
      h.innerHTML = h.textContent.trim().replace(/\s+/g, " ");
      h.removeAttribute("data-split");
      h.classList.remove("split-ready", "split-in");
    });
    const strip = (el) => {
      [...el.classList].forEach((c) => {
        if (/^(reveal|split-|visible|is-)/.test(c)) el.classList.remove(c);
      });
      if (el.getAttribute("style") && !/width:\s*\d+%/.test(el.getAttribute("style"))) el.removeAttribute("style"); // keep skill-bar widths
    };
    const out = {};
    for (const id of ids) {
      const el = document.getElementById(id);
      if (!el) { out[id] = null; continue; }
      const clone = el.cloneNode(true);
      strip(clone);
      clone.querySelectorAll("*").forEach(strip);
      if (id === "hero-avatar") clone.querySelectorAll("span").forEach((s) => s.remove());
      const img = clone.querySelector("img");
      if (img) { img.setAttribute("width", "240"); img.setAttribute("height", "240"); img.setAttribute("src", "logo-256.webp"); img.setAttribute("srcset", "logo-256.webp 1x, logo-512.webp 2x"); img.removeAttribute("style"); }
      // typewriter: first phrase as static text + cursor
      const tw = clone.querySelector(".typewriter");
      if (tw) tw.innerHTML = '<span>' + (tw.textContent || "").trim() + '</span><span class="cursor"></span>';
      out[id] = clone.innerHTML.replace(/\s+/g, " ").trim();
    }
    return out;
  }, ids);
  await ctx.close();

  const file = path.join(site, page);
  let html = fs.readFileSync(file, "utf8");
  let injected = 0;
  for (const id of ids) {
    const content = result[id];
    if (content == null) { console.log("  ! missing container", page, id); continue; }
    // find the opening tag, then its matching closing tag (balanced, same tag name)
    const open = new RegExp('<([a-z][a-z0-9]*)[^>]*\\bid="' + id + '"[^>]*>');
    const m = html.match(open);
    if (!m) { console.log("  ! container not found in source", page, id); continue; }
    const start = m.index + m[0].length;
    const tag = m[1];
    const reTag = new RegExp('<(/?)' + tag + '(?=[\\s>])', "g");
    reTag.lastIndex = start;
    let depth = 1, end = -1, t;
    while ((t = reTag.exec(html))) {
      depth += t[1] ? -1 : 1;
      if (depth === 0) { end = t.index; break; }
    }
    if (end < 0) { console.log("  ! unbalanced container", page, id); continue; }
    html = html.slice(0, start) + (content || "") + html.slice(end);
    injected++;
  }
  fs.writeFileSync(file, html);
  console.log(page, "containers injected:", injected, "/", ids.length);
}
await browser.close();
