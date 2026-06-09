/* ============================================================
   Optometrica Visual — main.js
   Pure JS, no dependencies.
   ============================================================ */
(function () {
  'use strict';

  /* ---------- Navbar scroll shadow ---------- */
  const navbar = document.getElementById('navbar');
  if (navbar) {
    const onScroll = () => navbar.classList.toggle('scrolled', window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------- Mobile menu ---------- */
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  if (hamburger && mobileMenu) {
    const toggle = (open) => {
      const isOpen = open !== undefined ? open : !mobileMenu.classList.contains('open');
      mobileMenu.classList.toggle('open', isOpen);
      hamburger.classList.toggle('open', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    };
    hamburger.addEventListener('click', () => toggle());
    mobileMenu.querySelectorAll('a').forEach((a) =>
      a.addEventListener('click', () => toggle(false))
    );
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') toggle(false);
    });
  }

  /* ---------- Hero slider ---------- */
  const hero = document.querySelector('.hero');
  if (hero) {
    const slides = Array.from(hero.querySelectorAll('.hero-slide'));
    const dotsWrap = hero.querySelector('.hero-dots');
    let index = 0;
    let timer = null;
    const DELAY = 5000;

    // build dots
    slides.forEach((_, i) => {
      const b = document.createElement('button');
      b.setAttribute('aria-label', 'Slide ' + (i + 1));
      b.addEventListener('click', () => { go(i); restart(); });
      dotsWrap.appendChild(b);
    });
    const dots = Array.from(dotsWrap.children);

    function go(i) {
      index = (i + slides.length) % slides.length;
      slides.forEach((s, k) => s.classList.toggle('active', k === index));
      dots.forEach((d, k) => d.classList.toggle('active', k === index));
    }
    function next() { go(index + 1); }
    function prev() { go(index - 1); }
    function start() { timer = setInterval(next, DELAY); }
    function stop() { clearInterval(timer); }
    function restart() { stop(); start(); }

    hero.querySelector('.hero-arrow.next').addEventListener('click', () => { next(); restart(); });
    hero.querySelector('.hero-arrow.prev').addEventListener('click', () => { prev(); restart(); });
    hero.addEventListener('mouseenter', stop);
    hero.addEventListener('mouseleave', start);

    go(0);
    start();
  }

  /* ---------- Animated counters ---------- */
  const counters = document.querySelectorAll('.counter-num');
  if (counters.length) {
    const animate = (el) => {
      const target = parseInt(el.dataset.target, 10);
      const suffix = el.dataset.suffix || '';
      const duration = 2000;
      const startTime = performance.now();
      const step = (now) => {
        const p = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.floor(eased * target) + suffix;
        if (p < 1) requestAnimationFrame(step);
        else el.textContent = target + suffix;
      };
      requestAnimationFrame(step);
    };
    const cObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animate(entry.target);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    counters.forEach((c) => cObserver.observe(c));
  }

  /* ---------- Scroll reveal ---------- */
  const reveals = document.querySelectorAll('.reveal');
  if (reveals.length) {
    const rObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    reveals.forEach((r) => rObserver.observe(r));
  }

  /* ---------- Lightbox gallery ---------- */
  const galleryItems = Array.from(document.querySelectorAll('[data-lightbox]'));
  const lightbox = document.getElementById('lightbox');
  if (galleryItems.length && lightbox) {
    const lbImg = lightbox.querySelector('img');
    const sources = galleryItems.map((el) => el.querySelector('img').getAttribute('src'));
    let current = 0;

    const show = (i) => {
      current = (i + sources.length) % sources.length;
      lbImg.setAttribute('src', sources[current]);
    };
    const open = (i) => { show(i); lightbox.classList.add('open'); document.body.style.overflow = 'hidden'; };
    const close = () => { lightbox.classList.remove('open'); document.body.style.overflow = ''; };

    galleryItems.forEach((el, i) => el.addEventListener('click', () => open(i)));
    lightbox.querySelector('.lb-close').addEventListener('click', close);
    lightbox.querySelector('.lb-next').addEventListener('click', (e) => { e.stopPropagation(); show(current + 1); });
    lightbox.querySelector('.lb-prev').addEventListener('click', (e) => { e.stopPropagation(); show(current - 1); });
    lightbox.addEventListener('click', (e) => { if (e.target === lightbox) close(); });
    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') show(current + 1);
      if (e.key === 'ArrowLeft') show(current - 1);
    });
  }

  /* ---------- Footer year (kept static per spec, but safe) ---------- */
})();
