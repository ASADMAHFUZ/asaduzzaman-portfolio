const KEY = 'theme';

export function getTheme() {
  return document.documentElement.classList.contains('theme-light') ? 'light' : 'dark';
}

export function applyTheme(theme) {
  document.documentElement.classList.toggle('theme-light', theme === 'light');
  document.documentElement.style.colorScheme = theme;
}

// Light is the default; a visitor's own choice is remembered.
export function initTheme() {
  let saved = null;
  try {
    saved = localStorage.getItem(KEY);
  } catch {
    /* storage blocked */
  }
  applyTheme(saved === 'dark' ? 'dark' : 'light');
}

export function setTheme(theme) {
  applyTheme(theme);
  try {
    localStorage.setItem(KEY, theme);
  } catch {
    /* storage blocked */
  }
  window.dispatchEvent(new Event('themechange'));
}
