import { render, screen, within } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Hero } from '../Hero';

describe('Hero', () => {
  it('shows the context line once, above the headline', () => {
    const { container } = render(<Hero />);
    const ctx = screen.getAllByText('A product concept for the Senior Product Manager, Brand DAM role');
    expect(ctx).toHaveLength(1);
    const h1 = screen.getByRole('heading', { level: 1 });
    expect(ctx[0].compareDocumentPosition(h1) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(container.querySelector('section')).toHaveClass('band-ink');
  });

  it('carries the brief headline, subhead and two pill links', () => {
    render(<Hero />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Find the right asset. Know you’re allowed to use it.');
    expect(screen.getByText(/^An agentic layer on the brand DAM, built on the Hyland platform bDAM already runs on\./)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'See the problem' })).toHaveAttribute('href', '#day');
    expect(screen.getByRole('link', { name: 'Explore the layers' })).toHaveAttribute('href', '#layer');
  });

  it('lists the four tags in brief order', () => {
    render(<Hero />);
    const list = screen.getByRole('list', { name: 'What the layer covers' });
    expect(within(list).getAllByRole('listitem').map((li) => li.textContent)).toEqual([
      'Rights and AI provenance', 'Findability', 'Agentic workflows', 'Human approval where it matters',
    ]);
  });

  it('graph shows contract, assets, market and the Scene7 unpublish', () => {
    render(<Hero />);
    const graph = screen.getByRole('img', { name: /DocuSign/ });
    for (const t of ['Contract (DocuSign)', 'Asset A', 'Asset B', 'Market', 'Scene7', 'Cleared to 31 Mar', 'Contract expired', 'Unpublished · CDN purged']) {
      expect(within(graph).getByText(t)).toBeInTheDocument();
    }
  });
});
