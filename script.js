function getLang() {
  try {
    return localStorage.getItem("site-lang") || "fa";
  } catch (e) {
    return "fa";
  }
}
function setLang(e) {
  try {
    localStorage.setItem("site-lang", e);
  } catch (e) {}
}
function getTheme() {
  if (document.documentElement.getAttribute("data-design") === "bauhaus") return "light";
  try {
    return localStorage.getItem("site-theme") || "dark";
  } catch (e) {
    return "dark";
  }
}
function setTheme(e) {
  if (document.documentElement.getAttribute("data-design") === "bauhaus") return;
  try {
    localStorage.setItem("site-theme", e);
  } catch (e) {}
  document.documentElement.dataset.theme = e;
}
function isMobile() {
  return window.innerWidth < 768 || /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent);
}
function isLowPerformance() {
  // Low-end devices only: very few cores or very little memory. (Platform name is not a signal —
  // the previous "is Windows" rule switched the cinematic effects off for most visitors.)
  const e = (window.navigator.hardwareConcurrency || 8) <= 2,
    t = window.navigator.deviceMemory && window.navigator.deviceMemory <= 2;
  return e || !!t;
}
function el(e, t, n) {
  const a = document.createElement(e);
  return (t && (a.className = t), void 0 !== n && (a.innerHTML = n), a);
}
function safe(e, t) {
  try {
    t();
  } catch (t) {
    console.error("❌ render step failed: " + e, t);
  }
}
function iconSVG(e) {
  return (
    "<svg class='icon-svg' viewBox='0 0 24 24' aria-hidden='true' fill='none' stroke='currentColor' stroke-width='1.7' stroke-linecap='round' stroke-linejoin='round'>" +
    ({
      python:
        "<path d='M12 3c-3 0-3 2-3 3v2h4v1H7c-3 0-3 2-3 4s1 3 3 3h2v-2H7c-1 0-1-2 0-2h5c2 0 3-1 3-3V6c0-2-1-3-3-3Z'/><path d='M15 21c3 0 3-2 3-3v-2h-4v-1h6c3 0 3-2 3-4s-1-3-3-3h-2v2h2c1 0 1 2 0 2h-5c-2 0-3 1-3 3v4c0 2 1 3 3 3Z'/>",
      csharp: "<path d='M9 3 7 21M17 3l-2 18M4 9h16M3 15h16'/>",
      linux: "<rect x='3' y='4' width='18' height='13' rx='2'/><path d='M8 21h8M12 17v4'/>",
      kali: "<path d='M12 3 20 6v5c0 5-3.5 8-8 10-4.5-2-8-5-8-10V6l8-3Z'/><path d='m8 12 2.5 2.5L16 9'/>",
      html: "<circle cx='12' cy='12' r='9'/><path d='M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18'/>",
      js: "<path d='M5 4h12a2 2 0 0 1 2 2v14H7a2 2 0 0 1-2-2V4Z'/><path d='M5 18a2 2 0 0 1 2-2h12M9 8h6M9 12h6'/>",
      node: "<path d='m14 6 4 4M13 7a4 4 0 0 0-5 5l-5 5a2 2 0 1 0 3 3l5-5a4 4 0 0 0 5-5l-3 3-3-3 3-3Z'/>",
      sql: "<rect x='3' y='4' width='18' height='6' rx='1'/><rect x='3' y='14' width='18' height='6' rx='1'/><path d='M7 7h.01M7 17h.01'/>",
      wordpress: "<circle cx='12' cy='12' r='9'/><path d='M12 3v18M3 12h18'/>",
      security: "<path d='M12 3 20 6v5c0 5-3.5 8-8 10-4.5-2-8-5-8-10V6l8-3Z'/><path d='m8 12 2.5 2.5L16 9'/>",
      book: "<path d='M5 4h12a2 2 0 0 1 2 2v14H7a2 2 0 0 1-2-2V4Z'/><path d='M5 18a2 2 0 0 1 2-2h12'/>",
      tools: "<path d='m14 6 4 4M13 7a4 4 0 0 0-5 5l-5 5a2 2 0 1 0 3 3l5-5a4 4 0 0 0 5-5l-3 3-3-3 3-3Z'/>",
      opensource: "<path d='M12 21V10M12 15c-5 0-7-3-7-7 4 0 7 2 7 7ZM12 12c0-5 3-7 7-7 0 4-2 7-7 7Z'/>",
      internship: "<circle cx='12' cy='12' r='9'/><circle cx='12' cy='12' r='5'/><circle cx='12' cy='12' r='1'/>",
      email: "<rect x='3' y='5' width='18' height='14' rx='2'/><path d='m3 7 9 6 9-6'/>",
      phone: "<rect x='7' y='2' width='10' height='20' rx='2'/><path d='M11 18h2'/>",
      location: "<path d='M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z'/><circle cx='12' cy='10' r='2'/>",
      github: "<path d='M4 13a8 8 0 1 1 16 0v4c0 1-1 2-2 2s-2-1-2-2v-2m-4 4v-5m-4 3v-3m-4 3v-3'/>",
      coffee: "<path d='M4 9h13a3 3 0 0 1 0 6h-1M4 9v7a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3V9M4 9V6h13v3'/>",
      target: "<circle cx='12' cy='12' r='9'/><circle cx='12' cy='12' r='5'/><circle cx='12' cy='12' r='1'/>",
      docker: "<path d='M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z'/><path d='m3.3 7 8.7 5 8.7-5M12 22V12'/>",
      ai: "<circle cx='12' cy='12' r='3'/><path d='M12 9V4M12 15v5M9 12H4M15 12h5M9.5 9.5 6 6M14.5 9.5 18 6M9.5 14.5 6 18M14.5 14.5 18 18'/>",
      finance: "<path d='M3 3v18h18'/><path d='M7 15v3M12 10v8M17 6v12'/>",
    }[String(e || "")] || "<circle cx='12' cy='12' r='8'/><path d='M12 8v8M8 12h8'/>") +
    "</svg>"
  );
}
function getIconFallback(e) {
  return (
    {
      python: "Py",
      csharp: "C#",
      linux: "Ln",
      kali: "Kl",
      html: "Ht",
      js: "JS",
      node: "Nd",
      sql: "SQ",
      wordpress: "WP",
      security: "Sc",
      book: "Bk",
      tools: "Tl",
      opensource: "OS",
      internship: "In",
      email: "Em",
      phone: "Ph",
      location: "Lc",
      github: "Gh",
      coffee: "☕",
      target: "🎯",
      docker: "Dk",
      ai: "AI",
      finance: "$",
    }[e] || "•"
  );
}
function applyMeta(e, t) {
  ((document.documentElement.lang = e.lang), (document.documentElement.dir = e.dir), (document.body.dir = e.dir));
  const n = e[t],
    // the blog has no entry in SITE, so it gets dedicated meta; other pages use their section title
    a =
      "about" === t
        ? e.meta.titleAbout
        : "blog" === t
          ? e.meta.titleBlog
          : n && n.title
            ? n.title + " | " + e.hero.name
            : e.meta.titleHome,
    o =
      "about" === t
        ? e.meta.descAbout
        : "blog" === t
          ? e.meta.descBlog
          : n && n.subtitle
            ? n.subtitle
            : e.meta.descHome;
  document.title = a;
  const i = document.querySelector('meta[name="description"]');
  i && i.setAttribute("content", o);
}
function renderNav(e, t) {
  const n = "about" === t ? "index.html" : "#home";
  document.querySelectorAll("[data-nav-home]").forEach((t) => {
    ((t.textContent = e.nav.home), (t.href = n));
  });
  const a = {
    "data-nav-skills": ["skills", "about" === t ? "index.html#skills" : "#skills"],
    "data-nav-projects": ["projects", "projects.html"],
    "data-nav-contact": ["contact", "about" === t ? "index.html#contact" : "#contact"],
    "data-nav-about": ["about", "about.html"],
    "data-nav-blog": ["blog", "blog.html"],
    "data-nav-repos": ["repos", "repos.html"],
    "data-nav-resume": ["resume", "resume.html"],
  };
  (Object.entries(a).forEach(([t, [n, a]]) => {
    document.querySelectorAll("[" + t + "]").forEach((t) => {
      ((t.textContent = e.nav[n]), (t.href = a));
    });
  }),
    document.querySelectorAll("[data-lang-toggle]").forEach((t) => {
      t.textContent = "fa" === e.lang ? "EN" : "fa";
    }),
    document.querySelectorAll("[data-theme-toggle]").forEach(function (e) {
      var t = "light" === getTheme();
      e.setAttribute("aria-label", t ? "فعال‌سازی تم تاریک" : "فعال‌سازی تم روشن");
      var n = e.querySelector(".theme-icon");
      n && (n.textContent = t ? "☾" : "☼");
    }),
    // breadcrumbs + static page strings, translated from the `ui` section of content.js
    (function () {
      var page = document.body.dataset.page || "home",
        ui = (e.ui && e.ui[page]) || {};
      document.querySelectorAll("[data-breadcrumb-home]").forEach(function (n) {
        n.textContent = e.nav.home;
      });
      document.querySelectorAll("[data-breadcrumb-current]").forEach(function (n) {
        e.nav[page] && (n.textContent = e.nav[page]);
      });
      document.querySelectorAll("[data-i18n]").forEach(function (n) {
        var key = n.dataset.i18n,
          v = ui[key] || (e.ui && e.ui.common && e.ui.common[key]);
        "string" == typeof v && (n.textContent = v);
      });
    })());
}
var twInterval = null;
function startTypewriter(e, t) {
  if (t && e && e.length) {
    twInterval && clearTimeout(twInterval);
    var n = t.childNodes[0];
    (n && n.nodeType === Node.TEXT_NODE) || ((n = document.createTextNode("")), t.insertBefore(n, t.firstChild));
    var a = t.querySelector(".cursor");
    a || (((a = document.createElement("span")).className = "cursor"), t.appendChild(a));
    var o = 0,
      i = 0,
      r = !1;
    !(function t() {
      var a = e[o] || "";
      if (r) {
        if ((i--, (n.textContent = a.substring(0, i)), i <= 0))
          return ((r = !1), (o = (o + 1) % e.length), (i = 0), void (twInterval = setTimeout(t, 300)));
        twInterval = setTimeout(t, 30 + 30 * Math.random());
      } else {
        if ((i++, (n.textContent = a.substring(0, i)), i >= a.length)) return ((r = !0), void (twInterval = setTimeout(t, 1800)));
        twInterval = setTimeout(t, 60 + 60 * Math.random());
      }
    })();
  }
}
function faDigits(e) {
  return "fa" === document.documentElement.lang ? String(e).replace(/\d/g, function (e) { return "۰۱۲۳۴۵۶۷۸۹"[e]; }) : String(e);
}
function animateCounters() {
  document.querySelectorAll("[data-count]").forEach(function (e) {
    var t = parseInt(e.dataset.count, 10) || 0,
      n = e.dataset.suffix || "",
      a = performance.now();
    requestAnimationFrame(function o(i) {
      var r = Math.min((i - a) / 1500, 1),
        l = 1 - Math.pow(1 - r, 3);
      ((e.textContent = faDigits(Math.floor(l * t)) + n), r < 1 && requestAnimationFrame(o));
    });
  });
}
function initSplitTitles() {
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches)
    if (
      (document.querySelectorAll(".section-head h2, .about-hero h1").forEach(function (e) {
        if ("done" !== e.dataset.split && e.textContent.trim()) {
          e.dataset.split = "done";
          var t = e.textContent.split(/\s+/).filter(Boolean);
          ((e.innerHTML = t
            .map(function (e, t) {
              return '<span class="split-word" style="transition-delay:' + 0.045 * t + 's">' + e + "</span>";
            })
            .join(" ")),
            e.classList.add("split-ready"));
        }
      }),
      "IntersectionObserver" in window)
    ) {
      var e = new IntersectionObserver(
        function (t) {
          t.forEach(function (t) {
            t.isIntersecting && (t.target.classList.add("split-in"), e.unobserve(t.target));
          });
        },
        { threshold: 0.4 },
      );
      document.querySelectorAll(".split-ready:not(.split-in)").forEach(function (t) {
        e.observe(t);
      });
    } else
      document.querySelectorAll(".split-ready").forEach(function (e) {
        e.classList.add("split-in");
      });
}
function initReveal() {
  if (!("IntersectionObserver" in window))
    return (
      document.querySelectorAll(".reveal").forEach(function (e) {
        e.classList.add("visible");
      }),
      void animateCounters()
    );
  var e = new IntersectionObserver(
    function (t) {
      t.forEach(function (t) {
        t.isIntersecting &&
          (t.target.classList.add("visible"),
          ("stats-section" === t.target.id || t.target.closest("#stats-section")) && animateCounters(),
          e.unobserve(t.target));
      });
    },
    { threshold: 0.15 },
  );
  document.querySelectorAll(".reveal").forEach(function (t) {
    e.observe(t);
  });
}
function initRipple() {
  document.querySelectorAll(".btn, .donate-btn").forEach(function (e) {
    e.addEventListener("click", function (e) {
      var t = document.createElement("span");
      t.className = "ripple";
      var n = this.getBoundingClientRect(),
        a = Math.max(n.width, n.height),
        o = (e.clientX || n.left) - n.left - a / 2,
        i = (e.clientY || n.top) - n.top - a / 2;
      ((t.style.width = t.style.height = a + "px"),
        (t.style.left = o + "px"),
        (t.style.top = i + "px"),
        this.appendChild(t),
        setTimeout(function () {
          t.remove();
        }, 800));
    });
  });
}
function initSpotlights() {
  isMobile() ||
    document.querySelectorAll(".skill-card,.focus-card,.project-card,.contact-card,.stat-card").forEach(function (e) {
      e.addEventListener("pointermove", function (t) {
        var n = e.getBoundingClientRect();
        (e.style.setProperty("--mx", t.clientX - n.left + "px"), e.style.setProperty("--my", t.clientY - n.top + "px"));
      });
    });
}
function initParallax() {
  var e = document.querySelector(".hero-text");
  if (e && !window.matchMedia("(prefers-reduced-motion: reduce)").matches && !isMobile()) {
    var t = !1;
    window.addEventListener(
      "scroll",
      function () {
        t ||
          ((t = !0),
          requestAnimationFrame(function () {
            var n = Math.min(window.scrollY, 520);
            ((e.style.transform = "translateY(" + 0.08 * n + "px) scale(" + (1 - 8e-5 * n) + ")"),
              (e.style.opacity = String(1 - n / 700)),
              (t = !1));
          }));
      },
      { passive: !0 },
    );
  }
}
function initCinematicMotion() {
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches && !isMobile() && !isLowPerformance()) {
    document.querySelectorAll(".particle-field,.cursor-glow,.custom-cursor,.cursor-trail").forEach(function (e) {
      e.remove();
    });
    var a = document.createElement("div");
    ((a.className = "custom-cursor"),
      (a.innerHTML = '<span class="custom-cursor-ring"></span><span class="custom-cursor-dot"></span>'),
      document.body.appendChild(a),
      document.body.classList.add("has-custom-cursor"));
    var o = a.querySelector(".custom-cursor-ring"),
      i = a.querySelector(".custom-cursor-dot"),
      u = window.innerWidth / 2,
      m = window.innerHeight / 2,
      p = u,
      v = m,
      g = !1;
    (document.addEventListener("pointermove", function (e) {
      ((u = e.clientX),
        (m = e.clientY),
        g || ((g = !0), a.classList.add("is-visible")),
        (i.style.transform = "translate3d(" + u + "px," + m + "px,0) translate(-50%,-50%)"));
    }),
      document.addEventListener("pointerleave", function () {
        ((g = !1), a.classList.remove("is-visible"));
      }),
      (function e() {
        ((p += 0.1 * (u - p)),
          (v += 0.1 * (m - v)),
          (o.style.transform = "translate3d(" + p + "px," + v + "px,0) translate(-50%,-50%)"),
          requestAnimationFrame(e));
      })());
    var b = [
      "a",
      "button",
      ".btn",
      ".project-card",
      ".skill-card",
      ".focus-card",
      ".contact-card",
      "input",
      "textarea",
      ".repo-card",
      ".blog-post-card",
      ".timeline-item",
      ".nav-links a",
      ".brand",
      ".donate-btn",
      ".project-link",
    ].join(",");
    document.querySelectorAll(b).forEach(function (e) {
      (e.addEventListener("pointerenter", function () {
        a.classList.add("is-hover");
      }),
        e.addEventListener("pointerleave", function () {
          a.classList.remove("is-hover");
        }));
    });
    (document.querySelectorAll("p, h1, h2, h3, li, .form-field input, .form-field textarea").forEach(function (e) {
      (e.addEventListener("pointerenter", function () {
        a.classList.add("is-text");
      }),
        e.addEventListener("pointerleave", function () {
          a.classList.remove("is-text");
        }));
    }),
      document.querySelectorAll("a, button, .btn, .donate-btn").forEach(function (e) {
        (e.addEventListener("pointerdown", function () {
          a.classList.add("is-active");
        }),
          e.addEventListener("pointerup", function () {
            a.classList.remove("is-active");
          }));
      }),
      document.querySelectorAll(".btn, .donate-btn").forEach(function (e) {
        (e.classList.add("is-magnetic"),
          e.addEventListener("pointermove", function (t) {
            var n = e.getBoundingClientRect(),
              a = 0.25 * (t.clientX - n.left - n.width / 2),
              o = 0.35 * (t.clientY - n.top - n.height / 2);
            e.style.transform = "translate3d(" + a + "px," + o + "px,0)";
          }),
          e.addEventListener("pointerleave", function () {
            e.style.transform = "translate3d(0,0,0)";
          }));
      }),
      document.querySelectorAll(".project-card,.skill-card,.focus-card,.contact-card").forEach(function (e) {
        var t = 0,
          n = 0,
          a = 0,
          o = 0,
          i = 0,
          r = 0,
          l = 0,
          s = 0,
          c = null;
        function d() {
          ((a += 0.12 * (t - a)),
            (o += 0.12 * (n - o)),
            (l += 0.12 * (i - l)),
            (s += 0.12 * (r - s)),
            (e.style.transform =
              "perspective(800px) rotateX(" + o + "deg) rotateY(" + a + "deg) translate3d(" + l + "px," + (s - 5) + "px,0)"),
            (c =
              Math.abs(t - a) > 0.01 || Math.abs(n - o) > 0.01 || Math.abs(i - l) > 0.05 || Math.abs(r - s) > 0.05
                ? requestAnimationFrame(d)
                : null));
        }
        (e.addEventListener("pointermove", function (a) {
          var o = e.getBoundingClientRect();
          ((t = 4 * ((a.clientX - o.left) / o.width - 0.5)),
            (n = -4 * ((a.clientY - o.top) / o.height - 0.5)),
            (i = 10 * ((a.clientX - o.left) / o.width - 0.5)),
            (r = 10 * ((a.clientY - o.top) / o.height - 0.5)),
            c || (c = requestAnimationFrame(d)));
        }),
          e.addEventListener("pointerleave", function () {
            ((t = 0), (n = 0), (i = 0), (r = 0), c || (c = requestAnimationFrame(d)));
          }));
      }));
  }
}
function initAmbientOptimization() {
  /* orbs are painted as gradients now — nothing left to soften */
}
function renderIcon(e, t) {
  return isMobile()
    ? `<span class="${t || "icon"} icon-fallback">${getIconFallback(e)}</span>`
    : `<span class="${t || "icon"}">${iconSVG(e)}</span>`;
}
function buildProjectLinks(e, t) {
  var n = el("div", "project-links");
  if (e.url || e.href) {
    var a = el("a", "project-link", t ? "مشاهده در گیت‌هاب ↗" : "View on GitHub ↗");
    ((a.href = e.url || e.href), (a.target = "_blank"), (a.rel = "noopener"), n.appendChild(a));
  }
  if (e.live) {
    var o = el("a", "project-link project-link-live live-preview-trigger", t ? "🌐 مشاهده سایت ↗" : "🌐 Live Demo ↗");
    ((o.href = e.live), (o.target = "_blank"), (o.rel = "noopener"), n.appendChild(o));
  }
  return n;
}
function renderHome(e) {
  if (e) {
    var t = "fa" === e.lang;
    (safe("hero", function () {
      var t = document.getElementById("hero-content");
      if (t) {
        ((t.innerHTML = ""),
          (t.style.display = "block"),
          (t.style.width = "100%"),
          (t.style.maxWidth = "100%"),
          t.appendChild(el("span", "eyebrow", '<span class="pulse-dot"></span> ' + e.hero.eyebrow)),
          t.appendChild(el("h1", null, e.hero.title1 + ' <span class="accent-name">' + e.hero.name + "</span> " + e.hero.title2)));
        var n = el("div", "typewriter", "<span></span>");
        (t.appendChild(n), t.appendChild(el("p", null, e.hero.subtitle)));
        var a = el("div", "hero-cta"),
          o = el("a", "btn btn-primary", e.hero.cta1);
        o.href = "projects.html";
        var i = el("a", "btn btn-secondary", e.hero.cta2);
        ((i.href = "about.html"),
          a.append(o, i),
          t.appendChild(a),
          // GSAP layer (motion.js) starts the typewriter inside the hero intro timeline
          window.SiteMotion && SiteMotion.active
            ? SiteMotion.typewriter(e.hero.typewriter, n)
            : setTimeout(function () {
                startTypewriter(e.hero.typewriter, n);
              }, 600));
      }
    }),
      safe("avatar", function () {
        var t = document.getElementById("hero-avatar");
        if (t) {
          t.innerHTML =
            '<img src="logo-256.webp" srcset="logo-256.webp 1x, logo-512.webp 2x" alt="Ilia Farahani" width="240" height="240" decoding="async"><span>' + e.hero.name.trim().charAt(0) + "</span>";
          var n = t.querySelector("span");
          n && (n.style.display = "none");
        }
      }),
      safe("stats", function () {
        var t = document.getElementById("stats-grid");
        t &&
          e.stats &&
          ((t.innerHTML = ""),
          e.stats.forEach(function (e, n) {
            var a = el("div", "stat-card reveal reveal-delay-" + n, "");
            ((a.innerHTML =
              '<div class="number" data-count="' +
              e.number +
              '" data-suffix="' +
              e.suffix +
              '">0' +
              e.suffix +
              '</div><div class="label">' +
              e.label +
              "</div>"),
              t.appendChild(a));
          }));
      }),
      safe("skills", function () {
        if (e.skills) {
          var n = document.getElementById("skills-tag");
          n && (n.innerHTML = '<span class="dot"></span> ' + e.skills.tag);
          var a = document.getElementById("skills-title");
          a && (a.textContent = e.skills.title);
          var o = document.getElementById("skills-subtitle");
          o && (o.textContent = e.skills.subtitle);
          var i = document.getElementById("skills-grid");
          i &&
            ((i.innerHTML = ""),
            e.skills.items.forEach(function (e, n) {
              var a = el("div", "skill-card reveal reveal-delay-" + (n % 4)),
                o = e.level || 0;
              ((a.innerHTML = `\n          ${renderIcon(e.icon, "icon")}\n          <h3>${e.title}</h3>\n          <p>${e.desc}</p>\n          <div class="skill-level">\n            <div class="bar" style="width: ${o}%;" data-level="${o}"></div>\n          </div>\n          <div class="level-label">\n            <span>${t ? "مبتدی" : "Beginner"}</span>\n            <span>${o}%</span>\n            <span>${t ? "حرفه‌ای" : "Advanced"}</span>\n          </div>\n        `),
                i.appendChild(a));
            }));
        }
      }),
      safe("focus", function () {
        if (e.focus) {
          var t = document.getElementById("focus-tag");
          t && (t.innerHTML = '<span class="dot"></span> ' + e.focus.tag);
          var n = document.getElementById("focus-title");
          n && (n.textContent = e.focus.title);
          var a = document.getElementById("focus-subtitle");
          a && (a.textContent = e.focus.subtitle);
          var o = document.getElementById("focus-grid");
          o &&
            ((o.innerHTML = ""),
            e.focus.items.forEach(function (e, t) {
              var n = el("div", "focus-card reveal reveal-delay-" + (t % 4));
              ((n.innerHTML = `\n          ${renderIcon(e.icon, "icon")}\n          <h3>${e.title}</h3>\n          <p>${e.desc}</p>\n        `),
                o.appendChild(n));
            }));
        }
      }),
      safe("projects", function () {
        if (e.projects) {
          var n = document.getElementById("projects-tag");
          n && (n.innerHTML = '<span class="dot"></span> ' + e.projects.tag);
          var a = document.getElementById("projects-title");
          a && (a.textContent = e.projects.title);
          var o = document.getElementById("projects-subtitle");
          o && (o.textContent = e.projects.subtitle);
          var i = document.getElementById("projects-grid");
          i &&
            ((i.innerHTML = ""),
            e.projects.items.forEach(function (e) {
              var n = el("div", "project-card reveal reveal-delay-0"),
                a = el("div", "project-head"),
                o = el("a", "project-title-link", (e.icon ? e.icon + " " : "") + e.title);
              ((o.href = "projects.html"),
                (o.style.textDecoration = "none"),
                (o.style.color = "inherit"),
                a.appendChild(o),
                e.date && a.append(el("span", "project-date", e.date)));
              var r = el("p", null, e.desc);
              if (e.bullets && e.bullets.length > 0) {
                var l = el("ul", "project-bullets");
                (e.bullets.forEach(function (e) {
                  var t = el("li", null, e);
                  l.appendChild(t);
                }),
                  n.appendChild(l));
              }
              var s = el("div", "tech-tags");
              ((e.tech || []).forEach(function (e) {
                s.appendChild(el("span", null, e));
              }),
                n.append(a, r, s));
              var c = buildProjectLinks(e, t);
              (c && n.appendChild(c), i.appendChild(n));
            }));
        }
      }),
      safe("donation", function () {
        if (e.donation) {
          var t = document.getElementById("donation-badge");
          t && (t.innerHTML = '<span class="badge-dot"></span> ' + e.donation.badge);
          var n = document.getElementById("donation-title");
          n && (n.innerHTML = e.donation.title1 + '<br><span class="highlight">' + e.donation.title2 + "</span>");
          var a = document.getElementById("donation-sub");
          a && (a.innerHTML = e.donation.sub);
          var o = document.getElementById("donateBtn");
          o &&
            (o.innerHTML = `<span class="icon">${renderIcon("coffee", "icon")}</span><span class="btn-text">${e.donation.btnText}</span>`);
          var i = document.getElementById("donate-message");
          i && (i.innerHTML = `<span class="emoji">${renderIcon("target", "icon")}</span><span>${e.donation.msg}</span>`);
        }
      }),
      safe("aboutPreview", function () {
        if (e.aboutPreview) {
          var t = document.getElementById("about-preview-title");
          t && (t.textContent = e.aboutPreview.title);
          var n = document.getElementById("about-preview-desc");
          n && (n.textContent = e.aboutPreview.desc);
          var a = document.getElementById("about-preview-cta");
          a && (a.textContent = e.aboutPreview.cta);
        }
      }),
      safe("contact", function () {
        if (e.contact) {
          var t = document.getElementById("contact-tag");
          t && (t.innerHTML = '<span class="dot"></span> ' + e.contact.tag);
          var n = document.getElementById("contact-title");
          n && (n.textContent = e.contact.title);
          var a = document.getElementById("contact-subtitle");
          a && (a.textContent = e.contact.subtitle);
          var o = document.getElementById("contact-grid");
          o &&
            ((o.innerHTML = ""),
            e.contact.items.forEach(function (e, t) {
              var n = el(e.href ? "a" : "div", "contact-card reveal reveal-delay-" + (t % 4));
              (e.href && ((n.href = e.href), e.href.startsWith("http") && ((n.target = "_blank"), (n.rel = "noopener"))),
                (n.innerHTML = `\n          ${renderIcon(e.icon, "icon")}\n          <div>\n            <div class="label">${e.label}</div>\n            <div class="value">${e.value}</div>\n          </div>\n        `),
                o.appendChild(n));
            }));
        }
      }),
      safe("footer", function () {
        var t = document.getElementById("footer-text");
        t && e.footer && (t.textContent = e.footer);
      }));
  } else console.error("❌ renderHome: data is undefined!");
}
function renderAbout(e) {
  e &&
    (safe("about-hero", function () {
      var t = document.getElementById("about-hero-title"),
        n = document.getElementById("about-hero-subtitle"),
        a = document.getElementById("hero-avatar");
      if ((t && (t.textContent = e.about.heroTitle), n && (n.textContent = e.about.heroSubtitle), a)) {
        a.innerHTML =
          '<img src="logo-256.webp" srcset="logo-256.webp 1x, logo-512.webp 2x" alt="Ilia Farahani" width="240" height="240" decoding="async"><span>' + e.hero.name.trim().charAt(0) + "</span>";
        var o = a.querySelector("span");
        o && (o.style.display = "none");
      }
    }),
    safe("about-intro", function () {
      var t = document.getElementById("intro-tag"),
        n = document.getElementById("intro-text");
      (t && (t.innerHTML = '<span class="dot"></span> ' + e.about.introTag), n && (n.textContent = e.about.intro));
    }),
    safe("about-stats", function () {
      // about.html has the stats band in its markup; fill it with the same numbers as the home page
      var t = document.getElementById("stats-grid");
      t && !t.innerHTML.trim() && e.stats && e.stats.forEach(function (n, a) {
        var o = el("div", "stat-card reveal reveal-delay-" + a, "");
        ((o.innerHTML =
          '<div class="number" data-count="' + n.number + '" data-suffix="' + n.suffix + '">' + faDigits(0) + n.suffix + '</div><div class="label">' + n.label + "</div>"),
          t.appendChild(o));
      });
    }),
    safe("about-timeline", function () {
      var t = document.getElementById("edu-tag"),
        n = document.getElementById("edu-title");
      (t && (t.innerHTML = '<span class="dot"></span> ' + e.about.eduTag), n && (n.textContent = e.about.eduTitle));
      var a = document.getElementById("timeline");
      a &&
        ((a.innerHTML = ""),
        e.about.timeline.forEach(function (e, t) {
          var n = el("div", "timeline-item reveal reveal-delay-" + (t % 3));
          (n.append(el("h3", null, e.title), el("span", "sub", e.sub), el("p", null, e.desc)), a.appendChild(n));
        }));
    }),
    safe("about-skills", function () {
      var t = document.getElementById("about-skills-tag"),
        n = document.getElementById("about-skills-title");
      (t && (t.innerHTML = '<span class="dot"></span> ' + e.about.skillsTag), n && (n.textContent = e.about.skillsTitle));
      var a = document.getElementById("about-skills-tags");
      a &&
        ((a.innerHTML = ""),
        e.about.skillsList.forEach(function (e) {
          a.appendChild(el("span", null, e));
        }));
    }),
    safe("about-lang", function () {
      var t = document.getElementById("lang-tag"),
        n = document.getElementById("lang-title");
      (t && (t.innerHTML = '<span class="dot"></span> ' + e.about.langTag), n && (n.textContent = e.about.langTitle));
      var a = document.getElementById("lang-tags");
      a &&
        ((a.innerHTML = ""),
        e.about.langList.forEach(function (e) {
          a.appendChild(el("span", null, e));
        }));
    }),
    safe("about-github", function () {
      var t = document.getElementById("github-tag"),
        n = document.getElementById("github-text"),
        a = document.getElementById("github-link");
      (t && (t.innerHTML = '<span class="dot"></span> ' + e.about.githubTag),
        n && (n.textContent = e.about.githubText),
        a && ((a.textContent = e.about.githubLinkText), (a.href = "https://" + e.about.githubLinkText)));
    }),
    safe("about-footer", function () {
      var t = document.getElementById("footer-text");
      t && (t.textContent = e.footer);
    }));
}
function renderProjects(e) {
  if (e) {
    var t = "fa" === e.lang;
    (safe("projects-page", function () {
      // hero copy (projects.html) so the page no longer needs its own inline renderer
      var hero = { "projects-hero-title": e.projects.title, "projects-hero-subtitle": e.projects.subtitle };
      Object.keys(hero).forEach(function (id) {
        var elById = document.getElementById(id);
        elById && hero[id] && (elById.textContent = hero[id]);
      });
      var n = document.getElementById("projects-grid-page") || document.getElementById("projects-grid");
      n &&
        ((n.innerHTML = ""),
        (e.projects.items || []).forEach(function (e) {
          var a = el("div", "project-card reveal"),
            o = el("div", "project-head"),
            link = e.url || e.href,
            // the title is only a link when there is somewhere to go
            i = el(link ? "a" : "span", "project-title-link", (e.icon ? e.icon + " " : "") + e.title);
          (link && ((i.href = link), (i.target = "_blank"), (i.rel = "noopener")),
            o.appendChild(i),
            e.date && o.appendChild(el("span", "project-date", e.date)));
          var r = el("p", null, e.desc);
          if (e.bullets && e.bullets.length) {
            var l = el("ul", "project-bullets");
            (e.bullets.forEach(function (e) {
              l.appendChild(el("li", null, e));
            }),
              a.appendChild(l));
          }
          var s = el("div", "tech-tags");
          ((e.tech || []).forEach(function (e) {
            s.appendChild(el("span", null, e));
          }),
            a.append(o, r, s));
          var c = buildProjectLinks(e, t);
          (c && a.appendChild(c), n.appendChild(a));
        }));
    }),
      safe("projects-footer", function () {
        var t = document.getElementById("footer-text");
        t && e.footer && (t.textContent = e.footer);
      }));
  }
}
function renderRepos(e) {
  var t = e && e.repos,
    n = document.getElementById("repos-title"),
    a = document.getElementById("repos-subtitle"),
    o = document.getElementById("repos-grid");
  if (t && o) {
    (n && (n.textContent = t.title || ("fa" === e.lang ? "ریپوها" : "Repositories")), a && (a.textContent = t.subtitle || ""));
    var i = {
      TypeScript: "#3178C6",
      Python: "#3572A5",
      PHP: "#4F5D95",
      HTML: "#E34F26",
      CSS: "#563D7C",
      JavaScript: "#F1E05A",
      C: "#555555",
      "C#": "#178600",
      "C++": "#f34b7d",
      Java: "#B07219",
      Shell: "#89e051",
      Go: "#00ADD8",
      Rust: "#dea584",
      Vue: "#41b883",
      React: "#61dafb",
      Ruby: "#701516",
      Swift: "#F05138",
      Kotlin: "#A97BFF",
      Dart: "#00B4AB",
      Lua: "#000080",
      Perl: "#0298c3",
      "Jupyter Notebook": "#DA5B0B",
      SCSS: "#c6538c",
    };
    ((o.innerHTML = (t.items || [])
      .map(function (e, t) {
        var n = e.url ? '<a href="' + e.url + '" target="_blank" rel="noopener">' + e.name + "</a>" : "<span>" + e.name + "</span>",
          a = null != e.stars ? '<span class="repo-stat" title="Stars">★ ' + e.stars + "</span>" : "",
          o = null != e.forks ? '<span class="repo-stat" title="Forks">⑂ ' + e.forks + "</span>" : "",
          r = e.lang
            ? '<span class="repo-lang"><span class="repo-lang-dot" style="background:' +
              (i[e.lang] || "#888") +
              '"></span>' +
              e.lang +
              "</span>"
            : '<span class="repo-lang"></span>';
        return (
          '<article class="repo-card reveal reveal-delay-' +
          (t % 4) +
          '"><header class="repo-card-head"><h3 class="repo-name">' +
          n +
          '</h3><div class="repo-stats">' +
          a +
          o +
          "</div></header>" +
          (e.desc ? '<p class="repo-desc">' + e.desc + "</p>" : "") +
          '<div class="repo-card-foot">' +
          r +
          "</div></article>"
        );
      })
      .join("")),
      setTimeout(function () {
        document.querySelectorAll(".repo-card").forEach(function (e, t) {
          setTimeout(
            function () {
              e.classList.add("visible");
            },
            60 + 50 * t,
          );
        });
      }, 100));
  }
}
function renderResume(e) {
  var t = e && e.resume,
    n = document.getElementById("resume-content");
  if (t && n) {
    var a = "fa" === e.lang,
      o = function (e, t) {
        var n = document.getElementById(e);
        n && (n.textContent = t);
      };
    (o("resume-title", t.title),
      o("resume-subtitle", t.subtitle),
      o("resume-download", a ? "دانلود رزومه (PDF)" : "Download résumé (PDF)"),
      o("resume-print-label", a ? "چاپ" : "Print"));
    /* a real PDF per language (generated from this page, see tools/make-resume-pdf.mjs) */
    var pdf = document.getElementById("resume-pdf");
    pdf && pdf.setAttribute("href", a ? "Ilia-Farahani-Resume.pdf" : "Ilia-Farahani-Resume-EN.pdf");
    var printBtn = document.getElementById("resume-print");
    printBtn && !printBtn.dataset.bound && ((printBtn.dataset.bound = "1"), printBtn.addEventListener("click", function () { window.print(); }));
    var i = document.getElementById("hero-avatar");
    i && "" === i.innerHTML.trim() && (i.innerHTML = '<img src="logo-256.webp" srcset="logo-256.webp 1x, logo-512.webp 2x" alt="Ilia Farahani" width="240" height="240" decoding="async">');
    var r = t.personal,
      l = [
        { icon: "email", label: a ? "ایمیل" : "Email", value: r.email, href: "mailto:" + r.email },
        { icon: "phone", label: a ? "تلفن" : "Phone", value: r.phone, href: "tel:" + r.phone.replace(/\D/g, "") },
        { icon: "location", label: a ? "موقعیت" : "Location", value: r.location, href: null },
        { icon: "github", label: "GitHub", value: r.github, href: "https://" + r.github },
      ]
        .map(function (e, t) {
          var n = e.href ? "a" : "div";
          return (
            "<" +
            n +
            (e.href ? ' href="' + e.href + '"' + (0 === e.href.indexOf("http") ? ' target="_blank" rel="noopener"' : "") : "") +
            ' class="contact-card reveal reveal-delay-' +
            (t % 4) +
            '">' +
            renderIcon(e.icon, "icon") +
            '<div><div class="label">' +
            e.label +
            '</div><div class="value">' +
            e.value +
            "</div></div></" +
            n +
            ">"
          );
        })
        .join(""),
      s = t.skills
        .map(function (e, t) {
          return (
            '<div class="skill-card reveal reveal-delay-' +
            (t % 4) +
            '"><div class="resume-skill-head"><h3>' +
            e.name +
            '</h3><span class="resume-skill-percent">' +
            e.level +
            '%</span></div><div class="skill-level"><div class="bar" style="width:' +
            e.level +
            '%" data-level="' +
            e.level +
            '"></div></div></div>'
          );
        })
        .join(""),
      c = t.projects
        .map(function (e, t) {
          return (
            '<div class="project-card reveal reveal-delay-' +
            (t % 4) +
            '"><div class="project-head"><h3>' +
            e.title +
            "</h3></div><p>" +
            e.desc +
            "</p></div>"
          );
        })
        .join(""),
      d = t.education
        .map(function (e, t) {
          return (
            '<div class="timeline-item reveal reveal-delay-' +
            (t % 3) +
            '"><h3>' +
            e.title +
            '</h3><span class="sub">' +
            e.sub +
            "</span></div>"
          );
        })
        .join(""),
      u = t.languages
        .map(function (e) {
          return "<span>" + e.name + " — " + e.level + "</span>";
        })
        .join(""),
      m = t.github,
      p = [
        { label: a ? "کامیت" : "Commits", value: m.commits },
        { label: a ? "مخازن" : "Repos", value: m.repos },
        { label: a ? "آخرین فعالیت" : "Last Active", value: m.focus },
        { label: a ? "حوزه" : "Focus Area", value: m.type },
      ]
        .map(function (e, t) {
          return (
            '<div class="stat-card reveal reveal-delay-' +
            (t % 4) +
            '"><div class="label">' +
            e.label +
            '</div><div class="resume-stat-value">' +
            e.value +
            "</div></div>"
          );
        })
        .join("");
    ((n.innerHTML =
      '<div class="resume-block"><div class="resume-block-head"><span class="section-tag"><span class="dot"></span> ' +
      (a ? "اطلاعات تماس" : "Personal Info") +
      '</span></div><div class="contact-grid">' +
      l +
      '</div></div><div class="resume-block"><div class="resume-block-head"><span class="section-tag"><span class="dot"></span> ' +
      (a ? "درباره من" : "About") +
      '</span></div><p class="resume-about">' +
      t.about +
      '</p></div><div class="resume-block"><div class="resume-block-head"><span class="section-tag"><span class="dot"></span> ' +
      (a ? "مهارت‌های فنی" : "Technical Skills") +
      '</span></div><div class="skills-grid">' +
      s +
      '</div></div><div class="resume-block"><div class="resume-block-head"><span class="section-tag"><span class="dot"></span> ' +
      (a ? "پروژه‌های شاخص" : "Selected Projects") +
      '</span></div><div class="projects-grid">' +
      c +
      '</div></div><div class="resume-block"><div class="resume-block-head"><span class="section-tag"><span class="dot"></span> ' +
      (a ? "تحصیلات و دوره‌ها" : "Education & Courses") +
      '</span></div><div class="timeline">' +
      d +
      '</div></div><div class="resume-block"><div class="resume-block-head"><span class="section-tag"><span class="dot"></span> ' +
      (a ? "زبان‌ها" : "Languages") +
      '</span></div><div class="tags-row">' +
      u +
      '</div></div><div class="resume-github-block"><div class="resume-block-head"><span class="section-tag"><span class="dot"></span> ' +
      (a ? "فعالیت گیت‌هاب" : "GitHub Activity") +
      '</span></div><div class="stats-grid">' +
      p +
      "</div></div>"),
      setTimeout(function () {
        (n.querySelectorAll(".reveal").forEach(function (e) {
          e.classList.add("visible");
        }),
          n.querySelectorAll(".skill-level .bar").forEach(function (e) {
            var t = e.dataset.level || 0;
            ((e.style.width = "0%"),
              setTimeout(function () {
                e.style.width = t + "%";
              }, 120));
          }));
      }, 80));
  }
}
function initContactForm() {
  const e = document.getElementById("contactForm");
  if (!e) return;
  const t = () => "fa" === getLang();
  e.addEventListener("submit", async function (n) {
    n.preventDefault();
    const a = document.getElementById("formStatus"),
      o = e.querySelector('button[type="submit"]'),
      i = o.querySelector(".btn-text");
    ((a.className = "form-status is-visible is-pending"),
      (a.textContent = t() ? "⏳ در حال ارسال پیام..." : "⏳ Sending your message..."),
      (o.disabled = !0),
      (i.textContent = t() ? "در حال ارسال..." : "Sending..."));
    try {
      if (!(await fetch(e.action, { method: "POST", body: new FormData(e), headers: { Accept: "application/json" } })).ok)
        throw new Error("خطا در ارسال پیام");
      ((a.className = "form-status is-visible is-success"),
        (a.textContent = t() ? "✅ پیام شما با موفقیت ارسال شد!" : "✅ Your message was sent successfully!"),
        e.reset(),
        (i.textContent = t() ? "ارسال پیام" : "Send message"),
        (o.disabled = !1),
        setTimeout(() => {
          a.className = "form-status";
        }, 5e3));
    } catch (e) {
      ((a.className = "form-status is-visible is-error"),
        (a.textContent = t() ? "❌ خطا در ارسال پیام. لطفاً دوباره تلاش کنید." : "❌ Something went wrong. Please try again."),
        (i.textContent = t() ? "ارسال پیام" : "Send message"),
        (o.disabled = !1));
    }
  });
}
function render(e) {
  var t = getLang(),
    n = "undefined" != typeof SITE ? SITE[t] : null;
  if (!n)
    return (
      console.error("❌ SITE data not available for lang=" + t + ". content.js may have failed to load."),
      void document.dispatchEvent(new CustomEvent("site:render-failed", { detail: { page: e, lang: t } }))
    );
  (safe("applyMeta", function () {
    applyMeta(n, e);
  }),
    safe("renderNav", function () {
      renderNav(n, e);
    }),
    safe("renderContactForm", function () {
      var e =
          "fa" === n.lang
            ? {
                tag: "✉️ ارسال پیام",
                title: "یک پیام برای من بفرستید",
                subtitle: "برای همکاری، پیشنهاد یا هر سوالی، خوشحال می‌شوم از شما بشنوم.",
                name: "نام شما",
                email: "ایمیل شما",
                message: "پیام شما",
                submit: "ارسال پیام",
              }
            : {
                tag: "✉️ Send a message",
                title: "Send me a message",
                subtitle: "For collaboration, suggestions, or any questions, I would be happy to hear from you.",
                name: "Your name",
                email: "Your email",
                message: "Your message",
                submit: "Send message",
              },
        t = {
          tag: document.querySelector("[data-contact-form-tag]"),
          title: document.querySelector("[data-contact-form-title]"),
          subtitle: document.querySelector("[data-contact-form-subtitle]"),
          name: document.querySelector("[data-contact-form-name]"),
          email: document.querySelector("[data-contact-form-email]"),
          message: document.querySelector("[data-contact-form-message]"),
          submit: document.querySelector("[data-contact-form-submit]"),
        };
      Object.keys(t).forEach(function (n) {
        t[n] && (t[n].textContent = e[n]);
      });
    }),
    "about" === e
      ? renderAbout(n)
      : "projects" === e
        ? renderProjects(n)
        : "resume" === e
          ? renderResume(n)
          : "repos" === e
            ? renderRepos(n)
            : renderHome(n),
    // With GSAP loaded, motion.js owns every reveal/animation; otherwise the CSS/IO fallbacks run.
    window.SiteMotion && SiteMotion.active
      ? safe("SiteMotion.refresh", function () {
          SiteMotion.refresh();
        })
      : setTimeout(function () {
          (safe("initReveal", initReveal),
            safe("initSplitTitles", initSplitTitles),
            safe("initRipple", initRipple),
            safe("initSpotlights", initSpotlights),
            safe("initParallax", initParallax),
            safe("initCinematicMotion", initCinematicMotion),
            safe("initAmbientOptimization", initAmbientOptimization),
            safe("initialCounters", function () {
              var e = document.getElementById("stats-section");
              e && e.getBoundingClientRect().top < window.innerHeight && animateCounters();
            }));
        }, 100),
    document.dispatchEvent(new CustomEvent("site:rendered", { detail: { page: e, lang: t } })));
}
// Re-render (language / theme toggle) through the motion layer so the swap can be animated.
function rerender(e) {
  window.SiteMotion && SiteMotion.active && SiteMotion.rerender ? SiteMotion.rerender(function () { render(e); }) : render(e);
}
function initLangToggle(e) {
  document.querySelectorAll("[data-lang-toggle]").forEach(function (t) {
    t.addEventListener("click", function () {
      (setLang("fa" === getLang() ? "en" : "fa"), rerender(e));
    });
  });
}
function boot() {
  var e = document.body.dataset.page || "home";
  (setTheme(getTheme()), render(e), initLangToggle(e), initMobileNav(), initContactForm());
  var t = document.querySelector(".site-header");
  if (t) {
    var n = function () {
      t.classList.toggle("scrolled", window.scrollY > 18);
    };
    (n(), window.addEventListener("scroll", n, { passive: !0 }));
    var a = 50,
      o = 50,
      i = 50,
      r = 50,
      l = null;
    function s() {
      ((i += 0.08 * (a - i)),
        (r += 0.08 * (o - r)),
        t.style.setProperty("--header-x", i.toFixed(1) + "%"),
        t.style.setProperty("--header-y", r.toFixed(1) + "%"),
        (l = Math.abs(a - i) > 0.05 || Math.abs(o - r) > 0.05 ? requestAnimationFrame(s) : null));
    }
    (t.addEventListener(
      "pointermove",
      function (e) {
        var n = t.getBoundingClientRect();
        ((a = ((e.clientX - n.left) / n.width) * 100), (o = ((e.clientY - n.top) / n.height) * 100), l || (l = requestAnimationFrame(s)));
      },
      { passive: !0 },
    ),
      t.addEventListener("pointerleave", function () {
        ((a = 50), (o = 50), l || (l = requestAnimationFrame(s)));
      }));
  }
  if (!document.querySelector(".mobile-subnav")) {
    var c = document.createElement("div");
    ((c.className = "mobile-subnav"),
      (c.innerHTML =
        '<a href="index.html" data-mobile-page="home" aria-label="خانه"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 10.8 12 3l9 7.8v9.2a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg><span>خانه</span></a><a href="projects.html" data-mobile-page="projects" aria-label="پروژه‌ها"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2z"/></svg><span>پروژه‌ها</span></a><a href="blog.html" data-mobile-page="blog" aria-label="وبلاگ"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h14a1 1 0 0 1 1 1v14H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm2 4h9M7 12h9M7 16h6"/></svg><span>وبلاگ</span></a><a href="resume.html" data-mobile-page="resume" aria-label="رزومه"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4h10a2 2 0 0 1 2 2v14H5V6a2 2 0 0 1 2-2zm3-2h4v4h-4zM8 11h8M8 15h6"/></svg><span>رزومه</span></a>'),
      document.body.appendChild(c));
  }
  var d = document.body.dataset.page || "home";
  (document.querySelectorAll(".mobile-subnav [data-mobile-page]").forEach(function (e) {
    (e.classList.toggle("active", e.dataset.mobilePage === d),
      e.setAttribute("aria-current", e.dataset.mobilePage === d ? "page" : "false"));
  }),
    document.querySelectorAll("[data-theme-toggle]").forEach(function (t) {
      t.addEventListener("click", function () {
        (setTheme("dark" === getTheme() ? "light" : "dark"), rerender(e));
      });
    }));
}
function isMobileDevice() {
  return window.innerWidth < 768 || /Mobi|Android|iPhone|iPad|iPod|BlackBerry|Windows Phone/i.test(navigator.userAgent);
}
function isTouchDevice() {
  return "ontouchstart" in window || navigator.maxTouchPoints > 0;
}
function optimizeForMobile() {
  if (isMobileDevice()) {
    document.querySelectorAll(".orb").forEach(function (e) {
      ((e.style.animation = "none"), (e.style.filter = "blur(40px)"));
    });
    var e = document.querySelector(".bg-ambient");
    (e && e.style.setProperty("opacity", "0.3"),
      document.body.classList.remove("has-custom-cursor"),
      document.querySelectorAll(".cursor-glow, .custom-cursor, .cursor-trail").forEach(function (e) {
        e && (e.style.display = "none");
      }));
  }
}
function initMobileNav() {
  let e = document.querySelector(".nav-toggle");
  const t = document.querySelector(".nav-links");
  if (e && t && !document.querySelector(".mobile-menu-panel")) {
    var n = document.createElement("aside");
    ((n.className = "mobile-menu-panel"),
      n.setAttribute("aria-hidden", "true"),
      (n.innerHTML =
        '<div class="mobile-menu-backdrop"></div><div class="mobile-menu-sheet" role="dialog" aria-modal="true" aria-label="منوی سایت"><button class="mobile-menu-close" type="button" aria-label="بستن منو">×</button><div class="mobile-menu-title">منوی سایت</div><div class="mobile-menu-items"></div></div>'));
    var a = n.querySelector(".mobile-menu-items");
    (t.querySelectorAll("a").forEach(function (e) {
      a.appendChild(e.cloneNode(!0));
    }),
      document.body.appendChild(n));
    var o = function () {
      (n.classList.remove("is-open"), n.setAttribute("aria-hidden", "true"), e.setAttribute("aria-expanded", "false"));
    };
    ((e.onclick = function (t) {
      (t && (t.preventDefault(), t.stopPropagation()),
        n.classList.add("is-open"),
        n.setAttribute("aria-hidden", "false"),
        e.setAttribute("aria-expanded", "true"));
    }),
      (n.querySelector(".mobile-menu-close").onclick = o),
      (n.querySelector(".mobile-menu-backdrop").onclick = o),
      n.querySelectorAll("a").forEach(function (e) {
        e.onclick = o;
      }),
      document.addEventListener("keydown", function (e) {
        "Escape" === e.key && o();
      }));
  }
}
function fixMobileViewport() {
  if (isMobileDevice()) {
    const e = 0.01 * window.innerHeight;
    (document.documentElement.style.setProperty("--vh", e + "px"),
      document.querySelectorAll(".hero").forEach(function (e) {
        e.style.minHeight = "calc(var(--vh, 1vh) * 85)";
      }));
  }
}
let resizeTimer;
(!(function () {
  // The preloader is created by the <head> bootstrap (before first paint); reuse it if present.
  var e = document.querySelector(".site-preloader");
  if (!e) {
    e = document.createElement("div");
    ((e.className = "site-preloader"),
      (e.innerHTML = '<div class="preloader-mark"><img src="logo-256.webp" alt="" width="92" height="92" /><span class="preloader-ring"></span></div>'),
      document.documentElement.appendChild(e));
  }
  document.body.classList.add("preload-lock");
  window.__siteReady = !1;
  var t = !1;
  var n = new Promise(function (e) {
      setTimeout(e, 250);
    }),
    a = new Promise(function (e) {
      (document.addEventListener("site:rendered", e, { once: !0 }),
        document.addEventListener("site:render-failed", e, { once: !0 }),
        setTimeout(e, 2200));
    });
  Promise.all([n, a]).then(function () {
    window.__siteReady = !0;
    if (t) return;
    // GSAP layer animates the preloader exit itself (curtain + hero intro) when it is active.
    if ((t = !0) && window.SiteMotion && SiteMotion.active && SiteMotion.revealPreloader(e)) return;
    e.classList.add("is-leaving"),
      document.body.classList.remove("preload-lock"),
      setTimeout(function () {
        e.remove();
      }, 700);
  });
})(),
  document.addEventListener("DOMContentLoaded", function () {
    (optimizeForMobile(), fixMobileViewport());
  }),
  window.addEventListener("resize", function () {
    (clearTimeout(resizeTimer),
      (resizeTimer = setTimeout(function () {
        isMobileDevice() && fixMobileViewport();
      }, 250)));
  }),
  "loading" === document.readyState ? document.addEventListener("DOMContentLoaded", boot) : boot());
