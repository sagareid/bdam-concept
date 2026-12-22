import { render, screen, within, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, afterEach } from 'vitest';
import { media } from '@/test/setup';
import { Layer } from '../Layer';

const slabs = () => screen.getAllByRole('button', { name: /^Layer \d:/ });

describe('Layer stack', () => {
  afterEach(() => { media.reducedMotion = false; media.maxWidth768 = false; });

  it('renders seven slabs, top to bottom', () => {
    render(<Layer />);
    const s = slabs();
    expect(s).toHaveLength(7);
    expect(s[0]).toHaveAccessibleName(/^Layer 1: Human experience layer/);
    expect(s[6]).toHaveAccessibleName(/^Layer 7: Systems of record/);
  });

  it('explodes on first view, and the button toggles it', async () => {
    const user = userEvent.setup();
    render(<Layer />);
    const stack = screen.getByTestId('layer-stack');
    await waitFor(() => expect(stack).toHaveAttribute('data-exploded', 'true'));
    const btn = screen.getByRole('button', { name: 'Explode the layers' });
    await user.click(btn);
    expect(stack).toHaveAttribute('data-exploded', 'false');
    await user.click(btn);
    expect(stack).toHaveAttribute('data-exploded', 'true');
  });

  it('arrow keys move between slabs; Enter opens the panel; Esc closes and refocuses', async () => {
    const user = userEvent.setup();
    render(<Layer />);
    slabs()[0].focus();
    await user.keyboard('{ArrowDown}');
    expect(slabs()[1]).toHaveFocus();
    await user.keyboard('{Enter}');
    const panel = await screen.findByRole('dialog', { name: 'Agent orchestration' });
    for (const h of ['What it does', 'Components', 'What you can do here', 'Owner', 'Release']) {
      expect(within(panel).getByText(h)).toBeInTheDocument();
    }
    expect(panel).toHaveAttribute('data-variant', 'side');
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(slabs()[1]).toHaveFocus();
  });

  it('opens as a bottom sheet on narrow screens', async () => {
    media.maxWidth768 = true;
    const user = userEvent.setup();
    render(<Layer />);
    await user.click(slabs()[0]);
    expect(await screen.findByRole('dialog', { name: 'Human experience layer' })).toHaveAttribute('data-variant', 'sheet');
  });

  it('layer 6 panel shows the API and MCP rule', async () => {
    const user = userEvent.setup();
    render(<Layer />);
    await user.click(slabs()[5]);
    expect(await screen.findByText('APIs for anything that must be predictable. MCP for agent reasoning.')).toBeInTheDocument();
  });

  it('reduced motion shows a flat list with no transforms', () => {
    media.reducedMotion = true;
    render(<Layer />);
    const stack = screen.getByTestId('layer-stack');
    expect(stack).toHaveAttribute('data-flat', 'true');
    for (const s of slabs()) expect(s.getAttribute('style') ?? '').not.toMatch(/transform/);
  });

  it('shows the observability rail and the caption', () => {
    render(<Layer />);
    expect(screen.getByText('Observability: Datadog / Hyland Control Tower. Every agent run, tool call and approval is logged.')).toBeInTheDocument();
    expect(screen.getByText('Hyland’s industry ontologies don’t cover retail, so the apparel model is ours to define. Hyland runs it, bDAM owns it.')).toBeInTheDocument();
  });
});

describe('Trace a workflow', () => {
  it('has four workflows; choosing one lists numbered steps and lights its slabs', async () => {
    const user = userEvent.setup();
    render(<Layer />);
    const group = screen.getByRole('group', { name: 'Workflows' });
    expect(within(group).getAllByRole('button').map((b) => b.textContent)).toEqual([
      'A contract expires', 'A marketer searches', 'An agency uploads', 'Brand assets found on SharePoint',
    ]);
    await user.click(within(group).getByRole('button', { name: 'A contract expires' }));
    expect(within(group).getByRole('button', { name: 'A contract expires' })).toHaveAttribute('aria-pressed', 'true');
    const steps = within(screen.getByRole('list', { name: 'Workflow steps' })).getAllByRole('listitem');
    expect(steps).toHaveLength(6);
    expect(steps[0]).toHaveTextContent('DocuSign term');
    const lit = () => slabs().filter((s) => s.getAttribute('data-active') === 'true').map((s) => s.getAttribute('data-layer')).sort();
    await waitFor(() => expect(lit()).toEqual(['1', '3', '4', '5', '6', '7']), { timeout: 4000 });
    expect(slabs()[1]).toHaveAttribute('data-active', 'false');
  });
});
