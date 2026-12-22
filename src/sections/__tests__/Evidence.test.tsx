import { render, screen, within } from '@testing-library/react';
import { describe, it, expect, afterEach } from 'vitest';
import { media } from '@/test/setup';
import { Evidence } from '../Evidence';
import { LawBand } from '../LawBand';

describe('Evidence', () => {
  afterEach(() => { media.reducedMotion = false; });

  it('five stats, each with a visible source reference', () => {
    media.reducedMotion = true;
    render(<Evidence />);
    const list = screen.getByRole('list', { name: 'Industry figures' });
    const items = within(list).getAllByRole('listitem');
    expect(items).toHaveLength(5);
    const ids = items.map((li) => li.querySelector('a[href^="#source-"]')!.getAttribute('href'));
    expect(ids).toEqual(['#source-1', '#source-2', '#source-3', '#source-4', '#source-5']);
    expect(within(items[0]).getByText('13 days', { selector: '[aria-hidden="true"]' })).toBeInTheDocument();
  });

  it('carries the caveat note and four case cards labelled as allegations', () => {
    render(<Evidence />);
    expect(screen.getByText('Most figures come from DAM vendors’ own surveys. Treat them as direction, not precision.')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Rights failures are being caught by outsiders, and AI is making them worse.' })).toBeInTheDocument();
    const cases = screen.getByRole('list', { name: 'Allegations as reported' });
    expect(within(cases).getAllByRole('listitem').map((li) => li.querySelector('h4')!.textContent)).toEqual(['Jockey', 'Clairol', 'Rainbow Shops', 'RomperJack']);
  });
});

describe('LawBand', () => {
  it('is its own ink section with a red date heading and the Article 50 text', () => {
    const { container } = render(<LawBand />);
    const section = container.querySelector('section#law')!;
    expect(section).toHaveClass('band-ink');
    const h = screen.getByRole('heading', { name: '2 August 2026.' });
    expect(h).toHaveClass('text-accent');
    expect(section).toHaveTextContent('EU AI Act Article 50 now requires AI “deep fakes”');
    expect(section.querySelector('a[href="#source-10"]')).not.toBeNull();
  });
});
