(function () {
  'use strict';

  /* Egyszerű HTML-escape a content.js adataihoz */
  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* Fókusz a nyitott ablakon (galéria, vélemény) belül marad Tab / Shift+Tab esetén */
  function keepFocusIn(container, event) {
    if (!container) return;
    var list = container.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])');
    if (!list.length) return;
    var first = list[0];
    var last = list[list.length - 1];
    var inside = container.contains(document.activeElement);
    if (event.shiftKey && (document.activeElement === first || !inside)) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && (document.activeElement === last || !inside)) {
      event.preventDefault();
      first.focus();
    }
  }

  /* Módváltás (sötét/világos, Fotó/Videó): bal felső sarokból induló wipe.
     Visszaad egy ígéretet, ami a wipe végén teljesül (ha van View Transition). */
  function withCornerWipe(apply) {
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || typeof document.startViewTransition !== 'function') {
      apply();
      return null;
    }
    try {
      var transition = document.startViewTransition(function () { apply(); });
      return transition && transition.finished ? transition.finished : null;
    } catch (_) {
      apply();
      return null;
    }
  }

  /* Lábléc évszáma */
  var yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* Szerkeszthető tartalom: egyetlen forrás a content.js */
  var CONTENT = window.PORTFOLIO_CONTENT || {};

  /* Admin előnézet: ?preview=1 esetén a böngészőben mentett tartalom */
  if (/[?&]preview=1/.test(window.location.search)) {
    try {
      var previewData = JSON.parse(localStorage.getItem('hegedus-portfolio-content-v1') || 'null');
      if (previewData) CONTENT = previewData;
    } catch (_) {}
  }

  /* Szövegek, képek és ismétlődő tartalmak betöltése a content.js-ből */
  var contentTexts = (CONTENT && CONTENT.texts) || {};

  /* Az admin hivatkozás csak helyi gépen (vagy fájlból nyitva) látszik */
  (function initLocalOnlyNote() {
    var note = document.querySelector('.helper-note');
    if (!note) return;
    var host = window.location.hostname;
    var local = window.location.protocol === 'file:' || host === 'localhost' || host === '127.0.0.1' || host === '::1' || host === '[::1]';
    if (local) note.hidden = false;
  })();

  Array.prototype.forEach.call(document.querySelectorAll('[data-edit]'), function (el) {
    var key = el.getAttribute('data-edit');
    if (typeof contentTexts[key] === 'string' && contentTexts[key] !== '') {
      el.textContent = contentTexts[key];
    }
  });

  /* Képek: hero háttérkép és a Rólam fotó */
  (function initImages() {
    var images = CONTENT.images || {};
    var hero = document.getElementById('hero-img');
    if (hero && typeof images.hero === 'string' && images.hero) hero.src = images.hero;

    var aboutImg = document.getElementById('about-img');
    var aboutGrid = document.getElementById('aboutGrid');
    var figure = document.getElementById('aboutFigure');
    var noPhoto = function () {
      if (aboutImg) aboutImg.hidden = true;
      if (figure) figure.hidden = true;
      if (aboutGrid) aboutGrid.classList.add('no-photo');
    };
    if (aboutImg) {
      if (typeof images.about === 'string' && images.about) {
        aboutImg.addEventListener('error', noPhoto);
        aboutImg.src = images.about;
        aboutImg.hidden = false;
        if (aboutImg.complete && aboutImg.naturalWidth === 0) {
          noPhoto();
        }
      } else {
        /* Nincs beállított Rólam fotó: a kép helye rejtve marad. */
        noPhoto();
      }
    }
  })();

  /* Elérhetőségek (e-mail, Instagram) a fejlécben és a nyitókép alatt */
  (function initContact() {
    var contact = (CONTENT && CONTENT.contact) || {};
    var email = typeof contact.email === 'string' ? contact.email.trim() : '';
    var instagram = typeof contact.instagram === 'string' ? contact.instagram.trim().replace(/^@/, '') : '';
    if (email) {
      Array.prototype.forEach.call(document.querySelectorAll('[data-contact-email]'), function (el) {
        el.href = 'mailto:' + email;
        var label = el.querySelector('.contact-text');
        if (label) label.textContent = email;
        el.setAttribute('aria-label', el.classList.contains('header-contact-link') ? 'E-mail: ' + email : 'E-mail írása: ' + email);
      });
    }
    if (instagram) {
      var url = 'https://www.instagram.com/' + instagram;
      Array.prototype.forEach.call(document.querySelectorAll('[data-contact-instagram]'), function (el) {
        el.href = url;
        var label = el.querySelector('.contact-text');
        if (label) label.textContent = '@' + instagram;
        el.setAttribute('aria-label', 'Instagram: @' + instagram);
      });
    }
  })();

  /* Bizalomépítő számok a Munkáim felett, felszámláló animációval */
  (function initStats() {
    var host = document.getElementById('trustStats');
    var stats = Array.isArray(CONTENT.stats) ? CONTENT.stats : [];
    if (!host || !stats.length) return;
    var fmt = function (n) {
      try { return Number(n).toLocaleString('hu-HU'); } catch (_) { return String(n); }
    };
    host.innerHTML = stats.map(function (s) {
      var value = Number(s.value) || 0;
      var suffix = s.suffix || '';
      var label = s.label || '';
      return '<div class="trust-item">' +
        '<span class="trust-value" data-value="' + value + '" aria-label="' + escapeHtml(fmt(value) + suffix + ' ' + label) + '">' +
        '<span class="trust-num" aria-hidden="true">0</span><span class="trust-suffix" aria-hidden="true">' + escapeHtml(suffix) + '</span></span>' +
        '<span class="trust-label" aria-hidden="true">' + escapeHtml(label) + '</span>' +
        '</div>';
    }).join('');
    var values = Array.prototype.slice.call(host.querySelectorAll('.trust-value'));
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var setFinal = function (el) {
      el.querySelector('.trust-num').textContent = fmt(el.getAttribute('data-value'));
      el.classList.add('is-done');
    };
    if (reduce || !('IntersectionObserver' in window)) {
      values.forEach(setFinal);
      return;
    }
    var animate = function (el) {
      if (el.getAttribute('data-animated') === '1') return;
      el.setAttribute('data-animated', '1');
      var target = Number(el.getAttribute('data-value')) || 0;
      var num = el.querySelector('.trust-num');
      var start = null;
      var duration = 3600;
      var step = function (ts) {
        if (start === null) start = ts;
        var p = Math.min(1, (ts - start) / duration);
        /* Lassú, lágy gyorsulás és fékezés (ease-in-out), hogy a pörgés ne ugorjon. */
        var eased = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
        num.textContent = fmt(Math.round(target * eased));
        if (p < 1) requestAnimationFrame(step);
        else { num.textContent = fmt(target); el.classList.add('is-done'); }
      };
      requestAnimationFrame(step);
    };
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { animate(entry.target); io.unobserve(entry.target); }
      });
    }, { threshold: 0.4 });
    values.forEach(function (el) { io.observe(el); });
  })();

  /* Folyamat lépései */
  (function initProcess() {
    var host = document.getElementById('processNodes');
    var steps = Array.isArray(CONTENT.process) ? CONTENT.process : [];
    if (!host || !steps.length) return;
    host.innerHTML = steps.map(function (step, i) {
      var node = '<article class="flow-node' + (i === 1 ? ' highlight' : '') + '">' +
        '<div class="node-top"><span class="node-index">' + (i + 1) + '</span>' +
        '<span class="node-port"><span class="node-port-dot"></span>' + escapeHtml(step.port || '') + '</span></div>' +
        '<h3 class="node-heading">' + escapeHtml(step.heading || '') + '</h3>' +
        '<p class="node-copy">' + escapeHtml(step.copy || '') + '</p>' +
        '</article>';
      return i > 0 ? '<div class="node-connector" aria-hidden="true"></div>' + node : node;
    }).join('');
  })();

  /* GYIK kártyák */
  (function initFaq() {
    var host = document.getElementById('faqGrid');
    var list = Array.isArray(CONTENT.faq) ? CONTENT.faq : [];
    if (!host || !list.length) return;
    host.innerHTML = list.map(function (item, i) {
      var answer = escapeHtml(item.a || '').replace(/\{badge:([^}]+)\}/g, '<span class="coupon-badge">$1</span>');
      return '<details class="faq-card"' + (i === 0 ? ' open' : '') + '>' +
        '<summary class="faq-summary">' +
        '<span class="faq-num">' + (i < 9 ? '0' : '') + (i + 1) + '</span>' +
        '<span class="faq-question">' + escapeHtml(item.q || '') + '</span>' +
        '<span class="faq-icon" aria-hidden="true"></span>' +
        '</summary>' +
        '<div class="faq-answer"><p>' + answer + '</p></div>' +
        '</details>';
    }).join('');
  })();

  /* A jogi szövegek külön oldalon vannak (jog.html), ezért itt nem töltődnek be. */

  /* Lenyíló blokkok (GYIK, jogi szövegek): rugós nyitás és zárás
     túlnyúlással és visszahököléssel */
  (function initDetailsMotion() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (typeof Element.prototype.animate !== 'function') return;

    var EASE_OUT = 'cubic-bezier(0.22, 1, 0.36, 1)';
    var SPRING = 'cubic-bezier(0.34, 1.56, 0.64, 1)';
    var running = new WeakMap();

    var stop = function (details) {
      var anim = running.get(details);
      if (anim) {
        try { anim.cancel(); } catch (_) {}
        running.delete(details);
      }
      var body = details.lastElementChild;
      if (body) {
        body.style.height = '';
        body.style.overflow = '';
      }
      if (details.classList.contains('is-closing')) {
        details.classList.remove('is-closing');
        details.open = false;
      }
    };

    var openDetails = function (details, body) {
      details.classList.remove('is-closing');
      details.open = true;
      var h = body.offsetHeight;
      var inner = body.firstElementChild;
      if (!h) return;
      body.style.overflow = 'hidden';
      body.style.height = h + 'px';
      var anim = body.animate([
        { height: '0px', opacity: 0 },
        { height: (h * 1.08) + 'px', opacity: 1, offset: 0.62 },
        { height: h + 'px', opacity: 1 }
      ], { duration: 520, easing: EASE_OUT });
      if (inner) {
        inner.animate([
          { transform: 'translateY(-12px)', opacity: 0 },
          { transform: 'translateY(0)', opacity: 1 }
        ], { duration: 640, easing: SPRING });
      }
      running.set(details, anim);
      anim.onfinish = function () {
        running.delete(details);
        body.style.height = '';
        body.style.overflow = '';
      };
    };

    var closeDetails = function (details, body) {
      var h = body.offsetHeight;
      var inner = body.firstElementChild;
      if (!h) {
        details.open = false;
        return;
      }
      details.classList.add('is-closing');
      body.style.overflow = 'hidden';
      body.style.height = h + 'px';
      var anim = body.animate([
        { height: h + 'px', opacity: 1 },
        { height: '0px', opacity: 0 }
      ], { duration: 340, easing: 'cubic-bezier(0.4, 0, 0.2, 1)' });
      if (inner) {
        inner.animate([
          { transform: 'translateY(0)', opacity: 1 },
          { transform: 'translateY(-10px)', opacity: 0 }
        ], { duration: 260, easing: 'ease-in' });
      }
      running.set(details, anim);
      anim.onfinish = function () {
        running.delete(details);
        details.open = false;
        details.classList.remove('is-closing');
        body.style.height = '';
        body.style.overflow = '';
      };
    };

    document.addEventListener('click', function (event) {
      var summary = event.target && event.target.closest ? event.target.closest('summary') : null;
      if (!summary || !summary.parentElement) return;
      var details = summary.parentElement;
      if (details.tagName !== 'DETAILS') return;
      if (!details.classList.contains('faq-card') && !details.classList.contains('legal-item')) return;
      var body = details.lastElementChild;
      if (!body || body === summary) return;
      event.preventDefault();
      stop(details);
      if (details.open) closeDetails(details, body); else openDetails(details, body);
    });
  })();

  /* Csomagok: fotó és videó változat */
  function renderPackages(mode) {
    var list = (CONTENT.packages && CONTENT.packages[mode]) || [];
    var host = document.getElementById(mode === 'video' ? 'packageVideoGrid' : 'packagePhotoGrid');
    if (!host) return;
    host.innerHTML = list.map(function (pkg) {
      var items = (Array.isArray(pkg.items) ? pkg.items : []).map(function (line) {
        var raw = String(line == null ? '' : line);
        var pos = raw.indexOf('|');
        if (pos === -1) return '<li>' + escapeHtml(raw) + '</li>';
        return '<li><strong>' + escapeHtml(raw.slice(0, pos).trim()) + '</strong> – ' + escapeHtml(raw.slice(pos + 1).trim()) + '</li>';
      }).join('');
      return '<li><article class="package-card' + (pkg.featured ? ' package-card--featured' : '') + '">' +
        '<p class="package-badge' + (pkg.featured ? ' package-badge--featured' : '') + '">' + escapeHtml(pkg.badge || '') + '</p>' +
        '<h3 class="package-name">' + escapeHtml(pkg.name || '') + '</h3>' +
        '<p class="package-sub">' + escapeHtml(pkg.sub || '') + '</p>' +
        '<p class="package-desc">' + escapeHtml(pkg.desc || '') + '</p>' +
        (items ? '<ul class="package-list">' + items + '</ul>' : '') +
        '<p class="package-deadline">' + escapeHtml(pkg.deadline || '') + '</p>' +
        '<a class="btn package-cta" href="#foglalas">' + escapeHtml(pkg.cta || 'Konzultáció') + '</a>' +
        '</article></li>';
    }).join('');
  }
  renderPackages('photo');
  renderPackages('video');

  /* Fejléc segédlet: lenyitható panel balra.
     Egérrel a bal felső menügombra érve automatikusan lenyílik. */
  var helperToggle = document.getElementById('helperToggle');
  var helperPanel = document.getElementById('helperPanel');
  if (helperToggle && helperPanel) {
    var reduceHelper = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var helperAnim = null;
    var helperCloseTimer = null;
    var helperHoverOpened = false;
    var openHelper = function () {
      if (helperCloseTimer) {
        clearTimeout(helperCloseTimer);
        helperCloseTimer = null;
      }
      helperToggle.setAttribute('aria-expanded', 'true');
      if (!helperPanel.hidden) return;
      helperPanel.hidden = false;
      if (reduceHelper || typeof helperPanel.animate !== 'function') return;
      if (helperAnim) helperAnim.cancel();
      helperAnim = helperPanel.animate([
        { opacity: 0, transform: 'translateY(-12px) scale(0.96)' },
        { opacity: 1, transform: 'translateY(0) scale(1)' }
      ], { duration: 440, easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)' });
      helperAnim.onfinish = function () { helperAnim = null; };
    };
    var closeHelper = function () {
      if (helperCloseTimer) {
        clearTimeout(helperCloseTimer);
        helperCloseTimer = null;
      }
      helperHoverOpened = false;
      if (helperPanel.hidden) return;
      helperToggle.setAttribute('aria-expanded', 'false');
      if (reduceHelper || typeof helperPanel.animate !== 'function') {
        helperPanel.hidden = true;
        return;
      }
      if (helperAnim) helperAnim.cancel();
      helperAnim = helperPanel.animate([
        { opacity: 1, transform: 'translateY(0) scale(1)' },
        { opacity: 0, transform: 'translateY(-8px) scale(0.97)' }
      ], { duration: 180, easing: 'ease-in' });
      helperAnim.onfinish = function () {
        helperPanel.hidden = true;
        helperAnim = null;
      };
    };
    helperToggle.addEventListener('click', function (event) {
      event.stopPropagation();
      /* Ha az egér már kinyitotta, a kattintás ne csukja be azonnal */
      if (helperHoverOpened) { openHelper(); return; }
      if (helperPanel.hidden) openHelper(); else closeHelper();
    });
    helperPanel.addEventListener('click', function (event) {
      if (event.target.closest('a, button')) closeHelper();
    });
    document.addEventListener('click', function (event) {
      if (!helperPanel.hidden && !helperPanel.contains(event.target) && !helperToggle.contains(event.target)) {
        closeHelper();
      }
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') closeHelper();
    });

    /* Asztali gépen a menügombra és a panelre vive az egeret a panel nyitva marad.
       A zárás rövid késleltetéssel indul, hogy át lehessen csúsztatni az egérrel. */
    var helperZone = helperToggle.closest('.header-left') || helperToggle.parentElement;
    if (helperZone && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      var isMouse = function (event) {
        return event.pointerType === 'mouse' || event.pointerType === 'pen';
      };
      helperZone.addEventListener('pointerenter', function (event) {
        if (!isMouse(event)) return;
        if (helperPanel.hidden) {
          helperHoverOpened = true;
          openHelper();
        }
      });
      helperZone.addEventListener('pointerleave', function (event) {
        if (!isMouse(event)) return;
        if (helperPanel.hidden) return;
        if (helperCloseTimer) clearTimeout(helperCloseTimer);
        helperCloseTimer = setTimeout(function () {
          helperCloseTimer = null;
          if (!helperZone.matches(':hover')) {
            helperHoverOpened = false;
            closeHelper();
          }
        }, 240);
      });
    }
  }

  /* =====================================================================
     Sötét / világos mód – az oldal mindig sötét módban indul
     ===================================================================== */
  (function initTheme() {
    var root = document.documentElement;
    var btn = document.getElementById('themeToggle');
    if (!btn) return;

    var apply = function (theme) {
      var light = theme === 'light';
      root.setAttribute('data-theme', light ? 'light' : 'dark');
      btn.setAttribute('aria-pressed', light ? 'true' : 'false');
      btn.setAttribute('aria-label', light ? 'Sötét mód bekapcsolása' : 'Világos mód bekapcsolása');
    };

    apply('dark');
    btn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      withCornerWipe(function () { apply(next); });
    });
  })();

  /* =====================================================================
     Fotó / Videó kapcsoló a fejlécben
     ===================================================================== */
  (function initMediaSwitch() {
    var sw = document.getElementById('mediaSwitch');
    if (!sw) return;
    var photoPanel = document.getElementById('photoPanel');
    var videoPanel = document.getElementById('videoPanel');
    var intro = document.getElementById('workIntro');
    var section = document.getElementById('munkaim');
    var packageIntro = document.getElementById('packageIntro');
    var photoGrid = document.getElementById('packagePhotoGrid');
    var videoGrid = document.getElementById('packageVideoGrid');
    var texts = {
      photo: contentTexts['work.introPhoto'] || 'Esküvői pillanatok valódi pároktól — pózolás nélkül, őszinte kapcsolódással és figyelemmel megörökítve. Kattints egy képre a nagyobb nézethez.',
      video: contentTexts['work.introVideo'] || 'Esküvői filmek valódi pároktól — a nagy nap hangulata és mozdulatai, hogy újra és újra átélhessétek.'
    };
    var packageIntros = {
      photo: contentTexts['packages.introPhoto'] || '',
      video: contentTexts['packages.introVideo'] || ''
    };
    var btns = Array.prototype.slice.call(sw.querySelectorAll('.media-switch-btn'));
    var thumb = sw.querySelector('.media-switch-thumb');

    /* Az ovális gomb mindig az aktív opció méretére és helyére csúszik */
    /* A Munkáim szekcióhoz görgetés, ha az éppen nincs a képernyőn */
    var scrollToWork = function () {
      if (!section) return;
      var rect = section.getBoundingClientRect();
      if (rect.top < -40 || rect.top > window.innerHeight * 0.55) {
        var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top: rect.top + window.scrollY - 64, behavior: reduce ? 'auto' : 'smooth' });
      }
    };

    var placeThumb = function (noTransition) {
      var active = sw.querySelector('.media-switch-btn.is-active');
      if (!thumb || !active) return;
      if (noTransition) thumb.style.transition = 'none';
      thumb.style.width = active.offsetWidth + 'px';
      thumb.style.transform = 'translateX(' + (active.offsetLeft - 3) + 'px)';
      if (noTransition) {
        /* Kényszerített stílusszámítás: az ugrás azonnal érvényes, majd jöhet a csúszás */
        void thumb.offsetWidth;
        thumb.style.transition = '';
      }
    };

    var setMedia = function (media, scrollThere) {
      var isVideo = media === 'video';
      sw.classList.toggle('is-video', isVideo);
      document.documentElement.setAttribute('data-media', isVideo ? 'video' : 'photo');
      btns.forEach(function (b) {
        var active = b.getAttribute('data-media') === media;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      if (photoPanel) photoPanel.hidden = isVideo;
      if (videoPanel) videoPanel.hidden = !isVideo;
      if (photoGrid) photoGrid.hidden = isVideo;
      if (videoGrid) videoGrid.hidden = !isVideo;
      if (packageIntro) packageIntro.textContent = packageIntros[media] || packageIntros.photo || '';
      if (intro) intro.textContent = texts[media] || texts.photo;
      placeThumb(false);
      if (scrollThere) scrollToWork();
    };

    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        var media = b.getAttribute('data-media');
        if (b.classList.contains('is-active')) {
          scrollToWork();
          return;
        }
        var done = withCornerWipe(function () { setMedia(media, false); });
        if (done && done.then) {
          done.then(scrollToWork, scrollToWork);
        } else {
          scrollToWork();
        }
      });
    });

    setMedia('photo', false);
    placeThumb(true);
    window.addEventListener('resize', function () { placeThumb(true); });
  })();

  /* =====================================================================
     Galéria + lightbox
     Minden kép a saját képarányában látszik, vágás nélkül.
     Álló képnél eggyel kevesebb kép kerül a sorba.
     ===================================================================== */
  var grid = document.getElementById('gallery-grid');
  var emptyMsg = document.getElementById('gallery-empty');
  var items = [];

  if (grid) {
    var gallery = Array.isArray(CONTENT.gallery) ? CONTENT.gallery : [];
    var guessAspect = function (src) {
      return /(?:^|\/)munkaim-(?:04|23)\./i.test(String(src)) ? (1066 / 1600) : 1.5;
    };
    var aspects = gallery.map(guessAspect);

    grid.innerHTML = gallery.map(function (src, i) {
      var safeSrc = escapeHtml(src);
      var small = null;
      if (/^images\/munkaim-\d+\.jpg$/i.test(src)) {
        small = 'images/small/' + src.slice('images/'.length);
      }
      var srcset = small
        ? ' srcset="' + escapeHtml(small) + ' 900w, ' + safeSrc + ' 1600w" sizes="(max-width: 719px) 48vw, 33vw"'
        : '';
      return '<div class="gallery-cell" data-index="' + i + '"><button type="button" class="gallery-item" data-index="' + i + '" aria-label="Kép megnyitása">' +
        '<picture><img src="' + safeSrc + '"' + srcset + ' data-full="' + safeSrc + '" alt="Esküvői pillanat – Hegedűs Barni fotó" width="1600" height="1067" loading="lazy" decoding="async"></picture>' +
        '</button></div>';
    }).join('');
    items = Array.prototype.slice.call(grid.querySelectorAll('.gallery-item'));

    var aspectOf = function (btn) {
      var idx = parseInt(btn.getAttribute('data-index'), 10);
      return aspects[idx] || 1.5;
    };

    var getVisible = function () {
      return items.filter(function (btn) {
        var cell = btn.closest('.gallery-cell');
        return cell && !cell.hidden;
      });
    };

    var buildRows = function () {
      var wide = window.matchMedia('(min-width: 720px)').matches;
      var maxLandscape = wide ? 3 : 2;
      var visible = getVisible();
      var rows = [];
      var cur = [];

      visible.forEach(function (btn) {
        var ar = aspectOf(btn);
        var portrait = ar < 0.95;

        if (portrait) {
          if (cur.length >= maxLandscape) {
            rows.push(cur);
            cur = [];
          }
          cur.push(btn);
          if (cur.length > 1) {
            rows.push(cur);
            cur = [];
          }
          return;
        }

        cur.push(btn);
        var hasPortrait = false;
        for (var k = 0; k < cur.length; k++) {
          if (aspectOf(cur[k]) < 0.95) hasPortrait = true;
        }
        if (hasPortrait ? cur.length >= 2 : cur.length >= maxLandscape) {
          rows.push(cur);
          cur = [];
        }
      });

      if (cur.length) {
        var prev = rows[rows.length - 1];
        if (cur.length === 1 && prev && prev.length < maxLandscape) {
          rows[rows.length - 1] = prev.concat(cur);
        } else {
          rows.push(cur);
        }
      }

      return rows;
    };

    var renderRows = function () {
      var rows = buildRows();
      var rowCells = rows.map(function (row) {
        return row.map(function (btn) {
          return { cell: btn.closest('.gallery-cell'), ar: aspectOf(btn) };
        });
      });

      grid.innerHTML = '';
      rowCells.forEach(function (row) {
        var rowEl = document.createElement('div');
        rowEl.className = 'gallery-row';
        var sum = 0;
        row.forEach(function (entry) {
          if (!entry.cell) return;
          sum += entry.ar;
          entry.cell.style.setProperty('--ar', String(entry.ar));
          rowEl.appendChild(entry.cell);
        });
        rowEl.style.aspectRatio = String(sum || 1.5);
        grid.appendChild(rowEl);
      });
    };

    renderRows();

    var updateEmpty = function () {
      if (emptyMsg) emptyMsg.hidden = getVisible().length !== 0;
    };

    /* Ha egy kép nem töltődik be, rejtsük el a helyét */
    items.forEach(function (btn) {
      var img = btn.querySelector('img');
      var hide = function () {
        var cell = btn.closest('.gallery-cell');
        if (cell) cell.hidden = true;
        updateEmpty();
        renderRows();
      };
      var onError = function () {
        /* Ha a kicsi kép nem töltődik be, essünk vissza a nagyra */
        if (img.hasAttribute('srcset')) {
          img.removeAttribute('srcset');
          img.removeAttribute('sizes');
          var full = img.getAttribute('data-full');
          if (full) {
            img.src = full;
            return;
          }
        }
        hide();
      };
      if (img.complete && img.naturalWidth === 0) {
        onError();
      } else {
        img.addEventListener('error', onError);
      }
    });

    /* Valódi képarány beolvasása betöltés után (álló képek felismerése) */
    var syncAspect = function (btn) {
      var img = btn.querySelector('img');
      if (!img || !img.naturalWidth || !img.naturalHeight) return;
      var idx = parseInt(btn.getAttribute('data-index'), 10);
      var ar = img.naturalWidth / img.naturalHeight;
      if (Math.abs(ar - aspects[idx]) > 0.04) {
        aspects[idx] = ar;
        renderRows();
      }
    };
    items.forEach(function (btn) {
      var img = btn.querySelector('img');
      img.addEventListener('load', function () { syncAspect(btn); });
      if (img.complete && img.naturalWidth) syncAspect(btn);
    });

    var lastWide = window.matchMedia('(min-width: 720px)').matches;
    window.addEventListener('resize', function () {
      var wide = window.matchMedia('(min-width: 720px)').matches;
      if (wide !== lastWide) {
        lastWide = wide;
        renderRows();
      }
    });

    updateEmpty();

    var lightbox = document.getElementById('lightbox');
    var imgEl = document.getElementById('lightbox-img');
    var closeBtn = document.getElementById('lightbox-close');
    var prevBtn = document.getElementById('lightbox-prev');
    var nextBtn = document.getElementById('lightbox-next');

    if (lightbox && imgEl && closeBtn && prevBtn && nextBtn) {
      var current = 0;
      var lastFocus = null;

      var show = function (index) {
        var list = getVisible();
        if (!list.length) return;
        current = (index + list.length) % list.length;
        var btn = list[current];
        var img = btn.querySelector('img');
        imgEl.src = img.getAttribute('data-full') || img.src;
        imgEl.alt = img.alt || '';
        lightbox.hidden = false;
        document.body.classList.add('lightbox-open');
        closeBtn.focus();
      };

      var close = function () {
        lightbox.hidden = true;
        document.body.classList.remove('lightbox-open');
        imgEl.removeAttribute('src');
        if (lastFocus && typeof lastFocus.focus === 'function') {
          lastFocus.focus();
        }
      };

      grid.addEventListener('click', function (event) {
        var btn = event.target.closest('.gallery-item');
        if (!btn || !grid.contains(btn)) return;
        var index = getVisible().indexOf(btn);
        if (index === -1) return;
        lastFocus = btn;
        show(index);
      });

      closeBtn.addEventListener('click', close);
      prevBtn.addEventListener('click', function () { show(current - 1); });
      nextBtn.addEventListener('click', function () { show(current + 1); });

      lightbox.addEventListener('click', function (event) {
        if (event.target.hasAttribute('data-close')) close();
      });

      document.addEventListener('keydown', function (event) {
        if (lightbox.hidden) return;
        if (event.key === 'Escape') {
          close();
        } else if (event.key === 'ArrowLeft') {
          show(current - 1);
        } else if (event.key === 'ArrowRight') {
          show(current + 1);
        } else if (event.key === 'Tab') {
          keepFocusIn(lightbox.querySelector('.lightbox-dialog'), event);
        }
      });
    }
  }

  /* =====================================================================
     Filmek és foglalás
     ===================================================================== */
  var filmGrid = document.getElementById('film-grid');
  if (filmGrid && Array.isArray(CONTENT.films)) {
    /* Előnézeti kép + lejátszás gomb. Kattintásra a YouTube-on nyílik meg, új lapon. */
    filmGrid.innerHTML = CONTENT.films.map(function (film) {
      var id = String(film.id || '').replace(/[^A-Za-z0-9_-]/g, '');
      var title = escapeHtml(film.title || 'Esküvői film');
      var thumb = 'https://i.ytimg.com/vi/' + id + '/sddefault.jpg';
      var fallback = 'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg';
      return '<div class="film">' +
        '<a class="film-play" href="https://www.youtube.com/watch?v=' + id + '" target="_blank" rel="noopener noreferrer" aria-label="Videó megnyitása a YouTube-on: ' + title + '">' +
        '<img src="' + thumb + '" alt="" width="640" height="480" loading="lazy" decoding="async" onerror="this.onerror=null;this.src=\'' + fallback + '\'">' +
        '<span class="film-play-icon" aria-hidden="true"></span>' +
        '</a></div>';
    }).join('');
  }

  if (CONTENT.bookingUrl) {
    /* A beágyazott űrlapot a süti engedély után tölti be az initAchievements rész. */
    var bookingLink = document.getElementById('booking-link');
    if (bookingLink) bookingLink.href = CONTENT.bookingUrl;
  }

  /* =====================================================================
     Pár vélemények – buborékok, lapozás, részletes nézet
     ===================================================================== */
  (function initReviews() {
    var bubblesGrid = document.getElementById('bubblesGrid');
    if (!bubblesGrid) return;

    var reviews = Array.isArray(CONTENT.reviews) ? CONTENT.reviews : [];
    var itemsPerPage = 3;
    var state = { currentPage: 1, turnDirection: 'next' };

    var el = {
      pageTurnBar: document.getElementById('pageTurnBar'),
      sidePrevBtn: document.getElementById('sidePrevBtn'),
      sideNextBtn: document.getElementById('sideNextBtn'),
      mobileArrowRow: document.getElementById('mobileArrowRow'),
      mobilePrevBtn: document.getElementById('mobilePrevBtn'),
      mobileNextBtn: document.getElementById('mobileNextBtn'),
      mobilePageLabel: document.getElementById('mobilePageLabel'),
      detailModal: document.getElementById('detailModal'),
      closeModalBtn: document.getElementById('closeModalBtn'),
      modalCoupleName: document.getElementById('modalCoupleName'),
      modalMeta: document.getElementById('modalMeta'),
      modalQuote: document.getElementById('modalQuote'),
      modalText: document.getElementById('modalText')
    };

    function getInitials(name) {
      var parts = String(name || '').replace(/[&+]/g, ' ').trim().split(/\s+/).filter(Boolean);
      if (parts.length === 0) return 'HB';
      if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }

    function getCatClass(cat) {
      var c = String(cat || '').toLowerCase();
      if (c.indexOf('esküvő') !== -1) return 'eskuvo';
      if (c.indexOf('jegyes') !== -1) return 'jegyes';
      return '';
    }

    var lastModalFocus = null;

    function openDetailModal(rev, trigger) {
      if (!el.detailModal) return;
      lastModalFocus = trigger || document.activeElement;
      el.modalCoupleName.textContent = rev.coupleName || '';
      el.modalMeta.textContent = rev.weddingMeta || '';
      el.modalQuote.textContent = rev.pullQuote || '';
      el.modalText.textContent = rev.fullText || '';
      el.detailModal.classList.remove('hidden');
      document.body.classList.add('lightbox-open');
      if (el.closeModalBtn) el.closeModalBtn.focus();
    }

    function closeDetailModal() {
      if (!el.detailModal) return;
      el.detailModal.classList.add('hidden');
      document.body.classList.remove('lightbox-open');
      if (lastModalFocus && typeof lastModalFocus.focus === 'function') {
        lastModalFocus.focus();
      }
      lastModalFocus = null;
    }

    if (el.detailModal) {
      el.closeModalBtn.addEventListener('click', closeDetailModal);
      el.detailModal.addEventListener('click', function (e) {
        if (e.target === el.detailModal) closeDetailModal();
      });
      document.addEventListener('keydown', function (e) {
        if (el.detailModal.classList.contains('hidden')) return;
        if (e.key === 'Escape') {
          closeDetailModal();
        } else if (e.key === 'Tab') {
          keepFocusIn(el.detailModal.querySelector('.modal-card'), e);
        }
      });
    }

    var AUTO_MS = 4200;
    var direction = 1;
    var autoTimer = null;
    var track = null;
    var reducedMotion = false;
    try { reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (_) {}

    function totalPages() {
      return Math.max(1, Math.ceil(reviews.length / itemsPerPage));
    }

    function goToPage(page, animate) {
      var pages = totalPages();
      if (pages <= 1) return;
      state.currentPage = page;
      if (track) {
        if (!animate) track.style.transition = 'none';
        track.style.transform = 'translateX(' + (-(page - 1) * 100) + '%)';
        if (!animate) {
          void track.offsetWidth;
          track.style.transition = '';
        }
      }
      if (animate) triggerPageTurnBar();
    }

    function stepPage(delta, fromAuto) {
      var pages = totalPages();
      if (pages <= 1) return;
      if (delta > 0) direction = 1;
      else if (delta < 0) direction = -1;
      var next = state.currentPage + delta;
      if (fromAuto) {
        if (next > pages) { direction = -1; next = pages - 1; }
        else if (next < 1) { direction = 1; next = 2; }
      } else {
        if (next > pages) next = 1;
        if (next < 1) next = pages;
      }
      if (next === state.currentPage) return;
      state.turnDirection = next > state.currentPage ? 'next' : 'prev';
      goToPage(next, true);
    }

    function stopAuto() {
      if (autoTimer) {
        clearInterval(autoTimer);
        autoTimer = null;
      }
    }

    function startAuto() {
      stopAuto();
      if (reducedMotion || totalPages() <= 1) return;
      autoTimer = setInterval(function () {
        if (document.hidden) return;
        if (el.detailModal && !el.detailModal.classList.contains('hidden')) return;
        if (bubblesGrid.matches(':hover') || bubblesGrid.contains(document.activeElement)) return;
        stepPage(direction, true);
      }, AUTO_MS);
    }

    function triggerPageTurnBar() {
      if (!el.pageTurnBar) return;
      el.pageTurnBar.classList.remove('animating');
      void el.pageTurnBar.offsetWidth;
      el.pageTurnBar.classList.add('animating');
    }

    function syncArrows(total, pages) {
      var hasMultiple = pages > 1;
      [el.sidePrevBtn, el.mobilePrevBtn, el.sideNextBtn, el.mobileNextBtn].forEach(function (btn) {
        if (btn) btn.disabled = !hasMultiple;
      });
      if (el.mobilePageLabel) el.mobilePageLabel.textContent = hasMultiple ? total + ' visszajelzés' : '';
      if (el.mobileArrowRow) el.mobileArrowRow.classList.toggle('hidden', !hasMultiple);
    }

    function buildItem(rev, idx) {
      var item = document.createElement('div');
      item.className = 'bubble-item' + (rev.featured ? ' featured' : '');
      item.style.setProperty('--i', String(idx));

      var rating = Math.min(5, Math.max(1, Number(rev.rating) || 5));
      var stars = new Array(rating + 1).join('&#9733;');
      var initials = getInitials(rev.coupleName);
      var photo = typeof rev.photoUrl === 'string' ? rev.photoUrl.trim() : '';

      item.innerHTML =
        '<div class="speech-bubble">' +
          '<div class="bubble-top">' +
            '<span class="stars" aria-label="' + rating + ' csillag">' + stars + '</span>' +
            '<span class="cat-tag ' + getCatClass(rev.category) + '">' + escapeHtml(rev.category || 'Esküvő') + '</span>' +
          '</div>' +
          (rev.pullQuote ? '<blockquote class="bubble-quote">' + escapeHtml(rev.pullQuote) + '</blockquote>' : '') +
          '<p class="bubble-text">' + escapeHtml(rev.fullText) + '</p>' +
          '<button type="button" class="expand-btn">Teljes vélemény &#8599;</button>' +
        '</div>' +
        '<div class="couple-row">' +
          '<div class="couple-photo" aria-hidden="true">' +
            (photo
              ? '<img src="' + escapeHtml(photo) + '" alt="' + escapeHtml(rev.coupleName) + '" data-initials="' + escapeHtml(initials) + '" />'
              : escapeHtml(initials)) +
          '</div>' +
          '<div class="couple-details">' +
            '<div class="couple-name">' + escapeHtml(rev.coupleName) + '</div>' +
            '<div class="couple-sub">' + escapeHtml(rev.weddingMeta) + '</div>' +
          '</div>' +
        '</div>';

      var photoImg = item.querySelector('.couple-photo img');
      if (photoImg) {
        photoImg.addEventListener('error', function () {
          photoImg.parentElement.textContent = photoImg.getAttribute('data-initials') || '';
        });
      }

      item.querySelector('.expand-btn').addEventListener('click', function () {
        openDetailModal(rev, this);
      });
      return item;
    }

    function renderBubbles() {
      var pages = totalPages();
      if (state.currentPage > pages) state.currentPage = pages;

      bubblesGrid.innerHTML = '';
      track = null;

      if (reviews.length === 0) {
        bubblesGrid.innerHTML = '<div class="empty-state">Még nincs megjeleníthető vélemény.</div>';
        syncArrows(0, 1);
        return;
      }

      track = document.createElement('div');
      track.className = 'bubbles-track';
      for (var p = 0; p < pages; p++) {
        var pageEl = document.createElement('div');
        pageEl.className = 'bubbles-page';
        reviews.slice(p * itemsPerPage, p * itemsPerPage + itemsPerPage).forEach(function (rev, idx) {
          pageEl.appendChild(buildItem(rev, idx));
        });
        track.appendChild(pageEl);
      }
      bubblesGrid.appendChild(track);
      syncArrows(reviews.length, pages);
      goToPage(state.currentPage, false);
      startAuto();
    }

    if (el.sidePrevBtn) el.sidePrevBtn.addEventListener('click', function () { stepPage(-1, false); startAuto(); });
    if (el.sideNextBtn) el.sideNextBtn.addEventListener('click', function () { stepPage(1, false); startAuto(); });
    if (el.mobilePrevBtn) el.mobilePrevBtn.addEventListener('click', function () { stepPage(-1, false); startAuto(); });
    if (el.mobileNextBtn) el.mobileNextBtn.addEventListener('click', function () { stepPage(1, false); startAuto(); });

    var stage = bubblesGrid.parentElement;
    if (stage) {
      stage.addEventListener('pointerenter', stopAuto);
      stage.addEventListener('pointerleave', startAuto);
      stage.addEventListener('focusin', stopAuto);
      stage.addEventListener('focusout', startAuto);
    }
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stopAuto();
      else startAuto();
    });

    renderBubbles();
  })();

  /* =====================================================================
     Vissza a tetejére gomb és aktív menüpont görgetéskor
     ===================================================================== */
  (function initToTop() {
    var btn = document.getElementById('toTop');
    if (!btn) return;
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var sync = function () {
      btn.classList.toggle('is-visible', window.scrollY > 500);
    };
    window.addEventListener('scroll', sync, { passive: true });
    sync();
    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    });
  })();

  (function initScrollSpy() {
    var nav = document.getElementById('mainNav');
    if (!nav || !('IntersectionObserver' in window)) return;
    var links = Array.prototype.slice.call(nav.querySelectorAll('a[href^="#"]'));
    var targets = [];
    links.forEach(function (link) {
      var sec = document.getElementById(link.getAttribute('href').slice(1));
      if (sec) targets.push(sec);
    });
    if (!targets.length) return;
    links.forEach(function (link) {
      link.setAttribute('aria-current', 'false');
    });
    var visible = {};
    var mark = function () {
      var active = null;
      targets.forEach(function (sec) {
        if (visible[sec.id]) active = sec.id;
      });
      links.forEach(function (link) {
        var on = active !== null && link.getAttribute('href') === '#' + active;
        link.classList.toggle('is-current', on);
        if (on) link.setAttribute('aria-current', 'location'); else link.removeAttribute('aria-current');
      });
    };
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        visible[entry.target.id] = entry.isIntersecting;
      });
      mark();
    }, { rootMargin: '-45% 0px -45% 0px', threshold: 0 });
    targets.forEach(function (sec) { io.observe(sec); });
  })();

  /* =====================================================================
     Teljesítmények: első alkalommal felugró üzenetek
     Mindegyik csak egyszer jelenik meg; a feloldottakat a böngésző
     localStorage tárolója őrzi.
     ===================================================================== */
  (function initAchievements() {
    var stack = document.getElementById('achievementStack');
    if (!stack) return;
    var list = (CONTENT && CONTENT.achievements) || {};
    var STORAGE_KEY = 'hegedus-achievements-v1';
    var PROGRESS_KEY = 'hegedus-achievement-progress-v1';
    var BOOKED_KEY = 'hegedus-consultation-booked-v1';
    var CONSENT_KEY = 'hegedus-cookie-consent-v1';
    var unlocked = {};
    var progress = {};
    var booked = false;
    var consent = '';
    var queue = [];
    var showing = false;
    var save = function (key, value) {
      try { localStorage.setItem(key, JSON.stringify(value)); } catch (_) {}
    };
    try { unlocked = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') || {}; } catch (_) { unlocked = {}; }
    try { progress = JSON.parse(localStorage.getItem(PROGRESS_KEY) || '{}') || {}; } catch (_) { progress = {}; }
    if (!progress.photos) progress.photos = {};
    if (!progress.films) progress.films = {};
    if (!progress.faqs) progress.faqs = {};
    if (!progress.reviews) progress.reviews = {};
    try { booked = localStorage.getItem(BOOKED_KEY) === '1'; } catch (_) { booked = false; }
    try { consent = localStorage.getItem(CONSENT_KEY) || ''; } catch (_) { consent = ''; }

    var STAR_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 2.6l2.8 5.8 6.4.9-4.6 4.5 1.1 6.3L12 17.1l-5.7 3 1.1-6.3L2.8 9.3l6.4-.9L12 2.6z"/></svg>';

    function visibleIds() {
      return Object.keys(list).filter(function (id) {
        return booked || !list[id].hidden;
      });
    }

    function updateCounts() {
      var ids = visibleIds();
      var done = ids.filter(function (id) { return !!unlocked[id]; }).length;
      var el = document.getElementById('missionsCount');
      if (el) el.textContent = done + ' / ' + ids.length;
      var prog = document.getElementById('missionsProgress');
      if (prog) prog.textContent = done + ' / ' + ids.length + ' feloldva' + (booked ? '' : ' • rejtett küldetések még zárva');
    }

    function renderMissions() {
      var host = document.getElementById('missionsList');
      if (!host) return;
      host.innerHTML = visibleIds().map(function (id) {
        var item = list[id] || {};
        var got = !!unlocked[id];
        return '<li class="mission' + (got ? ' is-done' : '') + (item.hidden ? ' is-secret' : '') + '">' +
          '<span class="mission-star" aria-hidden="true">' + STAR_ICON + '</span>' +
          '<div class="mission-copy">' +
          '<div class="mission-head"><strong class="mission-title">' + escapeHtml(item.title || '') + '</strong>' +
          '<span class="mission-state">' + (got ? 'Feloldva' : 'Még nincs meg') + '</span></div>' +
          '<p class="mission-text">' + escapeHtml(got ? (item.text || '') : (item.hint || item.text || '')) + '</p>' +
          '</div></li>';
      }).join('');
      var hint = document.getElementById('missionsSecretHint');
      if (hint) hint.hidden = booked;
      updateCounts();
    }

    var missionsModal = document.getElementById('missionsModal');
    var missionsClose = document.getElementById('closeMissionsBtn');
    var missionsLastFocus = null;

    function openMissions() {
      if (!missionsModal) return;
      missionsLastFocus = document.activeElement;
      renderMissions();
      missionsModal.classList.remove('hidden');
      document.body.classList.add('lightbox-open');
      if (missionsClose) missionsClose.focus();
    }

    function closeMissions() {
      if (!missionsModal) return;
      missionsModal.classList.add('hidden');
      document.body.classList.remove('lightbox-open');
      if (missionsLastFocus && missionsLastFocus !== document.body && typeof missionsLastFocus.focus === 'function') {
        missionsLastFocus.focus();
      }
      missionsLastFocus = null;
    }

    if (missionsModal) {
      if (missionsClose) missionsClose.addEventListener('click', closeMissions);
      missionsModal.addEventListener('click', function (event) {
        if (event.target === missionsModal) closeMissions();
      });
      document.addEventListener('keydown', function (event) {
        if (missionsModal.classList.contains('hidden')) return;
        if (event.key === 'Escape') closeMissions();
        else if (event.key === 'Tab') keepFocusIn(missionsModal.querySelector('.missions-card'), event);
      });
    }
    var missionsToggle = document.getElementById('missionsToggle');
    if (missionsToggle) missionsToggle.addEventListener('click', function () { openMissions(); });

    var showNext = function () {
      if (showing || !queue.length) return;
      var id = queue.shift();
      var item = list[id];
      if (!item) { showNext(); return; }
      showing = true;
      var toast = document.createElement('div');
      toast.className = 'achievement-toast';
      toast.setAttribute('role', 'button');
      toast.setAttribute('tabindex', '0');
      toast.setAttribute('aria-label', (item.hidden ? 'Rejtett teljesítmény feloldva: ' : 'Teljesítmény feloldva: ') + (item.title || '') + '. Kattints a küldetések megnyitásához.');
      toast.innerHTML = '<span class="achievement-icon" aria-hidden="true">' + STAR_ICON + '</span>' +
        '<div class="achievement-copy">' +
        '<span class="achievement-label">' + (item.hidden ? 'Rejtett teljesítmény feloldva' : 'Teljesítmény feloldva') + '</span>' +
        '<strong class="achievement-title">' + escapeHtml(item.title || '') + '</strong>' +
        '<span class="achievement-detail"><span class="achievement-text">' + escapeHtml(item.text || '') + '</span></span>' +
        '</div>';
      stack.appendChild(toast);
      var finished = false;
      var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      var openTimer = null;
      var timer = null;
      var remove = function () {
        if (finished) return;
        finished = true;
        clearTimeout(openTimer);
        clearTimeout(timer);
        toast.classList.remove('is-in', 'is-open');
        toast.classList.add('is-out');
        var done = function () {
          if (toast.parentNode) toast.parentNode.removeChild(toast);
          showing = false;
          showNext();
        };
        if (reduce) done(); else setTimeout(done, 300);
      };
      var openDetail = function () {
        if (finished) return;
        toast.classList.add('is-open');
        timer = setTimeout(remove, 4600);
      };
      var activate = function () {
        if (typeof toast.blur === 'function') toast.blur();
        openMissions();
        remove();
      };
      toast.addEventListener('click', activate);
      toast.addEventListener('keydown', function (event) {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          activate();
        }
      });
      /* Xbox-os felugrás: alulról beúszik, majd kinyílik a leírás. */
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          toast.classList.add('is-in');
          if (reduce) openDetail();
          else openTimer = setTimeout(openDetail, 460);
        });
      });
    };

    var unlock = function (id) {
      if (!id || unlocked[id] || !list[id]) return;
      unlocked[id] = Date.now();
      save(STORAGE_KEY, unlocked);
      updateCounts();
      queue.push(id);
      showNext();
    };

    /* Téma váltása */
    var themeBtn = document.getElementById('themeToggle');
    if (themeBtn) themeBtn.addEventListener('click', function () { unlock('theme'); });

    /* Fotó/Videó: a Videó nézet első megnyitása */
    var sw = document.getElementById('mediaSwitch');
    if (sw) {
      sw.addEventListener('click', function (event) {
        var btn = event.target && event.target.closest ? event.target.closest('.media-switch-btn') : null;
        if (btn && btn.getAttribute('data-media') === 'video') unlock('media');
      });
    }

    /* Menü megnyitása (kattintásra vagy az egér ráhúzására) */
    var helperPanel = document.getElementById('helperPanel');
    if (helperPanel && 'MutationObserver' in window) {
      new MutationObserver(function () {
        if (!helperPanel.hidden) unlock('menu');
      }).observe(helperPanel, { attributes: true, attributeFilter: ['hidden'] });
    }

    /* GYIK kérdés kinyitása. Csak a látogató kattintása számít: az első,
       alapból nyitott kérdés betöltéskor nem old fel teljesítményt. */
    var faqGrid = document.getElementById('faqGrid');
    var faqUserAction = false;
    if (faqGrid) {
      faqGrid.addEventListener('click', function () { faqUserAction = true; }, true);
      faqGrid.addEventListener('toggle', function (event) {
        var card = event.target;
        if (!card || !card.classList || !card.classList.contains('faq-card')) return;
        if (card.open && faqUserAction) {
          unlock('faq');
          var faqCards = faqGrid.querySelectorAll('.faq-card');
          var faqIdx = String(Array.prototype.indexOf.call(faqCards, card));
          if (!progress.faqs[faqIdx]) {
            progress.faqs[faqIdx] = 1;
            save(PROGRESS_KEY, progress);
            if (Object.keys(progress.faqs).length >= faqCards.length) unlock('faqAll');
          }
        }
        faqUserAction = false;
      }, true);
    }

    /* Kattintások: galéria, filmek, vélemények, foglalás, vissza a tetejére */
    document.addEventListener('click', function (event) {
      var target = event.target;
      if (!target || !target.closest) return;
      if (target.closest('.gallery-item')) unlock('lightbox');
      if (target.closest('#lightbox-prev, #lightbox-next')) unlock('lightboxNav');
      if (target.closest('#sidePrevBtn, #sideNextBtn, #mobilePrevBtn, #mobileNextBtn')) unlock('reviews');
      if (target.closest('a[href="#foglalas"]')) unlock('booking');
      if (target.closest('#toTop')) unlock('toTop');

      var filmLink = target.closest('.film-play');
      if (filmLink) {
        unlock('film');
        var filmEl = filmLink.closest('.film');
        var filmHost = filmEl && filmEl.parentElement;
        if (filmEl && filmHost) {
          var filmIdx = String(Array.prototype.indexOf.call(filmHost.children, filmEl));
          if (!progress.films[filmIdx]) {
            progress.films[filmIdx] = 1;
            save(PROGRESS_KEY, progress);
            var totalFilms = Array.isArray(CONTENT.films) ? CONTENT.films.length : 0;
            if (totalFilms && Object.keys(progress.films).length >= totalFilms) unlock('filmsAll');
          }
        }
      }

      var expandBtn = target.closest('.expand-btn');
      if (expandBtn) {
        unlock('reviewDetail');
        var bubbleEl = expandBtn.closest('.bubble-item');
        var nameEl = bubbleEl ? bubbleEl.querySelector('.couple-name') : null;
        var reviewName = nameEl ? nameEl.textContent.trim() : '';
        if (reviewName && !progress.reviews[reviewName]) {
          progress.reviews[reviewName] = 1;
          save(PROGRESS_KEY, progress);
          var totalReviews = Array.isArray(CONTENT.reviews) ? CONTENT.reviews.length : 0;
          if (totalReviews && Object.keys(progress.reviews).length >= totalReviews) unlock('reviewsAll');
        }
      }

      if (target.closest('.logo')) {
        progress.logo = (Number(progress.logo) || 0) + 1;
        save(PROGRESS_KEY, progress);
        if (progress.logo >= 3) unlock('logo3');
      }
    });

    /* Nagyított kép lapozása billentyűvel */
    document.addEventListener('keydown', function (event) {
      var lightbox = document.getElementById('lightbox');
      if (!lightbox || lightbox.hidden) return;
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') unlock('lightboxNav');
    });

    /* Öt különböző fotó nagyban: Gyűjtő */
    var lightboxImg = document.getElementById('lightbox-img');
    if (lightboxImg && 'MutationObserver' in window) {
      new MutationObserver(function () {
        var src = lightboxImg.getAttribute('src') || '';
        var match = src.match(/munkaim-(\d+)\./i);
        if (!match) return;
        if (!progress.photos[match[1]]) {
          progress.photos[match[1]] = 1;
          save(PROGRESS_KEY, progress);
        }
        if (Object.keys(progress.photos).length >= 5) unlock('collector');
      }).observe(lightboxImg, { attributes: true, attributeFilter: ['src'] });
    }

    /* Az oldal aljáig görgetés */
    var checkBottom = function () {
      if (unlocked.bottom) return;
      var doc = document.documentElement;
      if (window.scrollY + window.innerHeight >= doc.scrollHeight - 140) unlock('bottom');
    };
    window.addEventListener('scroll', checkBottom, { passive: true });

    /* Süti sáv és a foglalási űrlap engedélye */
    var banner = document.getElementById('cookieBanner');
    var bookingFrame = document.getElementById('booking-frame');
    var bookingEmbed = document.querySelector('.booking-embed');
    var consentNote = document.getElementById('bookingConsentNote');

    var loadBooking = function () {
      if (!bookingFrame || !CONTENT.bookingUrl) return;
      if (bookingFrame.getAttribute('src') === CONTENT.bookingUrl) return;
      bookingFrame.src = CONTENT.bookingUrl;
    };
    /* Google Analytics 4: csak a süti hozzájárulás után töltődik be. */
    var ANALYTICS_ID = 'G-MKC8DCZ9D5';
    var analyticsLoaded = false;
    var loadAnalytics = function () {
      if (analyticsLoaded || !ANALYTICS_ID) return;
      analyticsLoaded = true;
      window.dataLayer = window.dataLayer || [];
      window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
      window.gtag('js', new Date());
      window.gtag('config', ANALYTICS_ID);
      var s = document.createElement('script');
      s.async = true;
      s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(ANALYTICS_ID);
      document.head.appendChild(s);
    };
    var applyConsent = function () {
      var accepted = consent === 'accepted';
      if (bookingEmbed) bookingEmbed.hidden = !accepted;
      if (consentNote) consentNote.hidden = accepted;
      if (accepted) {
        loadBooking();
        loadAnalytics();
      }
    };
    var setConsent = function (value) {
      consent = value;
      try { localStorage.setItem(CONSENT_KEY, consent); } catch (_) {}
      if (banner) banner.hidden = true;
      applyConsent();
    };
    if (banner) banner.hidden = consent === 'accepted' || consent === 'declined';
    var cookieAccept = document.getElementById('cookieAccept');
    var cookieDecline = document.getElementById('cookieDecline');
    if (cookieAccept) cookieAccept.addEventListener('click', function () { setConsent('accepted'); unlock('cookieAccept'); });
    if (cookieDecline) cookieDecline.addEventListener('click', function () { setConsent('declined'); unlock('cookieDecline'); });
    var consentAllow = document.getElementById('bookingConsentAllow');
    if (consentAllow) consentAllow.addEventListener('click', function () { setConsent('accepted'); unlock('cookieAccept'); });
    applyConsent();

    /* Konzultáció foglalása: a külső űrlap linkjére kattintás, vagy kattintás az űrlapba.
       Ekkor válnak láthatóvá a rejtett küldetések. */
    var markBooked = function () {
      if (booked) return;
      booked = true;
      try { localStorage.setItem(BOOKED_KEY, '1'); } catch (_) {}
      updateCounts();
      unlock('insider');
      if (missionsModal && !missionsModal.classList.contains('hidden')) renderMissions();
    };
    var bookingLink = document.getElementById('booking-link');
    if (bookingLink) bookingLink.addEventListener('click', markBooked);
    window.addEventListener('blur', function () {
      if (bookingFrame && document.activeElement === bookingFrame) markBooked();
    });

    updateCounts();
  })();

})();
