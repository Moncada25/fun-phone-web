import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distRoot = path.join(repoRoot, 'dist');
const basePath = '/fun-phone-web/';

async function requireFile(relativePath) {
  const filePath = path.join(distRoot, relativePath);
  const fileStats = await stat(filePath).catch(() => null);
  if (!fileStats?.isFile()) throw new Error(`Missing PWA artifact: ${relativePath}`);
  return filePath;
}

const manifestPath = await requireFile('site.webmanifest');
const manifest = JSON.parse(await readFile(manifestPath, 'utf8'));
if (manifest.id !== basePath || manifest.start_url !== basePath || manifest.scope !== basePath) {
  throw new Error('PWA manifest id, start_url, and scope must match the GitHub Pages base path.');
}

const icon = manifest.icons?.find((candidate) => candidate.sizes === '512x512');
if (!icon) throw new Error('PWA manifest requires an accurately sized 512x512 icon.');
const iconPath = await requireFile(icon.src.replace(basePath, ''));
const iconBuffer = await readFile(iconPath);
if (iconBuffer.readUInt32BE(16) !== 512 || iconBuffer.readUInt32BE(20) !== 512) {
  throw new Error('The declared 512x512 PWA icon has different intrinsic dimensions.');
}

const serviceWorker = await readFile(await requireFile('service-worker.js'), 'utf8');
const campaign = JSON.parse(await readFile(path.join(repoRoot, 'src/data/store-screenshots.json'), 'utf8'));
for (const language of ['es', 'en']) {
  for (const slide of campaign) {
    const asset = `assets/store/${language}/${slide.id}.webp`;
    await requireFile(asset);
    if (!serviceWorker.includes(asset)) throw new Error(`Campaign image is unavailable offline: ${asset}`);
  }
}
if (serviceWorker.includes('assets/screenshots/')) {
  throw new Error('Archived screenshots must not be downloaded into the current PWA cache.');
}
for (const expectedAsset of ['index.html', 'features/index.html', 'privacy/index.html', 'faq/index.html']) {
  if (!serviceWorker.includes(expectedAsset)) {
    throw new Error(`Service worker does not precache ${expectedAsset}.`);
  }
}

if (/"url":"(?:es|pt|fr|de)\/|url:"(?:es|pt|fr|de)\//.test(serviceWorker)) {
  throw new Error('Pages in other languages must be cached as they are visited, not precached.');
}
if (!serviceWorker.includes('fun-phone-web-pages')) throw new Error('Localized pages have no offline route.');

for (const home of ['index.html', 'es/index.html', 'pt/index.html', 'fr/index.html', 'de/index.html']) {
  const homeHtml = await readFile(await requireFile(home), 'utf8');
  if (!homeHtml.includes('service-worker.js') || !homeHtml.includes('serviceWorker.register')) {
    throw new Error(`${home} does not register the generated service worker.`);
  }
}
for (const language of ['es', 'en', 'pt', 'fr', 'de']) {
  for (const video of [`promo-${language}`, `promo-vertical-${language}`]) {
    await requireFile(`assets/video/${video}.mp4`);
    await requireFile(`assets/video/${video}.webp`);
  }
}

console.log('PWA manifest, registration, icon, and offline route precache passed.');
