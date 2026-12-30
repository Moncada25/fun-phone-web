export type Text = { es: string; en: string };
export const lang = (): 'es' | 'en' => (document.documentElement.dataset.lang === 'en' ? 'en' : 'es');
export const say = (text: Text) => text[lang()];
/** Runs now and again every time the visitor switches language. */
export function onLanguage(render: () => void) {
  render();
  window.addEventListener('lang', () => queueMicrotask(render));
}
/** Runs once, shortly before the element enters the viewport. */
export function whenNear(element: Element | null, start: () => void, margin = '400px') {
  if (!element) return;
  const observer = new IntersectionObserver((entries) => {
    if (!entries.some((entry) => entry.isIntersecting)) return;
    observer.disconnect();
    start();
  }, { rootMargin: margin });
  observer.observe(element);
}
export const el = <K extends keyof HTMLElementTagNameMap>(tag: K, className = '', text = '') => {
  const node = document.createElement(tag);
  node.className = className;
  if (text) node.textContent = text;
  return node;
};
