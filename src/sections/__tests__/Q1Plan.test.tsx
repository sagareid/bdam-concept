import { render, screen, within } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Q1Plan } from '../Q1Plan';

describe('Q1 plan', () => {
  it('is the q1 stone band with the brief headline', () => {
    const { container } = render(<Q1Plan />);
    expect(container.querySelector('section#q1')).toHaveClass('band-stone');
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('What I’d ship in my first quarter, on Nuxeo as it is today.');
  });

  it('five cards, each tagged Q1, in brief order', () => {
    render(<Q1Plan />);
    const cards = within(screen.getByRole('list', { name: 'Ships in Q1' })).getAllByRole('listitem', { name: /./ });
    expect(cards.map((c) => c.getAttribute('aria-label'))).toEqual([
      'Rights as required, structured fields', 'The rights-expiry loop, end to end', 'A lighter upload', 'Search that shows status', 'Baselines for every metric',
    ]);
    for (const c of cards) expect(within(c).getByText('Q1')).toBeInTheDocument();
  });

  it('contract rules strip, three-release roadmap, not-do and risks lists', () => {
    render(<Q1Plan />);
    expect(screen.getByText(/^Signed DocuSign version is the record\./)).toBeInTheDocument();
    expect(within(screen.getByRole('list', { name: 'Release roadmap' })).getAllByRole('listitem')).toHaveLength(3);
    expect(within(screen.getByRole('list', { name: 'What I’d deliberately not do' })).getAllByRole('listitem')).toHaveLength(4);
    expect(within(screen.getByRole('list', { name: 'Risks I’d manage' })).getAllByRole('listitem')).toHaveLength(4);
  });
});
