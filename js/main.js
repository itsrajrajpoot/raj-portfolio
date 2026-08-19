/* =========================================================
   Raj Singh — Portfolio
   Vanilla JS. No dependencies.
   Modules: theme · nav · scrollspy · progress · reveal · typing · clipboard
   ========================================================= */
(function () {
  'use strict';

  const $  = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* -------------------------------------------------------
     Toast — shared notification helper
     ------------------------------------------------------- */
  const toast = (() => {
    const el = $('#toast');
    let timer;
    return function show(message) {
      if (!el) return;
      el.textContent = message;
      el.classList.add('is-visible');
      clearTimeout(timer);
      timer = setTimeout(() => el.classList.remove('is-visible'), 2200);
    };
  })();

  /* -------------------------------------------------------
     Theme — persisted, falls back to OS preference
     ------------------------------------------------------- */
  (function initTheme() {
    const root = document.documentElement;
    const toggle = $('#themeToggle');
    const STORAGE_KEY = 'rs-theme';

    let stored = null;
    try { stored = localStorage.getItem(STORAGE_KEY); } catch (_) { /* private mode */ }

    const osPrefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
    root.setAttribute('data-theme', stored || (osPrefersLight ? 'light' : 'dark'));

    if (!toggle) return;
    toggle.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem(STORAGE_KEY, next); } catch (_) { /* ignore */ }
    });
  })();

  /* -------------------------------------------------------
     Mobile navigation
     ------------------------------------------------------- */
  (function initNav() {
    const toggle = $('#navToggle');
    const nav = $('#primaryNav');
    if (!toggle || !nav) return;

    const close = () => {
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open menu');
      document.body.classList.remove('nav-open');
    };

    toggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(isOpen));
      toggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
      document.body.classList.toggle('nav-open', isOpen);
    });

    // Dismiss on link click, Escape, or resize back to desktop
    $$('.nav-link', nav).forEach((link) => link.addEventListener('click', close));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    window.addEventListener('resize', () => { if (window.innerWidth > 820) close(); });
  })();

  /* -------------------------------------------------------
     Header shadow · scroll progress bar
     ------------------------------------------------------- */
  (function initScrollChrome() {
    const header = $('#siteHeader');
    const bar = $('#scrollProgress');
    let ticking = false;

    function update() {
      const y = window.scrollY;
      if (header) header.classList.toggle('is-stuck', y > 8);

      if (bar) {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.width = (max > 0 ? (y / max) * 100 : 0) + '%';
      }
      ticking = false;
    }

    window.addEventListener('scroll', () => {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });

    update();
  })();

  /* -------------------------------------------------------
     Scroll spy — highlights the section currently in view
     ------------------------------------------------------- */
  (function initScrollSpy() {
    const links = $$('.nav-link');
    const sections = links
      .map((link) => document.getElementById(link.getAttribute('href').slice(1)))
      .filter(Boolean);
    if (!sections.length || !('IntersectionObserver' in window)) return;

    const setActive = (id) => {
      links.forEach((link) =>
        link.classList.toggle('is-active', link.getAttribute('href') === '#' + id)
      );
    };

    const observer = new IntersectionObserver(
      (entries) => {
        // Pick the visible section closest to the top of the viewport
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
  })();

  /* -------------------------------------------------------
     Reveal on scroll
     ------------------------------------------------------- */
  (function initReveal() {
    const items = $$('.reveal');
    if (!items.length) return;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target); // reveal once, then stop watching
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 }
    );

    items.forEach((el) => observer.observe(el));
  })();

  /* -------------------------------------------------------
     Typing effect for the hero role line
     ------------------------------------------------------- */
  (function initTyping() {
    const el = $('#typedRole');
    if (!el) return;

    const roles = [
      'Junior .NET Developer @ G-Space LLC',
      'C# / ASP.NET Core Engineer',
      'SQL Server & Database Design',
      'AWS · CI/CD · Clean Code',
    ];

    if (prefersReducedMotion) {
      el.textContent = roles[0];
      return;
    }

    const TYPE_MS = 55, ERASE_MS = 28, HOLD_MS = 1700, GAP_MS = 380;
    let roleIndex = 0, charIndex = 0, erasing = false;

    function tick() {
      const role = roles[roleIndex];
      el.textContent = role.slice(0, charIndex);

      if (!erasing) {
        if (charIndex < role.length) {
          charIndex++;
          return setTimeout(tick, TYPE_MS);
        }
        erasing = true;
        return setTimeout(tick, HOLD_MS);
      }

      if (charIndex > 0) {
        charIndex--;
        return setTimeout(tick, ERASE_MS);
      }
      erasing = false;
      roleIndex = (roleIndex + 1) % roles.length;
      return setTimeout(tick, GAP_MS);
    }

    setTimeout(tick, 600);
  })();

  /* -------------------------------------------------------
     Copy-to-clipboard on contact rows
     ------------------------------------------------------- */
  (function initCopy() {
    $$('.copy-btn').forEach((btn) => {
      btn.addEventListener('click', async (e) => {
        e.preventDefault();   // the row is a link — don't follow it
        e.stopPropagation();

        const value = btn.dataset.copy || '';
        try {
          if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(value);
          } else {
            // Fallback for file:// and older browsers
            const ta = document.createElement('textarea');
            ta.value = value;
            ta.setAttribute('readonly', '');
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            document.body.removeChild(ta);
          }
          toast('Copied: ' + value);
        } catch (_) {
          toast('Press Ctrl+C to copy: ' + value);
        }
      });
    });
  })();

  /* -------------------------------------------------------
     Back to top
     ------------------------------------------------------- */
  (function initToTop() {
    const btn = $('#toTop');
    if (!btn) return;
    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  })();

  /* -------------------------------------------------------
     Current year in the footer, if a [data-year] slot exists
     ------------------------------------------------------- */
  $$('[data-year]').forEach((el) => { el.textContent = String(new Date().getFullYear()); });
})();
