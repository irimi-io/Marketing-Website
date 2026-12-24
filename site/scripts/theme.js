// Loaded in <head> before the stylesheet, so the page never flashes the wrong theme.
// The browser's setting decides until the visitor picks the other one; picking it back clears the choice.
{
  const root = document.documentElement;
  const system = matchMedia('(prefers-color-scheme: dark)');
  const systemTheme = () => (system.matches ? 'dark' : 'light');

  const storage = {
    read() { try { return localStorage.getItem('theme'); } catch { return null; } },
    write(theme) {
      try {
        if (theme === systemTheme()) localStorage.removeItem('theme');
        else localStorage.setItem('theme', theme);
      } catch { /* storage is blocked: the choice lasts until the page closes */ }
    },
  };

  const toggle = () => document.querySelector('.theme-toggle');

  function show(theme) {
    root.dataset.theme = theme;
    const ground = theme === 'dark' ? '#251A5E' : '#EFECFF';
    document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => { meta.content = ground; });
    toggle()?.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  }

  const saved = storage.read();
  show(saved === 'dark' || saved === 'light' ? saved : systemTheme());
  system.addEventListener('change', () => show(storage.read() ?? systemTheme()));

  document.addEventListener('DOMContentLoaded', () => {
    show(root.dataset.theme);
    toggle().addEventListener('click', () => {
      const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
      storage.write(next);
      show(next);
    });
  });
}
