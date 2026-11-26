export function getPath() {
  return window.location.pathname.replace(/\/+$/, '') || '/';
}

export function navigateTo(path) {
  const next = path.replace(/\/+$/, '') || '/';
  if (getPath() === next) return;
  window.history.pushState({}, '', next);
  window.dispatchEvent(new PopStateEvent('popstate'));
}
