// The 18 call backgrounds of the app, drawn on a canvas. Port of CallBackgroundArt.kt and
// CallBackgroundArtwork.kt in the app repository: same colors, positions and proportions.
type Stop = [position: number, color: string];
type Glow = { type: 'glow'; x: number; y: number; r: number; color: string; alpha: number };
type Disc = { type: 'disc'; x: number; y: number; r: number; color: string };
type Ridge = { type: 'ridge'; heights: number[]; rounded: boolean; top: string; bottom: string; end: number };
type Swell = { type: 'swell'; y: number; amplitude: number; turns: number; phase: number; color: string };
type Stars = { type: 'stars'; count: number; seed: number; bottom: number };
type Contours = { type: 'contours'; x: number; y: number; rings: number; phase: number };
type Layer = Glow | Disc | Ridge | Swell | Stars | Contours;
interface Art { base: Stop[]; layers: Layer[] }

const even = (...colors: string[]): Stop[] => colors.map((color, i) => [i / (colors.length - 1), color]);
const glow = (x: number, y: number, r: number, color: string, alpha: number): Glow => ({ type: 'glow', x, y, r, color, alpha });
const ridge = (heights: number[], rounded: boolean, top: string, bottom: string, end: number): Ridge => ({ type: 'ridge', heights, rounded, top, bottom, end });
const swell = (y: number, amplitude: number, turns: number, phase: number, color: string): Swell => ({ type: 'swell', y, amplitude, turns, phase, color });

