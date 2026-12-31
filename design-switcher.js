!(function () {
  "use strict";
  var n = {
      classic: {
        key: "classic",
        labelFa: "کلاسیک",
        labelEn: "Classic",
        subtitleFa: "شیشه‌ای · نرم · بنفش",
        subtitleEn: "Glass · Soft · Violet",
        file: "style-classic.css",
        preview: ["#5E6AD2", "#b8bfff", "#0a0a0c", "#EDEDEF"],
      },
      bauhaus: {
        key: "bauhaus",
        labelFa: "باوهاوس",
        labelEn: "Bauhaus",
        subtitleFa: "هندسی · سخت · سه‌رنگ",
        subtitleEn: "Geometric · Hard · Triad",
        file: "style.css",
        preview: ["#D02020", "#F0C020", "#1040C0", "#121212"],
      },
    },
    e = "site-design",
    t = "classic";
  function a() {
    try {
      var a = localStorage.getItem(e);
      return n[a] ? a : t;
    } catch (n) {
      return t;
    }
  }
  function i(n) {
    try {
      localStorage.setItem(e, n);
    } catch (n) {}
  }
  /* Pages ship with ONE render-blocking stylesheet (#site-stylesheet) whose href already
     matches the saved design. The other design's file is attached on idle (disabled, low
     priority), so switching designs later is instant and flash-free. */
  function o() {
    ["classic", "bauhaus"].forEach(function (e) {
      if (document.getElementById("stylesheet-" + e)) return;
      var t = document.createElement("link");
      /* media="not all": fetched quietly (low priority), fires "load", applies nothing.
         A disabled link never fires "load" in Chromium, so it can't be used for warming. */
      ((t.id = "stylesheet-" + e), (t.rel = "stylesheet"), (t.href = n[e].file), (t.media = "not all"));
      /* Chromium fires "load" again every time the link is re-enabled, so run once only */
      t.addEventListener(
        "load",
        function () {
          (t.setAttribute("data-loaded", "1"), (t.media = "all"), (t.disabled = !0));
        },
        { once: !0 }
      );
      /* keep the original cascade position: right next to the active design sheet,
         ahead of motion.css and any page-level <style> */
      var a = document.getElementById("stylesheet-classic") || document.getElementById("stylesheet-bauhaus");
      a && a.parentNode ? a.parentNode.insertBefore(t, a.nextSibling) : document.head.appendChild(t);
    });
  }
  /* Apply a design: enables its stylesheet and disables the other one. If the target file
     is still downloading (switch happened before the idle preload finished) we wait for it
     instead of flashing an unstyled page. */
  function r(e) {
    var s = (n[e] || n[t]).key;
    o();
    var l = document.getElementById("stylesheet-classic"),
      c = document.getElementById("stylesheet-bauhaus"),
      u = "classic" === s ? l : c,
      d = function () {
        l && (l.disabled = "classic" !== s);
        c && (c.disabled = "bauhaus" !== s);
        document.documentElement.setAttribute("data-design", s);
        /* bauhaus is light-only; classic keeps the visitor's saved theme */
        var th = "bauhaus" === s ? "light" : localStorage.getItem("site-theme") === "light" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", th);
        // let the GSAP motion layer switch flavour (easing, directions, cursor policy)
        document.dispatchEvent(new CustomEvent("design:changed", { detail: { design: s } }));
      };
    /* ready = fully downloaded, or the one already active on screen */
    if (!u || "1" === u.getAttribute("data-loaded") || (!u.disabled && "all" === u.media)) return void d();
    (u.addEventListener("load", function e() {
      u.removeEventListener("load", e), u.setAttribute("data-loaded", "1"), d();
    }),
      u.addEventListener("error", function e() {
        u.removeEventListener("error", e);
        // keep the design that is actually on screen
        try {
          localStorage.setItem("site-design", document.documentElement.getAttribute("data-design") || t);
        } catch (n) {}
      }));
  }
  try {
    var s = a(),
      legacy = document.getElementById("site-stylesheet");
    /* the single shipped link is by definition the loaded, active design */
    legacy && !document.getElementById("stylesheet-" + s) && ((legacy.id = "stylesheet-" + s), legacy.setAttribute("data-loaded", "1"));
    document.documentElement.setAttribute("data-design", s);
  } catch (n) {}
  function d() {
    return 0 === (document.documentElement.lang || "fa").indexOf("fa");
  }
  function c() {
    var e = d(),
      t = document.createElement("div");
    ((t.className = "design-panel"), t.setAttribute("role", "dialog"), t.setAttribute("aria-label", e ? "انتخاب طراحی" : "Choose design"));
    var i = '<div class="design-panel-title">' + (e ? "انتخاب طراحی" : "Choose design") + "</div>",
      r = a();
    return (
      Object.keys(n).forEach(function (t) {
        var a = n[t],
          s = e ? a.labelFa : a.labelEn,
          o = e ? a.subtitleFa : a.subtitleEn;
        i +=
          '<button class="design-card' +
          (t === r ? " active" : "") +
          '" type="button" data-design-choice="' +
          t +
          '"><div class="design-card-preview" aria-hidden="true">' +
          a.preview
            .map(function (n) {
              return '<span style="background:' + n + '"></span>';
            })
            .join("") +
          '</div><div class="design-card-info"><p class="design-card-name">' +
          s +
          '</p><p class="design-card-sub">' +
          o +
          '</p></div><svg class="design-card-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg></button>';
      }),
      (t.innerHTML = i),
      t
    );
  }
  function l(e) {
    n[e] &&
      a() !== e &&
      (i(e),
      r(e),
      (function (e) {
        var t = n[e],
          a = d() ? "طراحی " + t.labelFa + " فعال شد" : t.labelEn + " design activated",
          i = document.querySelector(".design-toast");
        i && i.remove();
        var r = document.createElement("div");
        ((r.className = "design-toast"),
          (r.textContent = a),
          document.body.appendChild(r),
          requestAnimationFrame(function () {
            r.classList.add("is-visible");
          }),
          setTimeout(function () {
            (r.classList.remove("is-visible"),
              setTimeout(function () {
                r.remove();
              }, 400));
          }, 2200));
      })(e),
      document.querySelectorAll(".design-card").forEach(function (n) {
        n.classList.toggle("active", n.dataset.designChoice === e);
      }));
  }
  function p() {
    !(function () {
      if (!document.getElementById("design-switcher-styles")) {
        var n = document.createElement("style");
        ((n.id = "design-switcher-styles"),
          (n.textContent =
            '\n    /* ---------- FAB — Classic base ---------- */\n    .design-fab {\n      position: fixed;\n      bottom: 24px;\n      inset-inline-end: 24px;\n      width: 56px;\n      height: 56px;\n      border-radius: 50%;\n      border: 1px solid rgba(94,106,210,.4);\n      background: linear-gradient(135deg, #5E6AD2, #6872D9);\n      color: #fff;\n      display: flex;\n      align-items: center;\n      justify-content: center;\n      cursor: pointer;\n      z-index: 9999;\n      box-shadow: 0 12px 32px rgba(94,106,210,.35);\n      transition: transform .3s cubic-bezier(.34,1.4,.64,1), box-shadow .3s ease;\n      font-family: \'Outfit\', \'Vazirmatn\', system-ui, sans-serif;\n    }\n    .design-fab:hover {\n      transform: translateY(-3px);\n      box-shadow: 0 18px 44px rgba(94,106,210,.5);\n    }\n    .design-fab:active {\n      transform: translateY(0);\n      box-shadow: 0 6px 18px rgba(94,106,210,.3);\n    }\n    .design-fab svg {\n      width: 26px;\n      height: 26px;\n      stroke: currentColor;\n      fill: none;\n      stroke-width: 2;\n      stroke-linecap: round;\n      stroke-linejoin: round;\n    }\n\n    /* Bauhaus override */\n    html[data-design="bauhaus"] .design-fab {\n      border: 2px solid #121212;\n      background: #F0C020;\n      color: #121212;\n      box-shadow: 4px 4px 0 0 #121212;\n      border-radius: 0;\n    }\n    html[data-design="bauhaus"] .design-fab:hover {\n      transform: translate(-3px, -3px);\n      box-shadow: 7px 7px 0 0 #121212;\n    }\n    html[data-design="bauhaus"] .design-fab:active {\n      transform: translate(2px, 2px);\n      box-shadow: none;\n    }\n\n    /* ---------- Panel — Classic base ---------- */\n    .design-panel {\n      position: fixed;\n      bottom: 92px;\n      inset-inline-end: 24px;\n      width: 300px;\n      max-width: calc(100vw - 32px);\n      background: rgba(10,10,16,.96);\n      color: #EDEDEF;\n      border: 1px solid rgba(94,106,210,.3);\n      border-radius: 16px;\n      box-shadow: 0 20px 60px rgba(0,0,0,.55), 0 0 40px rgba(94,106,210,.25);\n      backdrop-filter: blur(20px);\n      -webkit-backdrop-filter: blur(20px);\n      padding: 18px;\n      z-index: 9999;\n      font-family: \'Vazirmatn\', \'Outfit\', system-ui, sans-serif;\n      opacity: 0;\n      transform: translateY(20px) scale(.95);\n      pointer-events: none;\n      transition: opacity .25s ease, transform .3s cubic-bezier(.34,1.4,.64,1);\n    }\n    .design-panel.is-open {\n      opacity: 1;\n      transform: translateY(0) scale(1);\n      pointer-events: auto;\n    }\n\n    /* Bauhaus override */\n    html[data-design="bauhaus"] .design-panel {\n      background: #0E0E0E;\n      color: #F5F5F5;\n      border: 2px solid #F5F5F5;\n      box-shadow: 8px 8px 0 0 #F0C020;\n      border-radius: 0;\n      backdrop-filter: none;\n      -webkit-backdrop-filter: none;\n      padding: 20px;\n    }\n\n    /* ---------- Panel Title ---------- */\n    .design-panel-title {\n      font-size: 12px;\n      font-weight: 600;\n      letter-spacing: .1em;\n      text-transform: uppercase;\n      color: #b8bfff;\n      margin: 0 0 14px;\n      padding-bottom: 12px;\n      border-bottom: 1px solid rgba(94,106,210,.2);\n    }\n    html[data-design="bauhaus"] .design-panel-title {\n      color: #8A8A8A;\n      border-bottom-color: rgba(255,255,255,.08);\n      letter-spacing: .18em;\n      font-size: 11px;\n      font-weight: 800;\n    }\n\n    /* ---------- Design Cards — Classic base ---------- */\n    .design-card {\n      display: flex;\n      align-items: center;\n      gap: 14px;\n      padding: 12px;\n      border: 2px solid transparent;\n      border-radius: 12px;\n      background: transparent;\n      color: inherit;\n      cursor: pointer;\n      text-align: start;\n      width: 100%;\n      font-family: inherit;\n      margin-bottom: 8px;\n      transition: all .2s ease;\n    }\n    .design-card:last-child { margin-bottom: 0; }\n    .design-card:hover {\n      background: rgba(94,106,210,.1);\n      border-color: rgba(94,106,210,.3);\n    }\n    .design-card.active {\n      background: rgba(94,106,210,.15);\n      border-color: #5E6AD2;\n      box-shadow: 0 0 0 1px rgba(94,106,210,.4), 0 8px 20px rgba(94,106,210,.2);\n    }\n\n    /* Bauhaus override */\n    html[data-design="bauhaus"] .design-card {\n      border-radius: 0;\n    }\n    html[data-design="bauhaus"] .design-card:hover {\n      background: rgba(255,255,255,.05);\n      border-color: rgba(255,255,255,.1);\n    }\n    html[data-design="bauhaus"] .design-card.active {\n      background: rgba(240,192,32,.12);\n      border-color: #F0C020;\n      box-shadow: none;\n    }\n\n    /* ---------- Design Card Preview ---------- */\n    .design-card-preview {\n      width: 48px;\n      height: 48px;\n      display: grid;\n      grid-template-columns: 1fr 1fr;\n      grid-template-rows: 1fr 1fr;\n      border: 1.5px solid rgba(255,255,255,.15);\n      border-radius: 8px;\n      flex-shrink: 0;\n      overflow: hidden;\n    }\n    html[data-design="bauhaus"] .design-card-preview {\n      border-radius: 0;\n      border-color: currentColor;\n    }\n    .design-card-preview span {\n      display: block;\n      width: 100%;\n      height: 100%;\n    }\n\n    /* ---------- Design Card Info ---------- */\n    .design-card-info { flex: 1; min-width: 0; }\n    .design-card-name {\n      font-size: 15px;\n      font-weight: 700;\n      letter-spacing: -0.01em;\n      margin: 0 0 3px;\n      color: #F5F5F5;\n    }\n    html[data-design="bauhaus"] .design-card-name {\n      font-size: 14px;\n      font-weight: 800;\n    }\n    .design-card-sub {\n      font-size: 12px;\n      font-weight: 500;\n      color: #b8bfff;\n      margin: 0;\n      letter-spacing: 0;\n      line-height: 1.4;\n    }\n    html[data-design="bauhaus"] .design-card-sub {\n      color: #8A8A8A;\n      font-size: 11px;\n    }\n\n    /* ---------- Design Card Check ---------- */\n    .design-card-check {\n      width: 20px;\n      height: 20px;\n      flex-shrink: 0;\n      opacity: 0;\n      color: #6872D9;\n      transition: opacity .2s ease;\n    }\n    html[data-design="bauhaus"] .design-card-check { color: #F0C020; }\n    .design-card.active .design-card-check { opacity: 1; }\n\n    /* ---------- Toast — Classic base ---------- */\n    .design-toast {\n      position: fixed;\n      bottom: 100px;\n      left: 50%;\n      transform: translate(-50%, 20px);\n      background: rgba(10,10,16,.96);\n      color: #EDEDEF;\n      border: 1px solid rgba(94,106,210,.4);\n      border-radius: 999px;\n      box-shadow: 0 12px 40px rgba(0,0,0,.5), 0 0 30px rgba(94,106,210,.3);\n      backdrop-filter: blur(16px);\n      -webkit-backdrop-filter: blur(16px);\n      padding: 12px 28px;\n      font-family: \'Vazirmatn\', \'Outfit\', system-ui, sans-serif;\n      font-size: 13px;\n      font-weight: 500;\n      letter-spacing: 0;\n      z-index: 10000;\n      opacity: 0;\n      pointer-events: none;\n      transition: opacity .3s ease, transform .3s cubic-bezier(.34,1.4,.64,1);\n      max-width: calc(100vw - 40px);\n      text-align: center;\n    }\n    .design-toast.is-visible {\n      opacity: 1;\n      transform: translate(-50%, 0);\n    }\n\n    /* Bauhaus override */\n    html[data-design="bauhaus"] .design-toast {\n      background: #121212;\n      color: #F5F5F5;\n      border: 2px solid #F0C020;\n      border-radius: 0;\n      box-shadow: 5px 5px 0 0 #F0C020;\n      padding: 12px 24px;\n      font-weight: 700;\n      letter-spacing: .02em;\n      backdrop-filter: none;\n      -webkit-backdrop-filter: none;\n    }\n\n    /* ---------- Mobile ---------- */\n    @media (max-width: 768px) {\n      .design-fab {\n        bottom: 90px;\n        inset-inline-end: 16px;\n        width: 52px;\n        height: 52px;\n      }\n      .design-panel {\n        bottom: 154px;\n        inset-inline-end: 16px;\n        width: calc(100vw - 32px);\n        max-width: 320px;\n      }\n      .design-toast { bottom: 160px; }\n    }\n  '),
          document.head.appendChild(n));
      }
    })();
    var n = (function () {
        var n = document.createElement("button");
        return (
          (n.className = "design-fab"),
          (n.type = "button"),
          n.setAttribute("aria-label", "تغییر طراحی سایت"),
          n.setAttribute("aria-expanded", "false"),
          n.setAttribute("aria-haspopup", "true"),
          (n.innerHTML =
            '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="13.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="13.5" r="2.5"/><circle cx="8.5" cy="17.5" r="2.5"/><circle cx="6.5" cy="10.5" r="2.5"/><path d="M12 2a10 10 0 1 0 0 20 2 2 0 0 0 2-2v-1a2 2 0 0 1 2-2h2a4 4 0 0 0 4-4 10 10 0 0 0-10-10Z"/></svg>'),
          n
        );
      })(),
      e = c();
    (document.body.appendChild(n), document.body.appendChild(e));
    var t = !1;
    /* warm the other design's stylesheet once the page is done with its real work */
    var idle = window.requestIdleCallback || function (n) { return setTimeout(n, 2500); },
      warm = function () { idle(o, { timeout: 4000 }); };
    "complete" === document.readyState ? warm() : window.addEventListener("load", warm);
    function a(a) {
      ((t = "boolean" == typeof a ? a : !t), t && o(), e.classList.toggle("is-open", t), n.setAttribute("aria-expanded", t ? "true" : "false"));
    }
    (n.addEventListener("click", function (n) {
      (n.preventDefault(), n.stopPropagation(), a());
    }),
      e.addEventListener("click", function (n) {
        n.stopPropagation();
        var e = n.target.closest("[data-design-choice]");
        e &&
          (l(e.dataset.designChoice),
          setTimeout(function () {
            a(!1);
          }, 200));
      }),
      document.addEventListener("click", function (i) {
        t && (e.contains(i.target) || n.contains(i.target) || a(!1));
      }),
      document.addEventListener("keydown", function (e) {
        "Escape" === e.key && t && (a(!1), n.focus());
      }),
      document.addEventListener("site:rendered", function () {
        var n = c();
        ((e.innerHTML = n.innerHTML), e.classList.toggle("is-open", t));
      }));
  }
  ("loading" === document.readyState ? document.addEventListener("DOMContentLoaded", p) : p(),
    (window.SiteDesign = {
      get: a,
      set: function (n) {
        (i(n), r(n));
      },
      list: Object.keys(n),
    }));
})();
