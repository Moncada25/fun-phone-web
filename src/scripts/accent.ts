// Port of AccentPalette.kt: the roles the app derives from the accent color, so the demos show what a phone shows.
type Rgb = [number, number, number];
export interface Scheme { background: string; surface: string; text: string }

// ContactsAppTheme.kt
export const schemes: Record<string, Scheme> = {
  light: { background: '#E3E5E8', surface: '#FFFFFF', text: '#161618' },
  amoled: { background: '#000000', surface: '#2C2C2E', text: '#E6E6E6' },
  gray: { background: '#161618', surface: '#343436', text: '#E8E8E8' },
  dim: { background: '#28282A', surface: '#48484A', text: '#EAEAEA' },
};

const parse = (hex: string): Rgb => [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16) / 255) as Rgb;
const css = (color: Rgb) => `#${color.map((part) => Math.round(Math.max(0, Math.min(1, part)) * 255).toString(16).padStart(2, '0')).join('')}`;
const mix = (from: Rgb, to: Rgb, amount: number) => from.map((part, i) => part + (to[i] - part) * amount) as Rgb;
const luminance = (color: Rgb) => {
  const [r, g, b] = color.map((part) => (part <= 0.04045 ? part / 12.92 : ((part + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a: Rgb, b: Rgb) => {
  const [x, y] = [luminance(a), luminance(b)];
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
};
const readable = (color: Rgb, over: Rgb[], toward: Rgb) => {
  if (over.every((back) => contrast(color, back) >= 4.5)) return color;
  let [low, high] = [0, 1];
  for (let i = 0; i < 24; i++) {
    const middle = (low + high) / 2;
    if (over.every((back) => contrast(mix(color, toward, middle), back) >= 4.5)) high = middle;
    else low = middle;
  }
  return mix(color, toward, high);
};
const blackOrWhite = (back: Rgb): Rgb => (contrast([0, 0, 0], back) >= contrast([1, 1, 1], back) ? [0, 0, 0] : [1, 1, 1]);

export function palette(accent: string, scheme: Scheme) {
  const [seed, background, surface, text] = [accent, scheme.background, scheme.surface, scheme.text].map(parse);
  const dark = luminance(background) < 0.5;
  const primary = readable(seed, [background, surface], text);
  const tinted = mix(surface, seed, dark ? 0.18 : 0.12);
  const container = Math.max(...tinted.map((part, i) => Math.abs(part - surface[i]))) >= 0.03 ? tinted : mix(surface, primary, dark ? 0.18 : 0.12);
  const onContainer = readable(seed, [container], text);
  const onPrimary = blackOrWhite(primary);
  const highest = mix(surface, text, 0.08);
  return {
    seed: css(seed), onSeed: css(blackOrWhite(seed)), primary: css(primary), onPrimary: css(onPrimary),
    container: css(container), onContainer: css(onContainer), boardLow: css(mix(background, surface, 0.65)),
    /** Game2048Screen.kt: each doubling moves from the neutral surface to the accent. */
    tile(value: number) {
      const progress = (Math.min(11, Math.max(1, Math.log2(value))) - 1) / 10;
      const back = progress < 0.4 ? mix(highest, container, progress / 0.4) : progress < 0.8 ? mix(container, primary, (progress - 0.4) / 0.4) : primary;
      const front = [text, onContainer, onPrimary].reduce((best, color) => (contrast(color, back) > contrast(best, back) ? color : best));
      return [css(back), css(front)] as const;
    },
  };
}