const art: Record<string, Art> = {
  black: { base: even('#000000', '#000000'), layers: [] },
  aurora: { base: even('#0C1230', '#0A0E24', '#060814'), layers: [glow(0.05, 0.1, 1.15, '#2B3F9E', 0.85), glow(1, 0.34, 1, '#5A2E96', 0.75), glow(0.1, 0.62, 1, '#0C5A66', 0.65)] },
  sunset: { base: even('#24112B', '#3A1530', '#170A14'), layers: [glow(0.9, 0.06, 1, '#54255F', 0.8), glow(0.15, 0.42, 1.15, '#8E2F47', 0.75), glow(0.95, 0.6, 0.9, '#93492A', 0.65)] },
  ocean: { base: even('#06182C', '#07203A', '#040D18'), layers: [glow(0.1, 0.08, 1.1, '#1B5C96', 0.75), glow(1, 0.45, 1.1, '#0F5E78', 0.8), glow(0.1, 0.85, 0.9, '#0B4A5E', 0.45)] },
  forest: { base: even('#0B1F18', '#0C241B', '#06100C'), layers: [glow(0.95, 0.08, 1.1, '#2C6148', 0.8), glow(0.05, 0.48, 1.1, '#1C5145', 0.75), glow(0.9, 0.85, 0.9, '#33502F', 0.5)] },
  midnight: { base: even('#0C0E1C', '#0A0B17', '#050509'), layers: [glow(0.5, 0, 1.2, '#2D3266', 0.8), glow(1, 0.52, 1, '#33285C', 0.6)] },
  ember: { base: even('#1C0E0C', '#1F0F0C', '#0B0504'), layers: [glow(0.95, 0.05, 0.9, '#40201C', 0.7), glow(0.05, 0.5, 1, '#6B2219', 0.6), glow(0.5, 1.14, 1.2, '#7E3518', 0.8)] },
  graphite: { base: even('#1B1D21', '#141518', '#0A0B0C'), layers: [glow(0.15, 0.05, 1.2, '#4A4F58', 0.7), glow(1, 0.55, 1, '#2C3036', 0.7)] },
  steel: { base: even('#12202D', '#101B26', '#080D13'), layers: [glow(0.9, 0.05, 1.2, '#4A6A85', 0.75), glow(0.05, 0.6, 1, '#2A4358', 0.65)] },
  plum: { base: even('#1F1024', '#1C0F21', '#0D0710'), layers: [glow(0.1, 0.1, 1.2, '#6A3568', 0.8), glow(1, 0.55, 1, '#4A2350', 0.7)] },
  bronze: { base: even('#211911', '#1C150E', '#0C0906'), layers: [glow(0.85, 0.06, 1.2, '#7A5B38', 0.8), glow(0.05, 0.58, 1, '#4C3722', 0.7)] },
  rose: { base: even('#2A151B', '#241218', '#10080B'), layers: [glow(0.15, 0.08, 1.2, '#8A4A58', 0.8), glow(1, 0.6, 1, '#5A2B3A', 0.7)] },
  lagoon: { base: even('#07211F', '#071C1B', '#030D0D'), layers: [glow(0.95, 0.1, 1.2, '#1E6F68', 0.8), glow(0.05, 0.62, 1, '#17494F', 0.7)] },
  dunes: {
    base: [[0, '#1E1830'], [0.4, '#432840'], [0.64, '#74403F']],
    layers: [
      glow(0.84, 0.17, 0.6, '#C07A5A', 0.3),
      { type: 'disc', x: 0.84, y: 0.17, r: 0.045, color: '#D8AC90' },
      ridge([0.63, 0.605, 0.62, 0.585, 0.61], true, '#6A3A3C', '#4A2830', 0.75),
      ridge([0.655, 0.69, 0.64, 0.7, 0.675], true, '#4E2B31', '#331C26', 0.82),
      ridge([0.8, 0.735, 0.785, 0.75], true, '#2C1822', '#150B12', 1),
    ],
  },
  peaks: {
    base: [[0, '#0B1730'], [0.45, '#1C385A'], [0.66, '#3F627F']],
    layers: [
      { type: 'stars', count: 60, seed: 5, bottom: 0.34 },
      ridge([0.655, 0.63, 0.64, 0.6, 0.615, 0.585, 0.625, 0.61, 0.645, 0.62, 0.63, 0.59, 0.6, 0.565, 0.605, 0.62], false, '#34546F', '#3A5B76', 0.72),
      ridge([0.68, 0.665, 0.63, 0.645, 0.685, 0.67, 0.7, 0.72, 0.7, 0.71, 0.675, 0.685, 0.65, 0.69, 0.71], false, '#223E58', '#24415B', 0.8),
      ridge([0.755, 0.765, 0.74, 0.75, 0.715, 0.73, 0.7, 0.735, 0.725, 0.755, 0.745, 0.765, 0.755, 0.77], false, '#15293F', '#0C1828', 0.9),
      ridge([0.86, 0.875, 0.865, 0.885, 0.88, 0.9, 0.875, 0.885, 0.85, 0.86, 0.83, 0.85, 0.84], false, '#091422', '#050B14', 1),
    ],
  },
  starry: {
    base: even('#050816', '#0D1636', '#16224A'),
    layers: [
      ...Array.from({ length: 9 }, (_, i) => glow(-0.1 + (1.2 * i) / 8, 0.5 - (0.4 * i) / 8, 0.42, '#5A5FA8', 0.17)),
      { type: 'stars', count: 200, seed: 9, bottom: 0.84 },
      ridge([0.885, 0.85, 0.87, 0.84, 0.88], true, '#080C1C', '#03050C', 1),
    ],
  },
  waves: {
    base: even('#0A2036', '#0D2C46', '#0A2036'),
    layers: [
      glow(0.8, 0.1, 1, '#2F6E92', 0.6),
      swell(0.57, 0.022, 1.1, 0.4, '#1A5270'), swell(0.635, 0.026, 0.9, 2.6, '#16485F'), swell(0.705, 0.024, 1.2, 4.4, '#113D53'),
      swell(0.785, 0.028, 0.8, 0.9, '#0C3044'), swell(0.87, 0.022, 1, 3.4, '#082433'),
    ],
  },
  contour: {
    base: even('#16211F', '#0F1716', '#080C0C'),
    layers: [glow(0.8, 0.2, 1.1, '#2E5A52', 0.55), { type: 'contours', x: 0.88, y: 0.16, rings: 15, phase: 1.1 }, { type: 'contours', x: 0.02, y: 0.8, rings: 13, phase: 2.7 }],
  },
};

