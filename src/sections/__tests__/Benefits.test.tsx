import { render, screen, within } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Benefits } from '../Benefits';

describe('Benefits', () => {
  it('seven metrics from the posting, each with Today and How a pilot proves it', () => {
    render(<Benefits />);
    const table = screen.getByRole('table', { name: 'Benefits by metric' });
    expect(within(table).getAllByRole('columnheader').map((h) => h.textContent)).toEqual(['Metric', 'Today', 'How a pilot proves it']);
    const rows = within(table).getAllByRole('row').slice(1);
    expect(rows.map((r) => within(r).getByRole('rowheader').textContent)).toEqual([
      'Adoption', 'Search success', 'Time to find an asset', 'Reuse', 'Metadata quality', 'Workflow completion', 'Platform reliability',
    ]);
    expect(rows[6]).toHaveTextContent('Agent run success rate');
  });

  it('invents no results: no percentages in the benefits', () => {
    render(<Benefits />);
    expect(screen.getByRole('table', { name: 'Benefits by metric' }).textContent).not.toMatch(/%|\d+ ?x\b/);
  });

  it('three guardrail metrics, wrong-clear targeting zero', () => {
    render(<Benefits />);
    const g = within(screen.getByRole('list', { name: 'Guardrail metrics' }));
    const items = g.getAllByRole('listitem');
    expect(items.map((i) => i.querySelector('h4')!.textContent)).toEqual(['Wrong-clear rate', 'Wrong-block rate', 'SharePoint leakage']);
    expect(items[0]).toHaveTextContent('Target zero');
    expect(items[2]).toHaveTextContent('Trending down');
  });

  it('every guardrail is highlighted the same way, not just the first', () => {
    render(<Benefits />);
    const items = within(screen.getByRole('list', { name: 'Guardrail metrics' })).getAllByRole('listitem');
    for (const i of items) expect(i).toHaveClass('card-alert');
    expect(new Set(items.map((i) => i.className)).size).toBe(1);
  });
});
