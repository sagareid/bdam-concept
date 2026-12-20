import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect } from 'vitest';
import { TryIt } from '../TryIt';

const results = () => within(screen.getByRole('list', { name: 'Results' }));
const matrix = () => within(screen.getByRole('group', { name: 'Brand fit against performance' }));
const details = () => within(screen.getByRole('region', { name: 'Asset details' }));
const dots = () => matrix().getAllByRole('button');

describe('Try it demo', () => {
  it('chip shows tiles with status badges and hides blocked ones', async () => {
    const user = userEvent.setup();
    render(<TryIt />);
    await user.click(screen.getByRole('button', { name: 'Assets edited with generative AI' }));
    expect(results().getAllByRole('button').length).toBeGreaterThan(0);
    expect(results().getAllByText('Needs review').length).toBeGreaterThan(0);
    expect(results().queryByText('Blocked')).toBeNull();
  });

  it('compare toggle brings blocked assets back into the results', async () => {
    const user = userEvent.setup();
    render(<TryIt />);
    const before = results().getAllByRole('button').length;
    await user.click(screen.getByRole('switch', { name: 'Compare with a plain search' }));
    expect(results().getAllByRole('button').length).toBeGreaterThan(before);
    expect(results().getByText('Contract expired 14 Dec')).toBeInTheDocument();
  });

  it('the matrix shows every matching asset as a dot in its status colour, blocked included', () => {
    render(<TryIt />);
    expect(dots()).toHaveLength(7);
    const byStatus = (s: string) => dots().filter((d) => d.dataset.status === s).length;
    expect(byStatus('blocked')).toBe(3);
    expect(byStatus('cleared') + byStatus('review')).toBe(4);
    for (const q of ['Scale', 'Rework', 'Investigate: should guidelines change?', 'Retire']) expect(matrix().getByText(q)).toBeInTheDocument();
  });

  it('starts with the best pick selected and its details beside the matrix', () => {
    render(<TryIt />);
    const first = results().getAllByRole('button')[0];
    expect(first).toHaveAttribute('aria-pressed', 'true');
    expect(within(first).getByText('Best pick')).toBeInTheDocument();
    expect(details().getByText(/^Best pick/)).toBeInTheDocument();
  });

  it('clicking a tile selects its dot and shows its details, with no pop-up', async () => {
    const user = userEvent.setup();
    render(<TryIt />);
    const tile = results().getAllByRole('button')[1];
    await user.click(tile);
    expect(tile).toHaveAttribute('aria-pressed', 'true');
    const dot = dots().find((d) => d.getAttribute('aria-pressed') === 'true')!;
    expect(dot.getAttribute('aria-label')).toContain(tile.getAttribute('data-title')!);
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(details().getByRole('heading', { name: tile.getAttribute('data-title')! })).toBeInTheDocument();
  });

  it('clicking a red dot explains why that asset is blocked', async () => {
    const user = userEvent.setup();
    render(<TryIt />);
    await user.click(dots().find((d) => d.dataset.status === 'blocked' && /mat flow/.test(d.getAttribute('aria-label')!))!);
    expect(details().getByText('Blocked')).toBeInTheDocument();
    expect(details().getByText(/can’t be used/)).toBeInTheDocument();
    const checks = within(details().getByRole('list', { name: 'Checks' }));
    expect(checks.getByText('Contract in date')).toBeInTheDocument();
    expect(checks.getAllByText('Fail').length).toBeGreaterThan(0);
    expect(details().getAllByText(/14 Dec 2026/).length).toBeGreaterThan(0);
  });

  it('details show the quadrant, fit and performance', async () => {
    const user = userEvent.setup();
    render(<TryIt />);
    await user.click(dots().find((d) => /flat lay/.test(d.getAttribute('aria-label')!))!);
    expect(details().getByText('Rework')).toBeInTheDocument();
    expect(details().getByText(/Brand fit 74/)).toBeInTheDocument();
    expect(details().getByText(/Performance 30/)).toBeInTheDocument();
  });
});

describe('Demo chips styling', () => {
  it('suggestion chips do not take ink-band button colours', () => {
    render(<TryIt />);
    for (const chip of screen.getAllByRole('button', { pressed: false }).filter((b) => b.closest('[aria-label="Suggested requests"]'))) {
      expect(chip).not.toHaveClass('btn-on-band');
      expect(chip).toHaveClass('text-ink');
    }
  });
});

describe('Demo explains itself', () => {
  it('shows how the search read the request and what it did', async () => {
    const user = userEvent.setup();
    render(<TryIt />);
    await user.click(screen.getByRole('button', { name: /Black high-rise legging/ }));
    const steps = within(screen.getByRole('list', { name: 'How the search worked' }));
    expect(steps.getByText('Germany, in the EMEA region')).toBeInTheDocument();
    expect(steps.getByText(/Found 7 matching assets/)).toBeInTheDocument();
    expect(steps.getByText(/3 blocked/)).toBeInTheDocument();
    expect(steps.getByText(/Contract expired 14 Dec/)).toBeInTheDocument();
  });

  it('explains the three statuses', () => {
    render(<TryIt />);
    const legend = within(screen.getByRole('list', { name: 'What the statuses mean' }));
    expect(legend.getByText(/Ready to use/)).toBeInTheDocument();
    expect(legend.getByText(/a person checks it first/i)).toBeInTheDocument();
    expect(legend.getByText(/would break a contract/)).toBeInTheDocument();
  });
});
