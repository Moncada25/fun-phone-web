// The site has one static version per language: English at the root, the others under /es/, /pt/, /fr/ and /de/.
// Texts are written in Spanish and English next to the markup; pt, fr and de come from the dictionaries,
// keyed by the English text. The build fails when one is missing (see astro.config.mjs).
import de from './de.json';
import fr from './fr.json';
import pt from './pt.json';

export const langs = ['en', 'es', 'pt', 'fr', 'de'] as const;
export type Lang = (typeof langs)[number];
export const langNames: Record<Lang, string> = { en: 'English', es: 'Español', pt: 'Português', fr: 'Français', de: 'Deutsch' };
export type Text = { es: string; en: string; pt?: string; fr?: string; de?: string };

const dictionaries: Record<string, Record<string, string>> = { pt, fr, de };
const missing = ((globalThis as { __missingTexts?: Set<string> }).__missingTexts ??= new Set<string>());

export const base = import.meta.env.BASE_URL;

export function langOf(url: URL): Lang {
  const first = url.pathname.replace(base, '').split('/')[0];
  return (langs as readonly string[]).includes(first) ? (first as Lang) : 'en';
}

export const pageUrl = (lang: Lang, path = '') => `${base}${lang === 'en' ? '' : `${lang}/`}${path}`;

/** The same page without its language, such as `features/vault/`. */
export function pathOf(url: URL) {
  const path = url.pathname.replace(base, '').replace(/^\/+/, '');
  const lang = langOf(url);
  return lang === 'en' ? path : path.slice(lang.length + 1);
}

export function tr(text: Text, lang: Lang): string {
  const own = text[lang];
  if (own !== undefined) return own;
  const found = dictionaries[lang]?.[text.en];
  if (found === undefined) missing.add(text.en);
  return found ?? text.en;
}

/** `t('texto', 'text')` for the language of the page being rendered. */
export function useT(url: URL) {
  const lang = langOf(url);
  return Object.assign((es: string, en: string) => tr({ es, en }, lang), { lang, text: (text: Text) => tr(text, lang), url: (path = '') => pageUrl(lang, path) });
}

/** One route per language for a page under src/pages/[...lang]/. */
export const langPaths = () => langs.map((lang) => ({ params: { lang: lang === 'en' ? undefined : lang } }));
