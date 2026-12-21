(() => {
  'use strict';
  const root = document.documentElement;
  const toggle = document.getElementById('theme-toggle');
  const meta = document.querySelector('meta[name="theme-color"]');
  function sync() {
    const dark = root.dataset.theme === 'dark';
    const label = dark ? 'Ativar tema claro' : 'Ativar tema escuro';
    toggle.setAttribute('aria-label', label);
    toggle.setAttribute('title', label);
    toggle.setAttribute('aria-pressed', String(dark));
    meta.content = dark ? '#000000' : '#f7f7f6';
  }
  toggle.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('daoki-sites-theme', root.dataset.theme); } catch {}
    sync();
  });
  sync();
})();
