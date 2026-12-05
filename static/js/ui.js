/* LiteGapps UI: theme switcher (light / dark / auto), active nav link and
   reveal-on-scroll. BeerCSS handles menus; theme-init.html applies the
   saved theme before first paint. */
(() => {
  'use strict';

  const body = document.body;
  const media = window.matchMedia('(prefers-color-scheme: dark)');
  const icons = { light: 'light_mode', dark: 'dark_mode', auto: 'contrast' };

  const stored = () => { try { return localStorage.getItem('theme') || 'auto'; } catch (e) { return 'auto'; } };
  const store = (t) => { try { localStorage.setItem('theme', t); } catch (e) { /* private mode */ } };

  const apply = (pref) => {
    const dark = pref === 'dark' || (pref === 'auto' && media.matches);
    body.classList.toggle('dark', dark);
    body.classList.toggle('light', !dark);
    body.dataset.themePref = pref;
    const icon = document.getElementById('theme-icon');
    if (icon) icon.textContent = icons[pref] || icons.auto;
    document.querySelectorAll('[data-theme-value]').forEach((el) => {
      el.setAttribute('aria-pressed', String(el.dataset.themeValue === pref));
    });
  };

  apply(stored());
  media.addEventListener('change', () => { if (stored() === 'auto') apply('auto'); });

  document.querySelectorAll('[data-theme-value]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      const pref = el.dataset.themeValue;
      store(pref);
      apply(pref);
      if (document.activeElement) document.activeElement.blur();
    });
  });

  // Highlight the nav link for the current section.
  const path = location.pathname.replace(/index\.html$/, '');
  document.querySelectorAll('.nav-link[data-section]').forEach((a) => {
    const s = a.dataset.section;
    const on = s === '/' ? path === '/' : path.startsWith(s);
    a.classList.toggle('active', on);
    if (on) a.setAttribute('aria-current', 'page');
  });

  // Reveal elements as they enter the viewport.
  const revealables = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add('is-visible'); obs.unobserve(entry.target); }
      });
    }, { threshold: 0.12 });
    revealables.forEach((el) => io.observe(el));
  } else {
    revealables.forEach((el) => el.classList.add('is-visible'));
  }
})();
