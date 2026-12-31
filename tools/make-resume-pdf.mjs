// Generate the downloadable résumé PDFs from the live résumé page (both languages).
// The page is rendered with JavaScript (content.js → script.js), switched to print media
// (print.css) and saved with Chromium's PDF engine.
// Usage: NODE_PATH=<global node_modules> node make-resume-pdf.mjs <baseURL> <siteDir>
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";

const base = process.argv[2];
const site = process.argv[3];
const OUT = { fa: "Ilia-Farahani-Resume.pdf", en: "Ilia-Farahani-Resume-EN.pdf" };

const browser = await chromium.launch();
for (const [lang, file] of Object.entries(OUT)) {
  const ctx = await browser.newContext({ viewport: { width: 1100, height: 1400 } });
  const page = await ctx.newPage();
  await page.addInitScript((l) => {
    localStorage.setItem("site-lang", l);
    localStorage.setItem("site-design", "classic");
    localStorage.setItem("site-theme", "dark");
  }, lang);
  await page.goto(base + "resume.html", { waitUntil: "load" });
  await page.waitForFunction(() => window.__siteReady === true, null, { timeout: 15000 }).catch(() => {});
  await page.waitForTimeout(3000);
  // the motion layer folds everything to its resting state on beforeprint
  await page.evaluate(() => window.dispatchEvent(new Event("beforeprint")));
  await page.emulateMedia({ media: "print" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(500);
  const pdf = await page.pdf({ format: "A4", printBackground: true, preferCSSPageSize: true, displayHeaderFooter: false });
  fs.writeFileSync(path.join(site, file), pdf);
  console.log(file, (pdf.length / 1024).toFixed(1) + " KB");
  await ctx.close();
}
await browser.close();