const TAU = Math.PI * 2;
const FALLOFF = [0, 0.12, 0.25, 0.38, 0.5, 0.62, 0.75, 0.88, 1];
const alphaHex = (alpha: number) => Math.round(Math.max(0, Math.min(1, alpha)) * 255).toString(16).padStart(2, '0');

function random(seed: number) {
  let state = seed * 0x9e3779b9;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let value = Math.imul(state ^ (state >>> 15), 1 | state);
    value = (value + Math.imul(value ^ (value >>> 7), 61 | value)) ^ value;
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

const starCache = new Map<number, { x: number; y: number; r: number; alpha: number }[]>();
function starField({ count, seed, bottom }: Stars) {
  let stars = starCache.get(seed);
  if (!stars) {
    const next = random(seed);
    stars = Array.from({ length: count }, () => {
      const y = next() * bottom;
      return { x: next(), y, r: 0.0011 + 0.0025 * next(), alpha: (0.15 + 0.55 * next()) * (1 - (0.6 * y) / bottom) };
    });
    starCache.set(seed, stars);
  }
  return stars;
}

/** Draws a preset. `time` (seconds) moves the light, the stars and the sea very slightly. */
export function drawArt(ctx: CanvasRenderingContext2D, width: number, height: number, name: string, time = 0) {
  const { base, layers } = art[name] ?? art.peaks;
  const unit = Math.min(width, height);
  const last = base[base.length - 1][0];
  const sky = ctx.createLinearGradient(0, 0, 0, height * last);
  for (const [position, color] of base) sky.addColorStop(position / last, color);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, width, height);

  layers.forEach((layer, index) => {
    if (layer.type === 'glow') {
      const drift = name === 'starry' ? 0 : 0.05;
      const x = (layer.x + drift * Math.sin(time * 0.31 + index * 2.1)) * width;
      const y = (layer.y + drift * Math.cos(time * 0.24 + index * 1.7)) * height;
      const radius = layer.r * width;
      const squash = (layer.r * 0.45 * height) / radius;
      const light = ctx.createRadialGradient(0, 0, 0, 0, 0, radius);
      for (const d of FALLOFF) light.addColorStop(d, layer.color + alphaHex(layer.alpha * Math.cos((d * Math.PI) / 2) ** 2));
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(1, squash);
      ctx.fillStyle = light;
      ctx.beginPath();
      ctx.arc(0, 0, radius, 0, TAU);
      ctx.fill();
      ctx.restore();
    } else if (layer.type === 'disc') {
      ctx.fillStyle = layer.color;
      ctx.beginPath();
      ctx.arc(layer.x * width, layer.y * height, layer.r * unit, 0, TAU);
      ctx.fill();
    } else if (layer.type === 'stars') {
      ctx.fillStyle = '#fff';
      starField(layer).forEach((star, i) => {
        ctx.globalAlpha = star.alpha * (0.72 + 0.28 * Math.sin(time * (0.8 + (i % 7) * 0.22) + i));
        ctx.beginPath();
        ctx.arc(star.x * width, star.y * height, Math.max(star.r * unit, 0.4), 0, TAU);
        ctx.fill();
      });
      ctx.globalAlpha = 1;
    } else if (layer.type === 'contours') {
      ctx.lineWidth = Math.max(unit * 0.0028, 0.6);
      for (let ring = 1; ring <= layer.rings; ring++) {
        ctx.strokeStyle = `#BEE1D6${alphaHex(0.18 * (1 - (0.8 * ring) / layer.rings))}`;
        ctx.beginPath();
        for (let i = 0; i <= 120; i++) {
          const angle = (TAU * i) / 120;
          const phase = layer.phase + time * 0.08;
          const r = ring * 0.053 * (1 + 0.2 * Math.sin(2 * angle + phase) + 0.11 * Math.sin(3 * angle + 2 * phase + ring * 0.07)) * Math.min(width, height * 1.1);
          ctx.lineTo(layer.x * width + r * Math.cos(angle), layer.y * height + r * 1.25 * Math.sin(angle));
        }
        ctx.stroke();
      }
    } else {
      const steps = layer.type === 'swell' ? 64 : (layer.heights.length - 1) * (layer.rounded ? 24 : 1);
      const heightAt = (x: number) => {
        if (layer.type === 'swell') {
          const angle = TAU * layer.turns * x + layer.phase + time * 0.35;
          return layer.y + layer.amplitude * (Math.sin(angle) + 0.35 * Math.sin(2 * angle + layer.phase));
        }
        const position = x * (layer.heights.length - 1);
        const i = Math.min(Math.floor(position), layer.heights.length - 2);
        const f = position - i;
        return layer.heights[i] + (layer.heights[i + 1] - layer.heights[i]) * (layer.rounded ? f * f * (3 - 2 * f) : f);
      };
      const top = layer.type === 'swell' ? layer.y - layer.amplitude : Math.min(...layer.heights);
      const end = layer.type === 'swell' ? layer.y + 0.2 : layer.end;
      const ground = ctx.createLinearGradient(0, top * height, 0, end * height);
      ground.addColorStop(0, layer.type === 'swell' ? layer.color : layer.top);
      ground.addColorStop(1, layer.type === 'swell' ? '#071A28' : layer.bottom);
      ctx.fillStyle = ground;
      ctx.beginPath();
      ctx.moveTo(0, height);
      for (let i = 0; i <= steps; i++) ctx.lineTo((i / steps) * width, heightAt(i / steps) * height);
      ctx.lineTo(width, height);
      ctx.fill();
    }
  });
}

