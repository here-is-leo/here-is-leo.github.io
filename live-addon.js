(function () {
  var live = {
    negar: "https://here-is-leo.ir/Negar",
    "sqlserver-book": "https://here-is-leo.github.io/sqlserver-book/",
    "overthewire-natas": "https://here-is-leo.github.io/overthewire-natas/fa-natas",
    "kali-linux-complete-guide": "https://here-is-leo.github.io/kali-linux-complete-guide/",
    N3XUS: "https://here-is-leo.github.io/N3XUS/",
    Marshall: "https://here-is-leo.github.io/Marshall/Marshall.html",
    // Moscow, Alexandria, Alborz and Ahmadi-Roshan: their live pages are not deployed yet,
    // so no "Live" button is shown until the URLs are added back here.
  };
  var p = {
    fa: [
      {
        icon: "🗳️",
        title: "رأی‌یار روشن",
        date: "۱۴۰۵",
        desc: "ربات رأی‌گیری و نظرسنجی تمام‌عیار برای پیام‌رسان بله — انتخابات شورای دانش‌آموزی با ورود کد ملی، دو نوع نظرسنجی، پنل ادمین اختصاصی، آمار زنده، ورود/خروجی اکسل و مقاومت در برابر ری‌استارت.",
        tech: ["Python", "Balethon", "SQLAlchemy", "SQLite"],
        url: null,
        live: null,
      },
    ],
    en: [
      {
        icon: "🗳️",
        title: "RaiYar Roshan",
        date: "2026",
        desc: "Secure voting bot for Bale — student council elections with national-ID login, dual poll types, admin panel, live stats, Excel I/O and restart resilience.",
        tech: ["Python", "Balethon", "SQLAlchemy", "SQLite"],
        url: null,
        live: null,
      },
    ],
  };
  function init() {
    if (typeof SITE === "undefined") return;
    ["fa", "en"].forEach(function (l) {
      var d = SITE[l];
      if (!d) return;
      var ps = (d.projects && d.projects.items) || [],
        rs = (d.repos && d.repos.items) || [];
      ps.forEach(function (x) {
        var k = x.title === "نگار" ? "negar" : x.title;
        if (live[k]) x.live = live[k];
      });
      p[l].forEach(function (x) {
        if (
          !ps.some(function (y) {
            return y.title === x.title;
          })
        )
          ps.push(x);
      });
      rs.forEach(function (x) {
        if (live[x.name]) x.live = live[x.name];
      });
    });
  }
  init();
  var old = window.renderRepos;
  window.renderRepos = function (d) {
    if (!d || !d.repos || !document.getElementById("repos-grid")) return old && old(d);
    var g = document.getElementById("repos-grid");
    g.innerHTML = (d.repos.items || [])
      .map(function (r, i) {
        var n = r.url ? '<a href="' + r.url + '" target="_blank" rel="noopener">' + r.name + "</a>" : "<span>" + r.name + "</span>";
        var l = r.lang ? '<span class="repo-lang"><span class="repo-lang-dot"></span>' + r.lang + "</span>" : "";
        var b = r.live
          ? '<a class="repo-live live-preview-trigger" href="' +
            r.live +
            '" target="_blank" rel="noopener">🌐 ' +
            (d.lang === "fa" ? "مشاهده سایت" : "Visit site") +
            " ↗</a>"
          : "";
        return (
          '<article class="repo-card reveal reveal-delay-' +
          (i % 4) +
          '"><header class="repo-card-head"><h3 class="repo-name">' +
          n +
          '</h3><div class="repo-stats">' +
          (r.stars != null ? '<span class="repo-stat">★ ' + r.stars + "</span>" : "") +
          (r.forks != null ? '<span class="repo-stat">⑂ ' + r.forks + "</span>" : "") +
          "</div></header>" +
          (r.desc ? '<p class="repo-desc">' + r.desc + "</p>" : "") +
          '<div class="repo-card-foot">' +
          l +
          b +
          "</div></article>"
        );
      })
      .join("");
  };
  function preview() {
    if (innerWidth < 768 || /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)) return;
    var timer, closer, card, trigger;
    function shut() {
      if (card) card.remove();
      card = trigger = null;
    }
    function show(t) {
      shut();
      trigger = t;
      card = document.createElement("div");
      card.className = "live-preview-card";
      card.innerHTML =
        '<div class="live-preview-head"><i></i><span></span><button aria-label="Close">×</button></div><div class="live-preview-body"><div class="live-preview-spinner"></div><iframe title="Live preview" loading="eager"></iframe><div class="live-preview-error" hidden>پیش‌نمایش در دسترس نیست<br><a target="_blank" rel="noopener">باز کردن سایت ↗</a></div></div>';
      card.querySelector("span").textContent = t.href;
      card.querySelector("iframe").src = t.href;
      card.querySelector(".live-preview-error a").href = t.href;
      document.body.appendChild(card);
      function place() {
        var r = t.getBoundingClientRect(),
          w = 440,
          h = 340,
          x = Math.max(12, Math.min(innerWidth - w - 12, r.left + (r.width - w) / 2)),
          y = r.top - h - 10;
        if (y < 12) y = r.bottom + 10;
        if (y + h > innerHeight - 12) y = innerHeight - h - 12;
        card.style.left = x + "px";
        card.style.top = y + "px";
      }
      place();
      card.querySelector("button").onclick = shut;
      card.onmouseenter = function () {
        clearTimeout(closer);
      };
      card.onmouseleave = function () {
        closer = setTimeout(shut, 180);
      };
      var f = card.querySelector("iframe"),
        sp = card.querySelector(".live-preview-spinner"),
        er = card.querySelector(".live-preview-error"),
        loaded = false;
      f.onload = function () {
        loaded = true;
        sp.style.display = "none";
      };
      setTimeout(function () {
        if (card && trigger === t && !loaded) {
          sp.style.display = "none";
          f.style.display = "none";
          er.hidden = false;
        }
      }, 6000);
      window.addEventListener("scroll", place, true);
      window.addEventListener("resize", place);
    }
    document.addEventListener("mouseover", function (e) {
      var t = e.target.closest(".live-preview-trigger");
      if (t) {
        clearTimeout(closer);
        timer = setTimeout(function () {
          show(t);
        }, 350);
      }
    });
    document.addEventListener("mouseout", function (e) {
      if (e.target.closest(".live-preview-trigger")) {
        clearTimeout(timer);
        closer = setTimeout(shut, 180);
      }
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", preview);
  else preview();
})();
