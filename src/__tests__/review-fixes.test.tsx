// Regression tests for the whole-branch review findings (2026-12-22).
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { render, screen, within, act, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, afterEach, vi } from 'vitest';
import { media } from '@/test/setup';
import { Layer } from '@/sections/Layer';
import { TryIt } from '@/sections/TryIt';
import { Benefits } from '@/sections/Benefits';
import { WhyMe } from '@/sections/WhyMe';
import { Q1Plan } from '@/sections/Q1Plan';
import { CountUp } from '@/components/CountUp';

const read = (p: string) => readFileSync(join(__dirname, '..', p), 'utf8');

afterEach(() => { media.reducedMotion = false; media.maxWidth768 = false; vi.useRealTimers(); });

describe('trace is sequenced', () => {
  it('lights one step at a time, then all', async () => {
    vi.useFakeTimers();
    render(<Layer />);
    await act(async () => { fireEvent.click(screen.getByRole('button', { name: 'A contract expires' })); });
    const steps = () => within(screen.getByRole('list', { name: 'Workflow steps' })).getAllByRole('listitem');
    const on = () => steps().filter((s) => s.getAttribute('data-on') === 'true').length;
    expect(on()).toBe(1);
    const lit = () => document.querySelectorAll('[data-layer][data-active="true"]').length;
    expect(lit()).toBe(1);
    await act(async () => { vi.advanceTimersByTime(700); });
    expect(on()).toBe(2);
    await act(async () => { vi.advanceTimersByTime(5000); });
    expect(on()).toBe(6);
    expect(lit()).toBe(6);
  });

  it('under reduced motion shows every step at once', async () => {
    media.reducedMotion = true;
    const user = userEvent.setup();
    render(<Layer />);
    await user.click(screen.getByRole('button', { name: 'A contract expires' }));
    const steps = within(screen.getByRole('list', { name: 'Workflow steps' })).getAllByRole('listitem');
    expect(steps.every((s) => s.getAttribute('data-on') === 'true')).toBe(true);
  });
});

describe('layer stack controls', () => {
  it('no explode button when the stack is flat (reduced motion)', () => {
    media.reducedMotion = true;
    render(<Layer />);
    expect(screen.queryByRole('button', { name: 'Explode the layers' })).toBeNull();
  });

  it('the explode button keeps one label and toggles aria-pressed', async () => {
    const user = userEvent.setup();
    render(<Layer />);
    const btn = screen.getByRole('button', { name: 'Explode the layers' });
    await waitFor(() => expect(btn).toHaveAttribute('aria-pressed', 'true'));
    const before = btn.getAttribute('aria-pressed');
    await user.click(btn);
    expect(screen.getByRole('button', { name: 'Explode the layers' }).getAttribute('aria-pressed')).not.toBe(before);
  });

  it('the side panel is full height; only the bottom sheet is capped', async () => {
    const user = userEvent.setup();
    render(<Layer />);
    await user.click(screen.getAllByRole('button', { name: /^Layer 1:/ })[0]);
    const panel = await screen.findByRole('dialog');
    expect(panel.className).not.toMatch(/(^|\s)max-h-\[85dvh\]/);
    expect(panel.className).toMatch(/data-\[side=bottom\]:max-h-\[85dvh\]/);
  });
});

describe('stack CSS breakpoints match the lg grid', () => {
  it('3D and rail rules start at 64rem, and side labels are clamped', () => {
    const css = read('styles/globals.css');
    const block = css.slice(css.indexOf('Section 6: the seven-layer stack'), css.indexOf('@media print'));
    expect(block).not.toMatch(/62rem/);
    expect(block).toMatch(/min-width: 64rem/);
    expect(block).toMatch(/\.lstack-side[^}]*-webkit-line-clamp/);
  });
});

describe('dark mode overlays and strips', () => {
  it('overlays use a fixed black scrim, not the ink token', () => {
    for (const f of ['components/ui/sheet.tsx', 'components/ui/dialog.tsx']) {
      expect(read(f), f).not.toMatch(/color-mix\(in_oklab,var\(--color-ink\)_35%/);
    }
  });

  it('no non-existent colour classes', () => {
    for (const f of ['components/ui/sheet.tsx', 'components/ui/dialog.tsx']) expect(read(f), f).not.toMatch(/graphite-foreground/);
  });

  it('the contract rules strip has an edge so it shows on dark stone', () => {
    render(<Q1Plan />);
    expect(screen.getByRole('complementary', { name: 'Contract rules' })).toHaveClass('border');
  });
});

describe('accent never sits on a dark-mode panel (2.96:1)', () => {
  const offenders = (root: HTMLElement) => [...root.querySelectorAll('.text-accent, .stat-num')].filter((el) => el.closest('.card, .sheet, .bg-panel'));
  it('benefits, why me and the SharePoint view', async () => {
    const { container: a } = render(<Benefits />);
    expect(offenders(a)).toHaveLength(0);
    const { container: b } = render(<WhyMe />);
    expect(offenders(b)).toHaveLength(0);
    const user = userEvent.setup();
    const { container: c } = render(<TryIt />);
    await user.click(screen.getByRole('button', { name: 'Brand assets found on SharePoint' }));
    await user.click(screen.getByRole('button', { name: 'Contract expires tomorrow' }));
    expect(offenders(c)).toHaveLength(0);
  });
});

describe('expiry run and restore stay consistent', () => {
  it('a second run and a restore do not let old timers flip steps back', async () => {
    vi.useFakeTimers();
    render(<TryIt />);
    await act(async () => { fireEvent.click(screen.getByRole('button', { name: 'Contract expires tomorrow' })); });
    const v = () => within(screen.getByRole('region', { name: 'Contract expires tomorrow' }));
    await act(async () => { fireEvent.click(v().getByRole('button', { name: 'Run the expiry now' })); });
    expect(v().getByRole('button', { name: 'Run the expiry now' })).toBeDisabled();
    await act(async () => { vi.advanceTimersByTime(2000); });
    await act(async () => { fireEvent.click(v().getByRole('button', { name: 'Restore' })); });
    await act(async () => { vi.advanceTimersByTime(3000); });
    for (const s of v().getAllByRole('listitem', { name: /^(Unpublish in Scene7|CDN purge|Owners notified)/ })) expect(s).toHaveAttribute('data-state', 'waiting');
    expect(v().getByText(/Restored/)).toBeInTheDocument();
  });
});

describe('count-up ranges', () => {
  it('a range counts its upper value up from its lower one, never "15–3%"', async () => {
    vi.useFakeTimers();
    const { container } = render(<CountUp from={15} value={20} prefix="15–" suffix="%" />);
    const shown = container.querySelector('[aria-hidden="true"]')!;
    expect(shown.textContent).toBe('15–15%');
  });
});
