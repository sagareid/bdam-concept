import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, it, expect } from 'vitest';
import { contrastRatio, readTokens } from './contrast';

const css = readFileSync(join(__dirname, 'tokens.css'), 'utf8');
const modes = { light: readTokens(css, 'light'), dark: readTokens(css, 'dark') };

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

  it('body text meets 4.5:1 on paper and paper-2', () => {
    for (const bg of ['--color-paper', '--color-paper-2']) {
      for (const fg of ['--color-ink', '--color-ink-2', '--color-muted']) {
        expect(contrastRatio(t[fg], t[bg]), `${fg} on ${bg}`).toBeGreaterThanOrEqual(4.5);
      }
    }
  });

  it('ink band text meets 4.5:1', () => {
    for (const fg of ['--color-on-band', '--color-on-band-muted', '--color-accent']) {
      expect(contrastRatio(t[fg], t['--color-band']), fg).toBeGreaterThanOrEqual(4.5);
    }
  });

  it('primary action text meets 4.5:1 on the accent', () => {
    expect(contrastRatio(t['--color-accent'], t['--color-accent-ink'])).toBeGreaterThanOrEqual(4.5);
  });
});
