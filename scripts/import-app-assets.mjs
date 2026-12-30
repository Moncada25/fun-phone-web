// Imports real app material (UI captures, demo contacts, game covers, launcher icons, ringtones and
// screen recordings) from the sibling app and media repositories into public/assets/app.
// Usage: node scripts/import-app-assets.mjs [app repo] [media folder]. Clips and ringtones need ffmpeg.
import { execFile } from 'node:child_process';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import sharp from 'sharp';

const run = promisify(execFile);
const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const app = path.resolve(process.argv[2] || path.join(repo, '../fun-phone'));
const media = path.resolve(process.argv[3] || path.join(repo, '../fun-phone-media'));
const out = path.join(repo, 'public/assets/app');
const langs = ['es', 'en'];

const screens = [
  'backgrounds', 'call-reply', 'contacts', 'custom-icons', 'expenses', 'games', 'notes', 'qr',
  'spam-filter', 'style-minimal', 'style-retro', 'vault', 'welcome',
];
const captureOf = { contacts: 'style-modern' };
const contacts = ['alex', 'daniel', 'emma', 'leo', 'liam', 'lucia', 'marco', 'mateo', 'maya', 'sofia'];
const games = ['fun_bird', 'snake', 'minesweeper', '2048', 'puzzle', 'tictactoe', 'hangman', 'breakout', 'sudoku', 'memory'];
const icons = ['handset', 'night', 'bubble', 'keypad', 'sketch', 'rotary', 'sunset', 'ripple', 'dots', 'neon', 'aurora', 'gold'];
const ringtones = ['dawn', 'forest', 'crystal', 'neon', 'breeze', 'classic', 'pulse', 'fiesta'];
const clips = [
  { name: 'favorites-fan', source: 'fan' },
  { name: 'answer-hold', source: 'hold' },
];
const callers = ['mom', 'boss', 'friend'];

async function dir(...parts) {
  const target = path.join(out, ...parts);
  await mkdir(target, { recursive: true });
  return target;
}

async function webp(input, output, width, quality = 80) {
  await sharp(input).resize({ width }).webp({ quality, effort: 6 }).toFile(output);
}

