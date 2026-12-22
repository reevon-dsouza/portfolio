// Applies the visitor's saved light/dark choice before first paint, so the page doesn't flash.
try {
  const saved = localStorage.getItem('theme');
  if (saved === 'light' || saved === 'dark') document.documentElement.dataset.theme = saved;
} catch {
  // Storage is blocked: follow the system setting.
}
