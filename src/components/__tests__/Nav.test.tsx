import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Nav } from '../Nav';

describe('Nav', () => {
  it('nav marks current section with aria-current', () => {
    render(<Nav active="gap" />);
    expect(screen.getByRole('link', { name: 'The gap' })).toHaveAttribute('aria-current', 'location');
    expect(screen.getByRole('link', { name: 'Evidence' })).not.toHaveAttribute('aria-current');
  });

  it('shows the name and concept label', () => {
    render(<Nav active={null} />);
    expect(screen.getByRole('link', { name: 'Sagar Eidnani · bDAM concept' })).toHaveAttribute('href', '#top');
  });

  it('links to each section anchor and to the contact band', () => {
    render(<Nav active={null} />);
    expect(screen.getByRole('link', { name: 'Try it' })).toHaveAttribute('href', '#try');
    expect(screen.getByRole('link', { name: 'Get in touch' })).toHaveAttribute('href', '#talk');
    expect(screen.getByRole('link', { name: 'Q1 plan' })).toHaveAttribute('href', '#q1');
  });
});

describe('Nav over the hero', () => {
  it('uses band colours while transparent and switches once scrolled', async () => {
    const { act } = await import('@testing-library/react');
    const { container } = render(<Nav active={null} />);
    const header = container.querySelector('header')!;
    expect(header).toHaveClass('nav-over-band');
    await act(async () => {
      Object.defineProperty(window, 'scrollY', { value: 200, configurable: true });
      window.dispatchEvent(new Event('scroll'));
    });
    expect(header).not.toHaveClass('nav-over-band');
    Object.defineProperty(window, 'scrollY', { value: 0, configurable: true });
  });
});
