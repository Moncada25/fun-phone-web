import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distRoot = path.join(repoRoot, 'dist');
const siteUrl = 'https://moncada25.github.io/fun-phone-web/';
// English is at the root and every other language in its own folder.
const languages = { en: '', es: 'es/', pt: 'pt/', fr: 'fr/', de: 'de/' };
const routes = ['', 'features/', 'privacy/', 'faq/'];
const moduleDirs = (await readdir(path.join(distRoot, 'features'), { withFileTypes: true })).filter((entry) => entry.isDirectory());
if (moduleDirs.length < 18) throw new Error(`Expected a page for each app module, found ${moduleDirs.length}.`);
for (const { name } of moduleDirs) routes.push(`features/${name}/`);
const pages = new Map(Object.entries(languages).flatMap(([language, folder]) => (
  routes.map((route) => [`${folder}${route}index.html`, { language, route, url: siteUrl + folder + route }])
)));

function requireMatch(html, pattern, message) {
  const match = html.match(pattern);
  if (!match) throw new Error(message);
  return match[1];
}

for (const [relativePath, { language, route, url: expectedCanonical }] of pages) {
  const html = await readFile(path.join(distRoot, relativePath), 'utf8');
  const canonical = requireMatch(
    html,
    /<link rel="canonical" href="([^"]+)"/,
    `${relativePath} is missing a canonical URL.`,
  );
  if (canonical !== expectedCanonical) {
    throw new Error(`${relativePath} canonical is ${canonical}, expected ${expectedCanonical}.`);
  }

  const htmlLanguage = requireMatch(html, /<html[^>]*\slang="([^"]+)"/, `${relativePath} is missing its language.`);
  if (htmlLanguage !== language) throw new Error(`${relativePath} declares ${htmlLanguage}, expected ${language}.`);
  const alternates = new Map([...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map((match) => [match[1], match[2]]));
  for (const [code, folder] of [...Object.entries(languages), ['x-default', '']]) {
    if (alternates.get(code) !== siteUrl + folder + route) throw new Error(`${relativePath} has a wrong hreflang for ${code}: ${alternates.get(code)}.`);
  }

  const ogUrl = requireMatch(
    html,
    /<meta property="og:url" content="([^"]+)"/,
    `${relativePath} is missing og:url.`,
  );
  if (ogUrl !== canonical) {
    throw new Error(`${relativePath} og:url does not match its canonical URL.`);
  }

  for (const pattern of [
    /<meta property="og:image" content="([^"]+)"/,
    /<meta name="twitter:image" content="([^"]+)"/,
  ]) {
    const imageUrl = requireMatch(html, pattern, `${relativePath} is missing a social image.`);
    if (!imageUrl.startsWith(siteUrl)) {
      throw new Error(`${relativePath} social image must be an absolute production URL.`);
    }
  }
  requireMatch(html, /<title>([^<]+)<\/title>/, `${relativePath} is missing a title.`);
  requireMatch(
    html,
    /<meta name="description" content="([^"]+)"/,
    `${relativePath} is missing a description.`,
  );
}

for (const folder of Object.values(languages)) {
  const homeHtml = await readFile(path.join(distRoot, folder, 'index.html'), 'utf8');
  if (!homeHtml.includes('"@type":"MobileApplication"')) {
    throw new Error(`/${folder} is missing MobileApplication structured data.`);
  }
  const faqHtml = await readFile(path.join(distRoot, folder, 'faq/index.html'), 'utf8');
  if (!faqHtml.includes('"@type":"FAQPage"')) {
    throw new Error(`/${folder}faq/ is missing FAQPage structured data.`);
  }

  const hrefs = [...homeHtml.matchAll(/href="([^"]*play\.google\.com[^"]*)"/g)]
    .map((match) => match[1].replaceAll('&amp;', '&').replaceAll('&#38;', '&'));
  if (hrefs.length < 2) {
    throw new Error(`/${folder} must expose attributed hero and final Play CTAs.`);
  }
  for (const href of hrefs) {
    const referrer = new URL(href).searchParams.get('referrer');
    if (!referrer) throw new Error('Every rendered Play CTA must include an install referrer.');
    const attribution = new URLSearchParams(referrer);
    for (const key of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content']) {
      if (!attribution.get(key)) {
        throw new Error(`Play CTA install referrer is missing ${key}.`);
      }
    }
  }
}

const sitemapIndex = await readFile(path.join(distRoot, 'sitemap-index.xml'), 'utf8');
if (!sitemapIndex.includes(`<loc>${siteUrl}sitemap-0.xml</loc>`)) {
  throw new Error('Sitemap index does not reference the generated page sitemap.');
}
const sitemap = await readFile(path.join(distRoot, 'sitemap-0.xml'), 'utf8');
for (const { url: expectedUrl } of pages.values()) {
  if (!sitemap.includes(`<loc>${expectedUrl}</loc>`)) {
    throw new Error(`Sitemap is missing ${expectedUrl}.`);
  }
}
const robots = await readFile(path.join(distRoot, 'robots.txt'), 'utf8');
if (!robots.includes(`Sitemap: ${siteUrl}sitemap-index.xml`)) {
  throw new Error('robots.txt does not reference the production sitemap.');
}

console.log(`Discovery metadata and install-attribution guard passed for ${pages.size} pages in ${Object.keys(languages).length} languages.`);
