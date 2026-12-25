(() => {
  const root = document.documentElement;
  const color = document.querySelector('meta[name="theme-color"]');
  function syncTheme() {
    try {
      root.classList.toggle('dark', localStorage.getItem('theme') === 'dark');
    } catch { /* Storage is optional in private browsing. */ }
    updateControls();
  }

  function updateControls() {
    const dark = root.classList.contains('dark');
    color?.setAttribute('content', dark ? '#1c1b19' : '#faf8f3');
    document.getElementById('theme')?.setAttribute('aria-pressed', String(dark));
  }

  syncTheme();
  window.addEventListener('pageshow', syncTheme);
  window.addEventListener('storage', syncTheme);
  document.addEventListener('DOMContentLoaded', () => {
    const button = document.getElementById('theme');
    if (!button) return;
    updateControls();
    button.hidden = false;
    button.addEventListener('click', () => {
      const dark = root.classList.toggle('dark');
      updateControls();
      try {
        localStorage.setItem('theme', dark ? 'dark' : 'light');
      } catch { /* Keep the selected theme for this page. */ }
    });
  });
})();
