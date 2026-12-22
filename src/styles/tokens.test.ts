import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, it, expect } from 'vitest';
import { contrastRatio, readTokens } from './contrast';

const css = readFileSync(join(__dirname, 'tokens.css'), 'utf8');
const modes = { light: readTokens(css, 'light'), dark: readTokens(css, 'dark') };

describe('direction palette', () => {
  const lc = (v: string) => v.toLowerCase();
  it('light tokens equal the direction', () => {
    const t = modes.light;
    const want: Record<string, string> = {
      '--color-ink': '#111111', '--color-paper': '#ffffff', '--color-stone': '#f4f2ef', '--color-mist': '#e6e3df',
      '--color-graphite': '#5b5b5b', '--color-accent': '#c8102e', '--color-cleared': '#1f7a4d', '--color-caution': '#b7791f',
    };
    for (const [k, v] of Object.entries(want)) expect(lc(t[k] ?? ''), k).toBe(v);
  });
  it('dark tokens equal the direction', () => {
    const t = modes.dark;
    const want: Record<string, string> = { '--color-paper': '#0e0e0e', '--color-ink': '#f5f5f5', '--color-panel': '#1a1a1a', '--color-accent': '#c8102e' };
    for (const [k, v] of Object.entries(want)) expect(lc(t[k] ?? ''), k).toBe(v);
  });
});

describe.each(Object.entries(modes))('%s mode', (_mode, t) => {
  it('status colours meet 4.5:1 against their badge text', () => {
    for (const s of ['cleared', 'blocked', 'review']) {
      expect(contrastRatio(t[`--color-${s}`], t[`--color-on-${s}`]), s).toBeGreaterThanOrEqual(4.5);
    }
  });

  it('status colours are visible against the page (3:1 non-text)', () => {
    for (const s of ['cleared', 'blocked', 'review']) {
      expect(contrastRatio(t[`--color-${s}`], t['--color-paper']), s).toBeGreaterThanOrEqual(3);
    }
  });

  it('body text meets 4.5:1 on paper, stone and panel', () => {
    for (const bg of ['--color-paper', '--color-stone', '--color-panel']) {
      for (const fg of ['--color-ink', '--color-graphite']) {
        expect(contrastRatio(t[fg], t[bg]), `${fg} on ${bg}`).toBeGreaterThanOrEqual(4.5);
      }
    }
  });

  it('ink band text meets 4.5:1', () => {
    for (const fg of ['--color-on-band', '--color-on-band-muted']) {
      expect(contrastRatio(t[fg], t['--color-band']), fg).toBeGreaterThanOrEqual(4.5);
    }
  });

  it('accent key numbers meet 3:1 (large text) on paper and on the ink band', () => {
    expect(contrastRatio(t['--color-accent'], t['--color-paper'])).toBeGreaterThanOrEqual(3);
    expect(contrastRatio(t['--color-accent'], t['--color-band'])).toBeGreaterThanOrEqual(3);
  });

  it('primary action text meets 4.5:1 on the primary fill', () => {
    expect(contrastRatio(t['--color-primary-fill'], t['--color-on-primary'])).toBeGreaterThanOrEqual(4.5);
  });
});
