import { build } from 'vite';
import { readFileSync, readdirSync, mkdtempSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { describe, it, expect, beforeAll } from 'vitest';

let css = '';
beforeAll(async () => {
  const outDir = mkdtempSync(join(tmpdir(), 'bdam-css-'));
  await build({ logLevel: 'silent', build: { outDir, emptyOutDir: true } });
  const dir = join(outDir, 'assets');
  css = readdirSync(dir).filter((f) => f.endsWith('.css')).map((f) => readFileSync(join(dir, f), 'utf8')).join('\n');
}, 120_000);

describe('compiled CSS cascade', () => {
  it('direction muted and accent tokens are not overridden by shadcn mappings', () => {
    expect(css).not.toMatch(/--color-muted:\s*var\(--muted\)/);
    expect(css).not.toMatch(/--color-accent:\s*var\(--accent\)/);
    expect(css).toMatch(/--color-accent:\s*#c8102e/i);
  });

  it('no gradients', () => {
    expect(css).not.toMatch(/(linear|radial|conic)-gradient\(/);
  });

  it('no shadows except on focus', () => {
    const rules = [...css.matchAll(/([^{}]+)\{([^{}]*box-shadow:[^{}]*)\}/g)];
    const offenders = rules
      .filter(([, sel, body]) => !/focus/.test(sel) && !/box-shadow:\s*(none|0 0 #0000|var\(--tw-inset-shadow\),\s*var\(--tw-inset-ring-shadow\),\s*var\(--tw-ring-offset-shadow\),\s*var\(--tw-ring-shadow\),\s*var\(--tw-shadow\))/.test(body))
      .map(([, sel]) => sel.trim());
    expect(offenders).toEqual([]);
  });

  it('no tracked capitals', () => {
    // Built from parts so Tailwind's source scan doesn't generate the utility from this file.
    expect(css).not.toMatch(new RegExp('text-transform:\\s*' + 'upper' + 'case'));
  });

  it('headings use Inter Tight, body uses Inter', () => {
    expect(css).toMatch(/--font-display:\s*"Inter Tight"/);
    expect(css).toMatch(/--font-body:\s*"Inter Variable"/);
  });

  it('cards use a 12px radius', () => {
    expect(css).toMatch(/--radius-card:\s*12px/);
  });

  it('band button colours are opt-in, never applied to every button inside an ink band', () => {
    expect(css).not.toMatch(/\.band-ink \.btn:not\(\.btn-primary\)/);
    expect(css).toMatch(/\.btn-on-band/);
  });

  it('the transparent nav over the ink hero uses band colours', () => {
    expect(css).toMatch(/\.nav-over-band/);
  });

  it('on ink bands the headline is white and the intro is light', () => {
    expect(css).toMatch(/\.band-ink h2[^{]*\{[^}]*color:\s*var\(--color-on-band\)/);
    expect(css).toMatch(/\.band-ink \.lead\s*\{[^}]*color:\s*var\(--color-on-band\)/);
  });

  it('paper cards inside an ink band keep dark text', () => {
    expect(css).toMatch(/\.band-ink \.sheet[^{]*h3[^{]*\{[^}]*color:\s*var\(--color-ink\)/);
    expect(css).toMatch(/\.band-ink \.sheet \.text-graphite[^{]*\{[^}]*color:\s*var\(--color-graphite\)/);
  });
});
