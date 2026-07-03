/* Nexa Live — Theme toggle + navigation */

(function () {
  const KEY = 'nexalive-theme';

  function getStored() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function setStored(v) {
    try { localStorage.setItem(KEY, v); } catch (e) {}
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    setStored(theme);
    const btn = document.querySelector('.theme-toggle');
    if (btn) {
      btn.setAttribute('aria-label', theme === 'night' ? 'تبديل للوضع النهاري' : 'تبديل للوضع الليلي');
    }
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme') || 'day';
    applyTheme(current === 'night' ? 'day' : 'night');
  }

  // Initial
  const stored = getStored();
  if (stored === 'night' || stored === 'day') {
    applyTheme(stored);
  } else {
    // Default to night for premium feel, but respect prefers-color-scheme
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    applyTheme(prefersDark ? 'night' : 'day');
  }

  // Wire up toggle
  document.addEventListener('DOMContentLoaded', () => {
    const btn = document.querySelector('.theme-toggle');
    if (btn) btn.addEventListener('click', toggleTheme);

    // Mobile menu (if present)
    const menuBtn = document.querySelector('.menu-toggle');
    const links = document.querySelector('.top-nav-links');
    if (menuBtn && links) {
      menuBtn.addEventListener('click', () => {
        links.classList.toggle('open');
      });
    }
  });
})();