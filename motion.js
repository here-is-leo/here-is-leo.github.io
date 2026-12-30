/* ==========================================================================
   MOTION LAYER — here-is-leo.ir
   GSAP-powered animation system shared by every page.

   How it plugs in
   ---------------
   - Loaded (deferred) after the vendored GSAP files in assets/vendor/gsap/.
   - script.js checks `window.SiteMotion.active`; when true it hands over
     every reveal / counter / typewriter to this file instead of using its
     CSS + IntersectionObserver fallbacks. If GSAP fails to load, the site
     simply runs the original fallbacks.

   What it respects
   ----------------
   - Both design systems (classic / bauhaus) — motion "flavour" changes.
   - Both directions (rtl / ltr) — slide directions and origins mirror.
   - prefers-reduced-motion — content is shown instantly, nothing moves.
   - Touch / small screens — no smooth-scroll hijacking, lighter effects.
   - resume.html is never smooth-scrolled and prints cleanly.
   ========================================================================== */
(function () {
  'use strict';

  var doc = document,
    root = doc.documentElement;
  var gsap = window.gsap;
  if (!gsap || !window.ScrollTrigger) {
    root.classList.add('no-gsap');
    return;
  }
  /* every plugin is optional: the layer degrades gracefully if one file fails */
  [window.ScrollSmoother, window.SplitText, window.DrawSVGPlugin, window.ScrollToPlugin].forEach(function (plugin) {
    if (plugin) gsap.registerPlugin(plugin);
  });
  gsap.registerPlugin(ScrollTrigger);
  root.classList.add('has-gsap');
  gsap.defaults({ ease: 'power3.out', duration: 0.9 });

  var ST = window.ScrollTrigger;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var coarse = window.matchMedia('(hover: none), (pointer: coarse)').matches;
  var lowPerf = typeof window.isLowPerformance === 'function' ? window.isLowPerformance() : false;
  var page = doc.body.dataset.page || 'home';
  var isHome = page === 'home';
  var isPrintPage = page === 'resume';
  var canAnimate = !reduceMotion;
  var TRANSITION_KEY = 'motion-transition';

  var state = {
    ctx: null,
    smoother: null,
    intro: null,
    typer: null,
    pendingType: null,
    cursor: null,
    revealed: false,
    introDone: false,
    transition: false,
    splitEls: [],
    beginReveals: null,
  };

  function qsa(sel, scope) {
    return Array.prototype.slice.call((scope || doc).querySelectorAll(sel));
  }
  function isRtl() {
    return root.dir === 'rtl';
  }
  function design() {
    return root.dataset.design === 'bauhaus' ? 'bauhaus' : 'classic';
  }
  /* Motion flavour per design system */
  function flavor() {
    return design() === 'bauhaus'
      ? { ease: 'power4.out', dur: 0.7, rise: 0, slide: 70, rot: 2, stagger: 0.07, back: 'back.out(2)', wordEase: 'power4.out', wordDur: 0.8 }
      : { ease: 'power3.out', dur: 0.95, rise: 36, slide: 0, rot: 0, stagger: 0.08, back: 'back.out(1.6)', wordEase: 'expo.out', wordDur: 1.1 };
  }

  /* GSAP reads computed styles when a tween initialises. If a CSS transition
     is running on the same property it would read a mid-flight value and record
     a wrong end state, so transitions are frozen before the tween is created and
     handed back when it finishes (hover effects keep working afterwards). */
  function safeVars(vars) {
    var v = {};
    for (var k in vars) v[k] = vars[k];
    var done = vars.onComplete;
    v.onComplete = function () {
      gsap.set(this.targets(), { clearProps: 'transition' });
      if (done) done.apply(this, arguments);
    };
    return v;
  }
  function tlFrom(tl, targets, vars, position) {
    gsap.set(targets, { transition: 'none' });
    return tl.from(targets, safeVars(vars), position);
  }
  function fromOnScroll(targets, vars) {
    gsap.set(targets, { transition: 'none' });
    return gsap.from(targets, safeVars(vars));
  }

  /* ------------------------------------------------------------------ */
  /* Smooth scrolling                                                    */
  /* ------------------------------------------------------------------ */
  function buildSmoother() {
    var wrap = doc.getElementById('smooth-wrapper'),
      content = doc.getElementById('smooth-content');
    if (!wrap || !content || !window.ScrollSmoother) return;
    if (reduceMotion || coarse || isPrintPage || window.innerWidth < 900) return;
    state.smoother = ScrollSmoother.create({
      wrapper: wrap,
      content: content,
      smooth: 1.1,
      effects: true,
      ignoreMobileResize: true,
    });
    root.classList.add('has-smoother');
  }

  function scrollToTarget(target) {
    var el = typeof target === 'string' ? doc.querySelector(target) : target;
    if (!el) return;
    var offset = 96;
    if (state.smoother) state.smoother.scrollTo(el, true, 'top ' + offset + 'px');
    else if (canAnimate && window.ScrollToPlugin) gsap.to(window, { scrollTo: { y: el, offsetY: offset }, duration: 1, ease: 'power3.inOut' });
    else el.scrollIntoView();
  }

  /* ------------------------------------------------------------------ */
  /* Split helpers (words only — never characters, to keep Persian joined) */
  /* ------------------------------------------------------------------ */
  function splitWords(el) {
    if (!el || !el.textContent.trim() || !window.SplitText) return [];
    try {
      var split = SplitText.create(el, { type: 'words', mask: 'words', wordsClass: 'motion-word', maskClass: 'motion-word-mask' });
      if (state.splitEls.indexOf(el) === -1) {
        state.splitEls.push(el);
        el.__motionText = normText(el.textContent);
      }
      return split.words;
    } catch (e) {
      return [];
    }
  }
  function normText(s) {
    return (s || '').replace(/\s+/g, ' ').trim();
  }
  /* Restore the DOM to its pre-animation state (inline styles, split headings).
     Must run BEFORE a renderer rewrites text, otherwise the revert would put the
     old text back. As a safety net, text that was changed externally is kept. */
  function prepare() {
    state.beginReveals = null;
    var keep = [];
    state.splitEls.forEach(function (el) {
      if (el && el.isConnected && normText(el.textContent) !== el.__motionText) keep.push([el, normText(el.textContent)]);
    });
    state.splitEls = [];
    if (state.ctx) state.ctx.revert();
    state.ctx = null;
    if (state.typer) {
      state.typer.kill();
      state.typer = null;
    }
    keep.forEach(function (pair) {
      pair[0].textContent = pair[1];
    });
  }

  /* ------------------------------------------------------------------ */
  /* Typewriter (GSAP timeline version of the original effect)            */
  /* ------------------------------------------------------------------ */
  function typewriter(words, el) {
    state.pendingType = { words: words, el: el };
    if (state.introDone) startTyping();
  }
  function startTyping() {
    var job = state.pendingType;
    if (!job || !job.el || !job.el.isConnected) return;
    state.pendingType = null;
    var words = (job.words && job.words.length ? job.words : ['']).slice();
    var el = job.el,
      node = el.firstChild;
    if (!node || node.nodeType !== 3) {
      node = doc.createTextNode('');
      el.insertBefore(node, el.firstChild);
    }
    if (!el.querySelector('.cursor')) {
      var cursor = doc.createElement('span');
      cursor.className = 'cursor';
      el.appendChild(cursor);
    }
    if (state.typer) state.typer.kill();
    if (!canAnimate) {
      node.textContent = words[0];
      return;
    }
    var tl = gsap.timeline({ repeat: -1, delay: 0.15 });
    words.forEach(function (word) {
      var o = { n: 0 },
        paint = function () {
          node.textContent = word.slice(0, Math.round(o.n));
        };
      tl.to(o, { n: word.length, duration: word.length * 0.065, ease: 'none', onUpdate: paint })
        .to({}, { duration: 1.9 })
        .to(o, { n: 0, duration: word.length * 0.03, ease: 'power1.in', onUpdate: paint })
        .to({}, { duration: 0.35 });
    });
    state.typer = tl;
  }

  /* ------------------------------------------------------------------ */
  /* Curtain: preloader exit + page transitions                           */
  /* ------------------------------------------------------------------ */
  function ensureCurtain() {
    var c = doc.querySelector('.motion-curtain');
    if (!c) {
      c = doc.createElement('div');
      c.className = 'motion-curtain';
      c.setAttribute('aria-hidden', 'true');
      c.innerHTML = '<span></span><span></span><span></span><i class="motion-curtain-label">here-is-leo</i>';
      doc.body.appendChild(c);
    }
    if (!c.querySelector('.motion-curtain-label')) {
      var label = doc.createElement('i');
      label.className = 'motion-curtain-label';
      label.textContent = 'here-is-leo';
      c.appendChild(label);
    }
    return c;
  }
  function curtainPanels(c) {
    return qsa(':scope > span', c);
  }
  function curtainIn(onCover) {
    var c = ensureCurtain(),
      panels = curtainPanels(c),
      label = c.querySelector('.motion-curtain-label');
    c.classList.remove('is-cover');
    c.classList.add('is-active');
    if (!canAnimate) {
      gsap.set(panels, { yPercent: 0 });
      if (onCover) onCover();
      return gsap.timeline();
    }
    var tl = gsap.timeline({ onComplete: onCover });
    tl.set(c, { visibility: 'visible' })
      .fromTo(panels, { yPercent: -101 }, { yPercent: 0, duration: 0.55, ease: 'power3.inOut', stagger: 0.07 }, 0)
      .fromTo(label, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.3, ease: 'power2.out' }, 0.35);
    return tl;
  }
  function curtainOut() {
    var c = doc.querySelector('.motion-curtain');
    if (!c) return gsap.timeline();
    var panels = curtainPanels(c),
      label = c.querySelector('.motion-curtain-label');
    var tl = gsap.timeline({
      onComplete: function () {
        c.classList.remove('is-active');
        c.classList.remove('is-cover');
        gsap.set(c, { clearProps: 'visibility' });
        gsap.set(panels, { yPercent: -101 });
      },
    });
    if (!canAnimate) {
      tl.set(panels, { yPercent: -101 });
      return tl;
    }
    tl.to(label, { opacity: 0, duration: 0.25 }, 0).to(panels, { yPercent: 101, duration: 0.7, ease: design() === 'bauhaus' ? 'power4.in' : 'power3.inOut', stagger: 0.08 }, 0.05);
    return tl;
  }
  function resetCurtain() {
    var c = doc.querySelector('.motion-curtain');
    if (!c) return;
    c.classList.remove('is-active', 'is-cover');
    gsap.set(curtainPanels(c), { yPercent: -101 });
    gsap.set(c.querySelector('.motion-curtain-label'), { opacity: 0 });
  }

  /* Page transition: cover → navigate. The destination page removes the curtain. */
  function initPageTransitions() {
    if (!canAnimate) return;
    doc.addEventListener('click', function (e) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
      if (!a) return;
      var href = a.getAttribute('href');
      if (!href || href.charAt(0) === '#' || a.hasAttribute('download') || (a.target && a.target !== '_self')) return;
      if (/\.(jpg|jpeg|png|gif|svg|pdf|zip)$/i.test(href)) return;
      var url;
      try {
        url = new URL(a.href, location.href);
      } catch (err) {
        return;
      }
      if (url.origin !== location.origin) return;
      if (!(/\.html?$/i.test(url.pathname) || /\/$/.test(url.pathname))) return;
      if (url.pathname === location.pathname && url.search === location.search) return;
      if (!state.revealed) return;
      e.preventDefault();
      try {
        sessionStorage.setItem(TRANSITION_KEY, '1');
      } catch (err) {}
      var label = ensureCurtain().querySelector('.motion-curtain-label');
      if (label) label.textContent = (a.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 24) || 'here-is-leo';
      curtainIn(function () {
        location.href = url.href;
      });
    });
    /* in-page anchors (#skills, #contact …) */
    doc.addEventListener('click', function (e) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      var a = e.target && e.target.closest ? e.target.closest('a[href^="#"]') : null;
      if (!a || a.dataset.noSmooth) return;
      var id = a.getAttribute('href');
      if (!id || id === '#') return;
      var el = doc.querySelector(id);
      if (!el) return;
      e.preventDefault();
      scrollToTarget(el);
      if (history.replaceState) history.replaceState(null, '', id);
    });
    /* bfcache: the page comes back exactly as it was left — possibly covered */
    window.addEventListener('pageshow', function (e) {
      if (e.persisted) {
        resetCurtain();
        ST.refresh();
      }
    });
  }

  /* ------------------------------------------------------------------ */
  /* Preloader                                                           */
  /* ------------------------------------------------------------------ */
  function revealPreloader(el) {
    if (state.revealed) {
      if (el && el.parentNode) el.parentNode.removeChild(el);
      return true;
    }
    state.revealed = true;
    if (state.beginReveals) {
      var begin = state.beginReveals;
      state.beginReveals = null;
      begin();
    }
    doc.body.classList.remove('preload-lock');
    root.classList.remove('motion-transition');
    try {
      sessionStorage.removeItem(TRANSITION_KEY);
    } catch (e) {}

    if (!canAnimate) {
      if (el && el.parentNode) el.parentNode.removeChild(el);
      resetCurtain();
      playIntro();
      return true;
    }

    /* Arriving from a page transition: the curtain already covers the page. */
    var covered = doc.querySelector('.motion-curtain.is-cover');
    if (covered || state.transition) {
      if (el) el.style.display = 'none';
      var c = covered || ensureCurtain();
      c.classList.remove('is-cover');
      c.classList.add('is-active');
      gsap.set(c, { visibility: 'visible' });
      gsap.set(curtainPanels(c), { yPercent: 0 });
      var label = c.querySelector('.motion-curtain-label');
      gsap.set(label, { opacity: 1 });
      var tl = gsap.timeline();
      tl.add(curtainOut(), 0.1).add(playIntro, 0.35).call(function () {
        if (el && el.parentNode) el.parentNode.removeChild(el);
      });
      return true;
    }

    /* First visit: logo shrinks, preloader wipes up onto the curtain, curtain leaves. */
    var mark = el && el.querySelector('.preloader-mark');
    var exit = gsap.timeline();
    exit
      .to(mark, { scale: 1.25, opacity: 0, duration: 0.4, ease: 'power2.in' }, 0)
      .add(curtainIn(), 0.05)
      .fromTo(el, { clipPath: 'inset(0% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.65, ease: 'power4.inOut' }, 0.3)
      .call(function () {
        if (el && el.parentNode) el.parentNode.removeChild(el);
      })
      .add(curtainOut(), 0.95)
      .add(playIntro, 1.05);
    return true;
  }

  /* ------------------------------------------------------------------ */
  /* Intro timeline (hero / page title)                                  */
  /* ------------------------------------------------------------------ */
  function buildIntro(withHeader) {
    var F = flavor(),
      rtl = isRtl(),
      header = doc.querySelector('.site-header');
    var tl = gsap.timeline({ paused: true, defaults: { ease: F.ease, duration: F.dur }, onComplete: function () {
      state.introDone = true;
      startTyping();
    } });
    if (withHeader && header) {
      tlFrom(tl, header, { yPercent: -130, duration: 0.9, ease: 'power3.out' }, 0)
        ; tlFrom(tl, qsa('.nav-links li'), { y: -16, opacity: 0, stagger: 0.06, duration: 0.6 }, 0.25)
        ; tlFrom(tl, qsa('.nav-actions > *'), { y: -12, opacity: 0, stagger: 0.06, duration: 0.5 }, 0.35);
    }
    if (isHome) {
      var words = splitWords(doc.querySelector('.hero h1'));
      tlFrom(tl, '.hero .eyebrow', { y: 18, opacity: 0, scale: 0.94, duration: 0.7 }, 0.1);
      tlFrom(tl, '.hero .typewriter', { opacity: 0, y: 8, duration: 0.5 }, 0.9);
      tlFrom(tl, '.hero p', { y: 24, opacity: 0, duration: 0.9 }, 0.95);
      tlFrom(tl, qsa('.hero-cta .btn'), { y: 18, opacity: 0, stagger: 0.09, duration: 0.7, ease: F.back }, 1.1);
      if (words.length) tlFrom(tl, words, { yPercent: 115, duration: F.wordDur, ease: F.wordEase, stagger: 0.07 }, 0.25);
      else tlFrom(tl, '.hero h1', { y: 30, opacity: 0, duration: 1 }, 0.25);
      var avatarImg = doc.querySelector('.hero-avatar img');
      if (avatarImg) {
        gsap.set(avatarImg, { transition: 'none' });
        tl.from(avatarImg, { scale: 0.55, opacity: 0, rotation: rtl ? -12 : 12, duration: 1.2, ease: F.back, clearProps: 'transform' }, 0.35)
          .from(avatarImg.parentNode, safeVars({ opacity: 0, duration: 0.6, clearProps: 'opacity' }), 0.35)
          .add(function () {
            if (!canAnimate) return;
            gsap.to(avatarImg, { y: 10, duration: 3.2, yoyo: true, repeat: -1, ease: 'sine.inOut' });
          });
      }
    } else {
      var title = splitWords(doc.querySelector('.about-hero h1'));
      tlFrom(tl, '.breadcrumbs', { y: 10, opacity: 0, duration: 0.6 }, 0.1);
      if (title.length) tlFrom(tl, title, { yPercent: 115, duration: F.wordDur, ease: F.wordEase, stagger: 0.06 }, 0.15);
      else tlFrom(tl, '.about-hero h1', { y: 26, opacity: 0, duration: 0.9 }, 0.15);
      tlFrom(tl, '.about-hero p', { y: 18, opacity: 0, duration: 0.8 }, 0.5);
      var aboutAvatar = doc.querySelector('.about-hero #hero-avatar img');
      if (aboutAvatar) {
        gsap.set(aboutAvatar, { transition: 'none' });
        tl.from(aboutAvatar, { scale: 0.6, opacity: 0, rotation: rtl ? -10 : 10, duration: 1.1, ease: F.back, clearProps: 'transform' }, 0.2)
          .from(aboutAvatar.parentNode, safeVars({ opacity: 0, duration: 0.6, clearProps: 'opacity' }), 0.2);
      }
    }
    return tl;
  }
  function playIntro() {
    if (state.intro) state.intro.play(0);
    else state.introDone = true;
  }

  /* ------------------------------------------------------------------ */
  /* Scroll-driven setup — rebuilt on every (re)render                   */
  /* ------------------------------------------------------------------ */
  function drawIcons(batch) {
    if (!window.DrawSVGPlugin) return;
    var parts = [];
    batch.forEach(function (el) {
      if (el.matches && el.matches('svg, .icon-svg')) return;
      parts.push.apply(parts, qsa('.icon-svg path, .icon-svg circle, .icon-svg rect, .icon-svg line, .icon-svg polyline, .icon-svg ellipse', el));
    });
    if (!parts.length) return;
    gsap.fromTo(parts, { drawSVG: '0%' }, { drawSVG: '100%', duration: 1, ease: 'power2.out', stagger: 0.04, overwrite: false });
  }

  function setup() {
    var F = flavor(),
      rtl = isRtl();
    var sign = rtl ? 1 : -1; /* slide-in comes from the reading-start side */

    /* 1. Generic card reveals */
    var reveals = qsa('.reveal').filter(function (el) {
      return !el.classList.contains('stat-card');
    });
    if (reveals.length) {
      gsap.set(reveals, { opacity: 0, y: F.rise, x: F.slide ? sign * F.slide : 0, rotation: F.rot || 0, transition: 'none' });
      var beginReveals = function () {
      ST.batch(reveals, {
        start: 'top 92%',
        once: true,
        onEnter: function (batch) {
          gsap.to(batch, {
            opacity: 1,
            x: 0,
            y: 0,
            rotation: 0,
            duration: F.dur,
            ease: F.ease,
            stagger: F.stagger,
            overwrite: true,
            clearProps: 'transform,opacity,transition',
          });
          drawIcons(batch);
        },
      });
      };
      /* on first load the cards already in view wait for the curtain, so the stagger is actually seen */
      if (state.revealed) beginReveals();
      else state.beginReveals = beginReveals;
    }

    /* 2. Section heads: tag chip → split words → subtitle */
    qsa('.section-head').forEach(function (head) {
      var h2 = head.querySelector('h2'),
        tag = head.querySelector('.section-tag'),
        p = head.querySelector('p');
      var trig = function (extra) {
        var o = { trigger: head, start: 'top 88%', once: true };
        if (extra) for (var k in extra) o[k] = extra[k];
        return o;
      };
      if (tag) fromOnScroll(tag, { y: 14, opacity: 0, scale: 0.92, duration: 0.6, ease: F.back, scrollTrigger: trig() });
      if (h2 && h2.textContent.trim()) {
        var words = splitWords(h2);
        if (words.length) fromOnScroll(words, { yPercent: 115, duration: F.wordDur, ease: F.wordEase, stagger: 0.05, scrollTrigger: trig() });
        else fromOnScroll(h2, { y: 24, opacity: 0, duration: F.dur, scrollTrigger: trig() });
      }
      if (p) fromOnScroll(p, { y: 12, opacity: 0, duration: 0.7, delay: 0.15, scrollTrigger: trig() });
    });

    /* 3. Stats: 3D flip-in + number counters */
    var stats = qsa('#stats-section .stat-card');
    if (stats.length) {
      gsap.set(stats, { opacity: 0, y: 40, rotationX: -60, transformPerspective: 700, transition: 'none' });
      ST.create({
        trigger: '#stats-section',
        start: 'top 85%',
        once: true,
        onEnter: function () {
          gsap.to(stats, { opacity: 1, y: 0, rotationX: 0, duration: F.dur, ease: F.back, stagger: 0.09, clearProps: 'transform,opacity,transition' });
          qsa('#stats-section [data-count]').forEach(function (el) {
            var target = parseFloat(el.dataset.count) || 0,
              suffix = el.dataset.suffix || '',
              o = { v: 0 };
            el.textContent = '0' + suffix;
            gsap.to(o, {
              v: target,
              duration: 1.8,
              ease: 'power2.out',
              snap: { v: 1 },
              onUpdate: function () {
                el.textContent = Math.round(o.v) + suffix;
              },
              onComplete: function () {
                el.textContent = target + suffix;
              },
            });
          });
        },
      });
    }

    /* 4. Skill bars grow from the start side; percent labels count up */
    qsa('.skill-level .bar').forEach(function (bar) {
      var parent = bar.parentNode;
      gsap.set(bar, { scaleX: 0, transformOrigin: rtl ? 'right center' : 'left center' });
      gsap.to(bar, { scaleX: 1, duration: 1.3, ease: 'power3.inOut', scrollTrigger: { trigger: parent, start: 'top 92%', once: true } });
    });
    qsa('.skill-card').forEach(function (card) {
      var label = card.querySelector('.level-label span:nth-child(2), .resume-skill-percent');
      if (!label) return;
      var pct = parseInt(label.textContent, 10) || 0,
        o = { v: 0 };
      label.textContent = '0%';
      gsap.to(o, {
        v: pct,
        duration: 1.3,
        ease: 'power3.inOut',
        snap: { v: 1 },
        scrollTrigger: { trigger: card, start: 'top 92%', once: true },
        onUpdate: function () {
          label.textContent = Math.round(o.v) + '%';
        },
        onComplete: function () {
          label.textContent = pct + '%';
        },
      });
    });

    /* 5. Timeline accent bars grow with scroll */
    qsa('.timeline-item').forEach(function (item) {
      gsap.fromTo(item, { '--line': 0 }, { '--line': 1, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: item, start: 'top 90%', once: true } });
    });

    /* 6. CTA blocks + footer */
    qsa('.about-preview').forEach(function (el) {
      fromOnScroll(el, { y: 30, opacity: 0, duration: F.dur, ease: F.ease, scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
    });
    var footer = doc.querySelector('#smooth-content footer, footer');
    if (footer) fromOnScroll(footer, { opacity: 0, y: 20, duration: 0.8, scrollTrigger: { trigger: footer, start: 'top 96%', once: true } });

    /* 7. Confetti burst on the donation banner */
    var banner = doc.querySelector('.donation-banner');
    if (banner) {
      var pieces = qsa('.confetti', banner);
      if (pieces.length) {
        gsap.set(pieces, { xPercent: -50, yPercent: -50, opacity: 0, scale: 0 });
        ST.create({
          trigger: banner,
          start: 'top 70%',
          once: true,
          onEnter: function () {
            pieces.forEach(function (piece, i) {
              var angle = (-90 + (Math.random() * 150 - 75)) * (Math.PI / 180),
                speed = gsap.utils.random(150, 280),
                dx = Math.cos(angle) * speed,
                dy = Math.sin(angle) * speed;
              gsap
                .timeline({ delay: i * 0.035 })
                .to(piece, { opacity: 1, scale: 1, duration: 0.15, ease: 'power1.out' })
                .to(piece, { x: dx, y: dy, rotation: gsap.utils.random(-180, 180), duration: 0.6, ease: 'power2.out' }, 0)
                .to(piece, { x: dx * 1.3, y: dy + 240, rotation: '+=150', opacity: 0, duration: 0.9, ease: 'power1.in' }, 0.6);
            });
          },
        });
      }
    }

    /* 8. Parallax: hero text drifts and fades while scrolling away */
    var heroText = doc.querySelector('.hero-text');
    if (heroText) {
      gsap.to(heroText, { yPercent: -10, opacity: 0.25, ease: 'none', scrollTrigger: { trigger: heroText.parentNode, start: 'top top', end: 'bottom 35%', scrub: true } });
    }

    /* 9. Header: hide on scroll down, return on scroll up */
    var header = doc.querySelector('.site-header');
    if (header) {
      var hidden = false,
        lastY = -1;
      var showHeader = function () {
        if (!hidden) return;
        hidden = false;
        gsap.to(header, { yPercent: 0, duration: 0.4, ease: 'power3.out' });
      };
      var hideHeader = function () {
        if (hidden) return;
        hidden = true;
        gsap.to(header, { yPercent: -130, duration: 0.4, ease: 'power3.out' });
      };
      ST.create({
        start: 0,
        end: 'max',
        onUpdate: function (self) {
          var y = self.scroll();
          if (doc.querySelector('.mobile-menu-panel.is-open') || y < 260) return showHeader();
          /* use the travelled distance rather than self.direction: smooth scrolling
             emits a zero-distance update when it settles, which flips the direction */
          if (y > lastY + 4) hideHeader();
          else if (y < lastY - 4) showHeader();
          lastY = y;
        },
      });
    }

    /* 10. Scroll progress */
    var progress = doc.querySelector('.motion-progress');
    if (!progress) {
      progress = doc.createElement('div');
      progress.className = 'motion-progress';
      progress.setAttribute('aria-hidden', 'true');
      progress.innerHTML = '<i></i>';
      doc.body.appendChild(progress);
    }
    gsap.set(progress, { scaleX: 0 });
    gsap.to(progress, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });

    /* 11. Magnetic buttons + card spotlights + click ripple (helpers from script.js) */
    bindMagnetic();
    if (typeof window.initSpotlights === 'function') window.initSpotlights();
    if (typeof window.initRipple === 'function') window.initRipple();

    /* 12. Intro for the hero / page title (paused until the curtain leaves) */
    if (canAnimate) state.intro = buildIntro(!state.introDone);
    else state.introDone = true;
  }

  /* ------------------------------------------------------------------ */
  /* Interactions                                                        */
  /* ------------------------------------------------------------------ */
  function bindMagnetic() {
    if (coarse || lowPerf || !canAnimate) return;
    qsa('.btn, .donate-btn, .theme-toggle, .lang-toggle, .project-link, .page-btn, .filter-btn').forEach(function (el) {
      if (el.dataset.magnet) return;
      el.dataset.magnet = '1';
      var xTo = gsap.quickTo(el, 'x', { duration: 0.4, ease: 'power3' }),
        yTo = gsap.quickTo(el, 'y', { duration: 0.4, ease: 'power3' }),
        timer;
      el.addEventListener('pointerenter', function () {
        clearTimeout(timer);
        el.style.transitionProperty = 'background-color, box-shadow, color, border-color, opacity';
      });
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        xTo((e.clientX - r.left - r.width / 2) * 0.28);
        yTo((e.clientY - r.top - r.height / 2) * 0.36);
      });
      el.addEventListener('pointerleave', function () {
        xTo(0);
        yTo(0);
        timer = setTimeout(function () {
          el.style.transitionProperty = '';
          gsap.set(el, { clearProps: 'transform' });
        }, 450);
      });
    });
  }

  /* Custom cursor (classic design only — bauhaus hides it by design) */
  function buildCursor() {
    if (state.cursor || coarse || lowPerf || !canAnimate || design() !== 'classic') return;
    var field = doc.createElement('div');
    field.className = 'particle-field';
    for (var i = 0; i < 28; i++) {
      var p = doc.createElement('span');
      p.className = 'particle';
      p.style.left = 100 * Math.random() + '%';
      p.style.top = 60 + 45 * Math.random() + '%';
      p.style.setProperty('--duration', 9 + 13 * Math.random() + 's');
      p.style.setProperty('--delay', -14 * Math.random() + 's');
      p.style.setProperty('--drift', 180 * Math.random() - 90 + 'px');
      field.appendChild(p);
    }
    var cursor = doc.createElement('div');
    cursor.className = 'custom-cursor';
    cursor.innerHTML = '<span class="custom-cursor-ring"></span><span class="custom-cursor-dot"></span>';
    var glow = doc.createElement('div');
    glow.className = 'cursor-glow';
    var trail = doc.createElement('div');
    trail.className = 'cursor-trail';
    var trailDots = [];
    for (var j = 0; j < 6; j++) {
      var d = doc.createElement('span');
      d.className = 'cursor-trail-dot';
      d.style.setProperty('--i', j);
      trail.appendChild(d);
      trailDots.push(d);
    }
    doc.body.appendChild(field);
    doc.body.appendChild(glow);
    doc.body.appendChild(trail);
    doc.body.appendChild(cursor);
    doc.body.classList.add('has-custom-cursor');

    var ring = cursor.firstChild,
      dot = cursor.lastChild;
    var quick = function (el, duration) {
      return { x: gsap.quickTo(el, 'x', { duration: duration, ease: 'power3' }), y: gsap.quickTo(el, 'y', { duration: duration, ease: 'power3' }) };
    };
    var q = {
      dot: quick(dot, 0.08),
      ring: quick(ring, 0.35),
      glow: quick(glow, 0.9),
      trail: trailDots.map(function (d, k) {
        return quick(d, 0.14 + k * 0.06);
      }),
    };
    var shown = false,
      on = function (el) {
        el.classList.add('is-visible');
      },
      off = function (el) {
        el.classList.remove('is-visible');
      };
    var HOVER = 'a, button, .btn, .donate-btn, input, textarea, select, .project-card, .skill-card, .focus-card, .contact-card, .repo-card, .blog-post-card, .timeline-item, .nav-links a, .brand, .project-link, .design-card, .design-fab';
    var TEXT = 'p, h1, h2, h3, h4, li, .stat-card .label, .project-date';
    var move = function (e) {
      var x = e.clientX,
        y = e.clientY;
      if (!shown) {
        shown = true;
        gsap.set([dot, ring, glow].concat(trailDots), { x: x, y: y });
        on(cursor);
        on(glow);
        on(trail);
      }
      q.dot.x(x);
      q.dot.y(y);
      q.ring.x(x);
      q.ring.y(y);
      q.glow.x(x);
      q.glow.y(y);
      q.trail.forEach(function (t) {
        t.x(x);
        t.y(y);
      });
      root.style.setProperty('--cursor-x', x + 'px');
      root.style.setProperty('--cursor-y', y + 'px');
    };
    var over = function (e) {
      var t = e.target;
      if (!t || !t.closest) return;
      var interactive = !!t.closest(HOVER),
        text = !interactive && !!t.closest(TEXT);
      cursor.classList.toggle('is-hover', interactive);
      glow.classList.toggle('is-hover', interactive);
      cursor.classList.toggle('is-text', text);
    };
    var down = function () {
        cursor.classList.add('is-active');
      },
      up = function () {
        cursor.classList.remove('is-active');
      };
    var leave = function () {
        shown = false;
      off(cursor);
      off(glow);
      off(trail);
    };
    doc.addEventListener('pointermove', move, { passive: true });
    doc.addEventListener('pointerover', over, { passive: true });
    doc.addEventListener('pointerdown', down);
    doc.addEventListener('pointerup', up);
    doc.documentElement.addEventListener('pointerleave', leave);
    state.cursor = { field: field, cursor: cursor, glow: glow, trail: trail, handlers: [move, over, down, up, leave] };
  }
  function destroyCursor() {
    var c = state.cursor;
    if (!c) return;
    doc.removeEventListener('pointermove', c.handlers[0]);
    doc.removeEventListener('pointerover', c.handlers[1]);
    doc.removeEventListener('pointerdown', c.handlers[2]);
    doc.removeEventListener('pointerup', c.handlers[3]);
    doc.documentElement.removeEventListener('pointerleave', c.handlers[4]);
    [c.field, c.cursor, c.glow, c.trail].forEach(function (el) {
      if (el && el.parentNode) el.parentNode.removeChild(el);
    });
    doc.body.classList.remove('has-custom-cursor');
    state.cursor = null;
  }

  /* ------------------------------------------------------------------ */
  /* Public: refresh — rebuild every scroll animation for the current DOM */
  /* ------------------------------------------------------------------ */
  function refresh() {
    try {
      prepare();
      if (!canAnimate) {
        /* reduced motion: no ScrollTriggers, nothing hidden */
        gsap.set('.reveal, .motion-word', { clearProps: 'all' });
        return;
      }
      state.ctx = gsap.context(function () {
        setup();
      }, doc.getElementById('smooth-content') || doc.body);
    } catch (err) {
      /* Never leave content hidden because an animation failed */
      console.error('[motion] setup failed, showing everything', err);
      if (state.ctx) state.ctx.revert();
      gsap.set('.reveal, .motion-word', { clearProps: 'all' });
      state.introDone = true;
    }
    buildCursor();
    ST.refresh();
  }

  function rerender(fn) {
    var content = doc.getElementById('smooth-content') || doc.body;
    if (!canAnimate || !state.revealed) {
      prepare();
      fn();
      return;
    }
    gsap.to(content, {
      opacity: 0,
      duration: 0.18,
      ease: 'power1.in',
      onComplete: function () {
        prepare(); /* restore DOM before the renderer rewrites text */
        fn(); /* render() → SiteMotion.refresh() runs synchronously inside */
        gsap.fromTo(content, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: 'power1.out', clearProps: 'opacity' });
        playIntro();
      },
    });
  }

  /* Blog post overlay */
  function openOverlay(el) {
    if (!el || !canAnimate) return;
    var box = el.querySelector('.post-overlay-content');
    gsap.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: 'power1.out' });
    if (box) gsap.fromTo(box, { y: 40, opacity: 0, scale: 0.98 }, { y: 0, opacity: 1, scale: 1, duration: 0.55, ease: 'power3.out' });
  }
  function closeOverlay(el, done) {
    if (!el) return;
    if (!canAnimate) {
      done && done();
      return;
    }
    var box = el.querySelector('.post-overlay-content');
    gsap.to(box, { y: 30, opacity: 0, duration: 0.25, ease: 'power2.in' });
    gsap.to(el, {
      opacity: 0,
      duration: 0.3,
      ease: 'power1.in',
      onComplete: function () {
        done && done();
      },
    });
  }

  /* ------------------------------------------------------------------ */
  /* Boot                                                                */
  /* ------------------------------------------------------------------ */
  function boot() {
    if (reduceMotion) root.classList.add('motion-reduced');
    buildSmoother();
    initPageTransitions();

    /* Arriving from a page transition: the head snippet already covered the viewport */
    var covered = doc.querySelector('.motion-curtain.is-cover');
    if (covered) {
      state.transition = true;
      root.classList.add('motion-transition');
    }

    if (!canAnimate) {
      /* Everything visible, instantly */
      gsap.set('.reveal', { clearProps: 'all' });
      state.introDone = true;
      startTyping();
      return;
    }

    /* Pages without script.js never call refresh() themselves */
    if (typeof window.render !== 'function') refresh();

    /* Keep ScrollTrigger in sync once webfonts have finished laying out */
    if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(function () {
      ST.refresh();
    });
    window.addEventListener('load', function () {
      ST.refresh();
    });

    /* Printing (resume): show everything, no transforms */
    window.addEventListener('beforeprint', function () {
      if (state.ctx) state.ctx.revert();
      if (state.smoother) state.smoother.paused(true);
      gsap.set('#smooth-content', { clearProps: 'all' });
      gsap.set('.reveal, .motion-word', { clearProps: 'all' });
    });
    window.addEventListener('afterprint', function () {
      if (state.smoother) state.smoother.paused(false);
      refresh();
    });

    /* Design switch → different motion flavour + cursor policy */
    doc.addEventListener('design:changed', function () {
      destroyCursor();
      refresh();
    });
    /* Pages whose inline scripts re-render lists after script.js has finished */
    ['blog:rendered', 'projects:rendered'].forEach(function (name) {
      doc.addEventListener(name, function () {
        refresh();
      });
    });
  }

  window.SiteMotion = {
    active: true,
    version: '1.0.0',
    refresh: refresh,
    prepare: prepare,
    rerender: rerender,
    revealPreloader: revealPreloader,
    typewriter: typewriter,
    scrollTo: scrollToTarget,
    openOverlay: openOverlay,
    closeOverlay: closeOverlay,
    _state: state,
  };

  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