/** Converts an Android VectorDrawable into SVG nodes. Covers the subset used by the launcher icons. */
function vectorToSvg(xml, prefix) {
  const defs = [];
  const color = (value) => {
    const hex = value.replace('#', '');
    if (hex.length === 6) return { color: `#${hex}`, opacity: 1 };
    return { color: `#${hex.slice(2)}`, opacity: Number.parseInt(hex.slice(0, 2), 16) / 255 };
  };
  const attributes = (source) =>
    Object.fromEntries([...source.matchAll(/android:([\w]+)="([^"]*)"/g)].map(([, key, value]) => [key, value]));
  const gradient = (block) => {
    const id = `${prefix}${defs.length}`;
    const head = attributes(block.match(/<gradient([^>]*)>/)[1]);
    const items = [...block.matchAll(/<item([^>]*?)\/?>/g)].map(([, item]) => attributes(item));
    const stops = (items.length ? items : [
      { offset: 0, color: head.startColor },
      ...(head.centerColor ? [{ offset: 0.5, color: head.centerColor }] : []),
      { offset: 1, color: head.endColor },
    ]).map((stop) => {
      const value = color(stop.color);
      return `<stop offset="${stop.offset}" stop-color="${value.color}" stop-opacity="${value.opacity.toFixed(3)}"/>`;
    }).join('');
    defs.push(head.type === 'radial'
      ? `<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="${head.centerX}" cy="${head.centerY}" r="${head.gradientRadius}">${stops}</radialGradient>`
      : `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${head.startX}" y1="${head.startY}" x2="${head.endX}" y2="${head.endY}">${stops}</linearGradient>`);
    return `url(#${id})`;
  };
  const paint = (name, value, alpha = 1) => {
    if (!value) return name === 'fill' ? 'fill="none"' : '';
    if (value.startsWith('url')) return `${name}="${value}"`;
    const resolved = color(value);
    const opacity = resolved.opacity * alpha;
    return `${name}="${resolved.color}"${opacity < 1 ? ` ${name}-opacity="${opacity.toFixed(3)}"` : ''}`;
  };
  const pathNode = (source, body = '') => {
    const a = attributes(source);
    for (const [, target, block] of body.matchAll(/<aapt:attr name="android:(\w+)">([\s\S]*?)<\/aapt:attr>/g)) a[target] = gradient(block);
    return `<path d="${a.pathData}" ${paint('fill', a.fillColor, Number(a.fillAlpha ?? 1))}`
      + (a.strokeColor ? ` ${paint('stroke', a.strokeColor, Number(a.strokeAlpha ?? 1))} stroke-width="${a.strokeWidth}" stroke-linecap="${a.strokeLineCap ?? 'butt'}" stroke-linejoin="${a.strokeLineJoin ?? 'miter'}"` : '')
      + (a.fillType === 'evenOdd' ? ' fill-rule="evenodd"' : '') + '/>';
  };
  const nodes = [];
  const tokens = /<group([^>]*)>|<\/group>|<path([^>]*?)\/>|<path([^>]*?)>([\s\S]*?)<\/path>/g;
  for (const [token, group, selfClosed, open, body] of xml.replace(/<\?xml[^>]*>/, '').matchAll(tokens)) {
    if (token === '</group>') nodes.push('</g>');
    else if (group !== undefined) {
      const { translateX = 0, translateY = 0, pivotX = 0, pivotY = 0, rotation = 0, scaleX = 1, scaleY = 1 } = attributes(group);
      nodes.push(`<g transform="translate(${Number(translateX) + Number(pivotX)} ${Number(translateY) + Number(pivotY)}) rotate(${rotation}) scale(${scaleX} ${scaleY}) translate(${-pivotX} ${-pivotY})">`);
    } else nodes.push(pathNode(selfClosed ?? open, body));
  }
  return { defs: defs.join(''), nodes: nodes.join('') };
}

const drawable = path.join(app, 'app/src/main/res/drawable');
const nodpi = path.join(app, 'core/ui/src/main/res/drawable-nodpi');
const benchmark = path.join(app, 'app/src/benchmark/res/drawable-nodpi');

const [contactsDir, gamesDir, iconsDir, ringtonesDir] = await Promise.all(['contacts', 'games', 'icons', 'ringtones'].map((name) => dir(name)));

await Promise.all([
  ...langs.flatMap((lang) => screens.map(async (name) =>
    webp(path.join(app, 'screenshots/store/raw', lang, `${captureOf[name] || name}.png`), path.join(await dir('screens', lang), `${name}.webp`), 640, 78))),
  ...contacts.map((name) => webp(path.join(benchmark, `store_contact_${name}.jpg`), path.join(contactsDir, `${name}.webp`), 240)),
  ...games.map((name) => webp(path.join(nodpi, `game_${name}.webp`), path.join(gamesDir, `${name.replace('_', '-')}.webp`), 320, 82)),
  ...icons.map(async (name) => {
    const [background, foreground] = await Promise.all(['background', 'foreground'].map(async (layer) =>
      vectorToSvg(await readFile(path.join(drawable, `ic_launcher_${name}_${layer}.xml`), 'utf8'), `${name}-${layer[0]}`)));
    // Launchers show the central 72 of the 108 units of an adaptive icon.
    await writeFile(path.join(iconsDir, `${name}.svg`),
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="18 18 72 72"><defs>${background.defs}${foreground.defs}</defs>${background.nodes}${foreground.nodes}</svg>\n`);
  }),
]);

await Promise.all([
  ...ringtones.map((name) => run('ffmpeg', ['-v', 'error', '-y', '-i', path.join(app, `core/ui/src/main/res/raw/ringtone_${name}.ogg`),
    '-vn', '-c:a', 'aac', '-b:a', '96k', '-movflags', '+faststart', path.join(ringtonesDir, `${name}.m4a`)])),
  ...langs.flatMap((lang) => [
    ...clips.map(async ({ name, source }) => {
      const target = await dir('clips', lang);
      const input = path.join(media, `shorts-v4/_build/raw/${lang}-${source}.mp4`);
      await run('ffmpeg', ['-v', 'error', '-y', '-i', input, '-an', '-vf', 'fps=30,scale=460:-2', '-c:v', 'libx264', '-crf', '27', '-preset', 'slow',
        '-pix_fmt', 'yuv420p', '-movflags', '+faststart', path.join(target, `${name}.mp4`)]);
      const { stdout } = await run('ffmpeg', ['-v', 'error', '-ss', '0.4', '-i', input, '-frames:v', '1', '-f', 'image2pipe', '-c:v', 'png', '-'], { encoding: 'buffer', maxBuffer: 32e6 });
      await webp(stdout, path.join(target, `${name}.webp`), 460, 76);
    }),
    ...callers.map(async (name) => {
      const target = await dir('screens', lang);
      const input = path.join(media, `shorts-v4/_build/raw/${lang}-${name}.mp4`);
      const { stdout } = await run('ffmpeg', ['-v', 'error', '-ss', '1', '-i', input, '-frames:v', '1', '-f', 'image2pipe', '-c:v', 'png', '-'], { encoding: 'buffer', maxBuffer: 32e6 });
      await webp(stdout, path.join(target, `caller-${name}.webp`), 520, 76);
    }),
  ]),
]);

console.log(`App assets imported into ${path.relative(repo, out)}.`);