export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** A pair of canvases that shows one background and opens the next one in a circle from a point. */
export class ArtStage {
  private front: HTMLCanvasElement;
  private back: HTMLCanvasElement;
  private name: string;
  private visible = true;
  private frame = 0;
  private last = 0;

  constructor(private host: HTMLElement, name: string, private fps = 20) {
    this.name = name;
    [this.front, this.back] = [0, 1].map(() => {
      const canvas = document.createElement('canvas');
      canvas.setAttribute('aria-hidden', 'true');
      host.append(canvas);
      return canvas;
    });
    this.resize();
    new ResizeObserver(() => this.resize()).observe(host);
    new IntersectionObserver(([entry]) => {
      this.visible = entry.isIntersecting;
      this.play();
    }).observe(host);
    host.dataset.ready = '';
  }

  private resize() {
    const { width, height } = this.host.getBoundingClientRect();
    if (!width || !height) return;
    const scale = Math.min(window.devicePixelRatio || 1, 1600 / Math.max(width, height), 2);
    for (const canvas of [this.front, this.back]) {
      const [w, h] = [Math.round(width * scale), Math.round(height * scale)];
      if (canvas.width !== w || canvas.height !== h) [canvas.width, canvas.height] = [w, h];
    }
    this.draw(this.front);
  }

  private draw(canvas: HTMLCanvasElement) {
    const ctx = canvas.getContext('2d');
    if (ctx) drawArt(ctx, canvas.width, canvas.height, this.name, performance.now() / 1000);
  }

  private play() {
    cancelAnimationFrame(this.frame);
    if (!this.visible || reducedMotion()) return;
    const tick = (now: number) => {
      if (now - this.last > 1000 / this.fps) {
        this.last = now;
        this.draw(this.front);
      }
      this.frame = requestAnimationFrame(tick);
    };
    this.frame = requestAnimationFrame(tick);
  }

  set(name: string, clientX?: number, clientY?: number) {
    if (name === this.name) return;
    this.name = name;
    [this.front, this.back] = [this.back, this.front];
    this.front.style.zIndex = '1';
    this.back.style.zIndex = '0';
    this.draw(this.front);
    if (reducedMotion()) return;
    const box = this.host.getBoundingClientRect();
    const x = Math.max(0, Math.min(box.width, (clientX ?? box.left + box.width / 2) - box.left));
    const y = Math.max(0, Math.min(box.height, (clientY ?? box.top + box.height * 0.4) - box.top));
    const reach = Math.hypot(Math.max(x, box.width - x), Math.max(y, box.height - y));
    this.front.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${reach}px at ${x}px ${y}px)`] },
      { duration: 900, easing: 'cubic-bezier(0.65, 0, 0.2, 1)' },
    );
  }
}
