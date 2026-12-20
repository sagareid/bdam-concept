import { render } from '@testing-library/react';
import { readFileSync } from 'node:fs';
import { describe, it, expect } from 'vitest';
import { GarmentArt } from '../GarmentArt';
import { assets } from '@/demo/assets';

describe('garment art', () => {
  it('uses fixed garment colours, never theme colours that flip in dark mode', () => {
    const { container } = render(<>{assets.slice(0, 6).map((a, i) => <GarmentArt key={a.id} asset={a} index={i} />)}</>);
    const styles = [...container.querySelectorAll('[style]')].map((e) => e.getAttribute('style')!);
    expect(styles.length).toBeGreaterThan(0);
    for (const s of styles) expect(s).not.toMatch(/--color-/);
    expect(styles.join(' ')).toMatch(/var\(--garment-black\)/);
  });

  it('dark mode does not redefine the garment colours', () => {
    const css = readFileSync('src/styles/tokens.css', 'utf8');
    const dark = css.slice(css.indexOf('.dark {'));
    expect(css).toMatch(/--garment-black:/);
    expect(dark).not.toMatch(/--garment-/);
  });
});
