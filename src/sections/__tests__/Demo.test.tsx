import { render, screen, within, waitFor } from '@testing-library/react';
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

describe('Demo: brief additions', () => {
  it('is tagged synthetic and offers the four brief chips', () => {
    render(<TryIt />);
    expect(screen.getByText('Synthetic demo data')).toBeInTheDocument();
    const group = within(screen.getByRole('group', { name: 'Suggested requests' }));
    expect(group.getAllByRole('button').map((b) => b.textContent)).toEqual([
      'Black high-rise legging, Germany, Instagram, next month', 'Assets edited with generative AI', 'Contract expires tomorrow', 'Brand assets found on SharePoint',
    ]);
  });

  it('details explain "Why this result?" as a path', () => {
    render(<TryIt />);
    const why = within(details().getByRole('list', { name: 'Why this result?' }));
    expect(why.getAllByRole('listitem').length).toBeGreaterThanOrEqual(3);
  });
});

describe('Demo: contract expires tomorrow', () => {
  const open = async () => {
    const user = userEvent.setup();
    render(<TryIt />);
    await user.click(screen.getByRole('button', { name: 'Contract expires tomorrow' }));
    return user;
  };
  const view = () => within(screen.getByRole('region', { name: 'Contract expires tomorrow' }));

  it('shows three affected assets, the policy and a countdown', async () => {
    await open();
    expect(view().getAllByRole('listitem', { name: /^Asset/ })).toHaveLength(3);
    expect(view().getByText('Hard expiry, pre-approved by Legal')).toBeInTheDocument();
    expect(view().getByTestId('countdown')).toHaveTextContent('23:59:59');
  });

  it('running the expiry completes unpublish, purge and notify, then Restore works', async () => {
    const user = await open();
    expect(view().getByRole('button', { name: 'Restore' })).toBeDisabled();
    await user.click(view().getByRole('button', { name: 'Run the expiry now' }));
    const steps = view().getAllByRole('listitem', { name: /^(Unpublish from the CDN|Cache purge|Owners notified)/ });
    for (const s of steps) await waitFor(() => expect(s).toHaveAttribute('data-state', 'done'), { timeout: 3000 });
    expect(view().getByRole('button', { name: 'Restore' })).toBeEnabled();
    await user.click(view().getByRole('button', { name: 'Restore' }));
    expect(view().getByText(/Restored/)).toBeInTheDocument();
  });

  it('the ambiguous asset goes to an approval card; each decision says what happens', async () => {
    const user = await open();
    const card = within(view().getByRole('group', { name: 'Approval needed' }));
    await user.click(card.getByRole('button', { name: 'Approve' }));
    expect(card.getByRole('status')).toHaveTextContent(/Approved/);
    await user.click(card.getByRole('button', { name: 'Keep live' }));
    expect(card.getByRole('status')).toHaveTextContent(/Kept live/);
    await user.click(card.getByRole('button', { name: 'Escalate' }));
    expect(card.getByRole('status')).toHaveTextContent(/Escalated/);
  });

  it('switching away and back resets the run', async () => {
    const user = await open();
    await user.click(view().getByRole('button', { name: 'Run the expiry now' }));
    await user.click(screen.getByRole('button', { name: 'Assets edited with generative AI' }));
    await user.click(screen.getByRole('button', { name: 'Contract expires tomorrow' }));
    expect(view().getByTestId('countdown')).toHaveTextContent('23:59:59');
    expect(view().getByRole('button', { name: 'Restore' })).toBeDisabled();
  });
});

describe('Demo: brand assets on SharePoint', () => {
  it('lists five ungoverned files; Move to bDAM shows metadata and lowers the leakage count', async () => {
    const user = userEvent.setup();
    render(<TryIt />);
    await user.click(screen.getByRole('button', { name: 'Brand assets found on SharePoint' }));
    const view = within(screen.getByRole('region', { name: 'Brand assets found on SharePoint' }));
    expect(view.getAllByText('Not governed')).toHaveLength(5);
    expect(view.getByTestId('leakage')).toHaveTextContent('5');
    await user.click(view.getAllByRole('button', { name: /^Move to bDAM/ })[0]);
    expect(view.getByTestId('leakage')).toHaveTextContent('4');
    expect(view.getByText('High-rise yoga legging')).toBeInTheDocument();
    expect(view.getAllByText('Not governed')).toHaveLength(4);
  });
});
