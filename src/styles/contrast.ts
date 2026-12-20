// WCAG contrast for the colour formats used in tokens.css (oklch() and hex).

type RGB = [number, number, number]; // linear sRGB, 0..1

function oklchToLinear(l: number, c: number, hDeg: number): RGB {
  const h = (hDeg * Math.PI) / 180;
  const a = c * Math.cos(h);
  const b = c * Math.sin(h);
  const l_ = (l + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m_ = (l - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s_ = (l - 0.0894841775 * a - 1.291485548 * b) ** 3;
  const clamp = (v: number) => Math.min(1, Math.max(0, v));
  return [
    clamp(4.0767416621 * l_ - 3.3077115913 * m_ + 0.2309699292 * s_),
    clamp(-1.2684380046 * l_ + 2.6097574011 * m_ - 0.3413193965 * s_),
    clamp(-0.0041960863 * l_ - 0.7034186147 * m_ + 1.707614701 * s_),
  ];
}

function hexToLinear(hex: string): RGB {
  const n = hex.replace('#', '');
  const full = n.length === 3 ? [...n].map((x) => x + x).join('') : n;
  return [0, 2, 4].map((i) => {
    const v = parseInt(full.slice(i, i + 2), 16) / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  }) as RGB;
}

export function toLinear(value: string): RGB {
  const v = value.trim();
  const m = v.match(/^oklch\(\s*([\d.]+)%\s+([\d.]+)\s+([\d.]+)\s*\)$/);
  if (m) return oklchToLinear(Number(m[1]) / 100, Number(m[2]), Number(m[3]));
  if (v.startsWith('#')) return hexToLinear(v);
  throw new Error(`Unsupported colour: ${value}`);
}

const luminance = ([r, g, b]: RGB) => 0.2126 * r + 0.7152 * g + 0.0722 * b;

export function contrastRatio(a: string, b: string): number {
  if (a === undefined || b === undefined) throw new Error('Missing token');
  const [hi, lo] = [luminance(toLinear(a)), luminance(toLinear(b))].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

function declarations(block: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const m of block.matchAll(/(--color-[\w-]+)\s*:\s*([^;]+);/g)) out[m[1]] = m[2].trim();
  return out;
}

/** Colour tokens for a mode: light is every block except `.dark`; dark is light overridden by `.dark`. */
export function readTokens(css: string, mode: 'light' | 'dark'): Record<string, string> {
  const darkMatch = css.match(/\.dark\s*\{([^}]*)\}/);
  const light = declarations(darkMatch ? css.replace(darkMatch[0], '') : css);
  return mode === 'light' ? light : { ...light, ...declarations(darkMatch?.[1] ?? '') };
}
