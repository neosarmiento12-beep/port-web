/* =========================================================
   Neo S. Chavez — Portfolio
   assets/js/main.js
   ========================================================= */
(function () {
  'use strict';

  var $  = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------- Theme ---------- */
  var html = document.documentElement;
  var stored = null;
  try { stored = localStorage.getItem('nc-theme'); } catch (e) { /* storage blocked */ }
  if (stored === 'light' || stored === 'dark') {
    html.setAttribute('data-theme', stored);
  } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
    html.setAttribute('data-theme', 'light');
  }

  var themeToggle = $('#themeToggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      var next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      html.setAttribute('data-theme', next);
      try { localStorage.setItem('nc-theme', next); } catch (e) { /* ignore */ }
    });
  }

  /* ---------- Year ---------- */
  var yearEl = $('#year');
  if (yearEl) { yearEl.textContent = new Date().getFullYear(); }

  /* ---------- Mobile nav ---------- */
  var burger = $('#burger');
  var navLinks = $('#navLinks');
  if (burger && navLinks) {
    burger.addEventListener('click', function () {
      var open = navLinks.classList.toggle('open');
      burger.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', String(open));
    });
    $$('a', navLinks).forEach(function (a) {
      a.addEventListener('click', function () {
        navLinks.classList.remove('open');
        burger.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- Scroll: nav state, progress bar, back-to-top ---------- */
  var nav = $('#nav');
  var bar = $('#progressBar');
  var toTop = $('#toTop');
  var ticking = false;

  function onScroll() {
    var y = window.pageYOffset || document.documentElement.scrollTop;
    var h = document.documentElement.scrollHeight - window.innerHeight;

    if (nav) { nav.classList.toggle('scrolled', y > 20); }
    if (bar) { bar.style.width = (h > 0 ? (y / h) * 100 : 0) + '%'; }
    if (toTop) { toTop.classList.toggle('show', y > 500); }

    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { window.requestAnimationFrame(onScroll); ticking = true; }
  }, { passive: true });
  onScroll();

  /* ---------- Reveal on scroll ---------- */
  var revealEls = $$('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- Active nav link on scroll ---------- */
  var sections = $$('section[id]');
  var navAnchors = $$('.nav-links a');
  if ('IntersectionObserver' in window && sections.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) { return; }
        var id = en.target.getAttribute('id');
        navAnchors.forEach(function (a) {
          a.classList.toggle('active', a.getAttribute('href') === '#' + id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ---------- Certificate filters ---------- */
  var chips = $$('.cert-filters .chip');
  var certs = $$('.cert');
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      var f = chip.getAttribute('data-filter');
      chips.forEach(function (c) { c.classList.toggle('active', c === chip); });
      certs.forEach(function (cert) {
        cert.classList.toggle('hide', !(f === 'all' || cert.getAttribute('data-cat') === f));
      });
    });
  });

  /* ---------- Lightbox ---------- */
  var lb      = $('#lightbox');
  var lbImg   = $('#lbImg');
  var lbCap   = $('#lbCap');
  var lbClose = $('#lbClose');
  var lbPrev  = $('#lbPrev');
  var lbNext  = $('#lbNext');
  var current = 0;

  function visibleCerts() {
    return certs.filter(function (c) { return !c.classList.contains('hide'); });
  }

  function show(i) {
    var list = visibleCerts();
    if (!list.length) { return; }
    current = (i + list.length) % list.length;
    var cert = list[current];
    var img = $('img', cert);
    var title = $('h4', cert);
    var meta = $('figcaption p', cert);
    if (!img) { return; }
    lbImg.src = img.getAttribute('src');
    lbImg.alt = img.getAttribute('alt') || '';
    lbCap.textContent = (title ? title.textContent : '') + (meta ? '  —  ' + meta.textContent : '');
  }

  function openLb(i) {
    show(i);
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLb() {
    lb.classList.remove('open');
    document.body.style.overflow = '';
    lbImg.src = '';
  }

  certs.forEach(function (cert) {
    cert.addEventListener('click', function () {
      openLb(visibleCerts().indexOf(cert));
    });
  });

  if (lbClose) { lbClose.addEventListener('click', closeLb); }
  if (lbPrev)  { lbPrev.addEventListener('click', function () { show(current - 1); }); }
  if (lbNext)  { lbNext.addEventListener('click', function () { show(current + 1); }); }
  if (lb) {
    lb.addEventListener('click', function (e) { if (e.target === lb) { closeLb(); } });
  }
  document.addEventListener('keydown', function (e) {
    if (!lb || !lb.classList.contains('open')) { return; }
    if (e.key === 'Escape')     { closeLb(); }
    if (e.key === 'ArrowLeft')  { show(current - 1); }
    if (e.key === 'ArrowRight') { show(current + 1); }
  });

  /* ---------- Contact form -> mailto ---------- */
  var form = $('#contactForm');
  var note = $('#formNote');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = $('#cname');
      var mail = $('#cmail');
      var msg  = $('#cmsg');
      var ok = true;

      [name, mail, msg].forEach(function (input) {
        var valid = input.value.trim() !== '' &&
                    (input.type !== 'email' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim()));
        input.parentNode.classList.toggle('invalid', !valid);
        if (!valid) { ok = false; }
      });

      if (!ok) {
        note.textContent = 'Please fill in every field with a valid email.';
        note.className = 'form-note err';
        return;
      }

      var subject = 'Portfolio enquiry from ' + name.value.trim();
      var body = msg.value.trim() + '\n\n—\n' + name.value.trim() + '\n' + mail.value.trim();
      window.location.href = 'mailto:chavezneo6@gmail.com'
        + '?subject=' + encodeURIComponent(subject)
        + '&body='    + encodeURIComponent(body);

      note.textContent = 'Opening your email app…';
      note.className = 'form-note ok';
    });
  }
})();
