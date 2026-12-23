// User feedback after testing the layers section (2026-12-22).
import { render, screen, waitFor, fireEvent, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, afterEach } from 'vitest';
import { media } from '@/test/setup';
import * as content from '@/content';
import * as engine from '@/demo/engine';
import { Layer } from '@/sections/Layer';
import { Hero } from '@/sections/Hero';
import { TryIt } from '@/sections/TryIt';
import { Gap } from '@/sections/Gap';

afterEach(() => { media.reducedMotion = false; });

describe('explode is a toggle', () => {
  it('is a switch that reflects and changes the exploded state', async () => {
    const user = userEvent.setup();
    render(<Layer />);
    const sw = screen.getByRole('switch', { name: 'Exploded view' });
    const stack = screen.getByTestId('layer-stack');
    await waitFor(() => expect(sw).toHaveAttribute('aria-checked', 'true'));
    expect(stack).toHaveAttribute('data-exploded', 'true');
    await user.click(sw);
    expect(sw).toHaveAttribute('aria-checked', 'false');
    expect(stack).toHaveAttribute('data-exploded', 'false');
    await user.click(sw);
    expect(sw).toHaveAttribute('aria-checked', 'true');
    expect(stack).toHaveAttribute('data-exploded', 'true');
  });
});

describe('each description traces to its slab', () => {
  it('descriptions carry the layer number and title', () => {
    render(<Layer />);
    for (const l of content.layers) {
      const label = document.querySelector(`[data-layer-label="${l.id}"]`)!;
      expect(label.textContent).toContain(String(l.id));
      expect(label.textContent).toContain(l.title);
    }
  });

  it('hovering or focusing a slab links its description, and the reverse', async () => {
    render(<Layer />);
    const slab = document.querySelector<HTMLButtonElement>('[data-layer="3"]')!;
    const label = document.querySelector<HTMLElement>('[data-layer-label="3"]')!;
    fireEvent.mouseEnter(slab);
    expect(label).toHaveAttribute('data-linked', 'true');
    expect(slab).toHaveAttribute('data-linked', 'true');
    fireEvent.mouseLeave(slab);
    expect(label).toHaveAttribute('data-linked', 'false');
    fireEvent.mouseEnter(label);
    expect(slab).toHaveAttribute('data-linked', 'true');
    slab.focus();
    fireEvent.focus(slab);
    expect(label).toHaveAttribute('data-linked', 'true');
  });

  it('clicking a description opens that layer', async () => {
    const user = userEvent.setup();
    render(<Layer />);
    await user.click(document.querySelector<HTMLElement>('[data-layer-label="5"]')!);
    expect(await screen.findByRole('dialog', { name: 'Context: Hyland ECE ontology' })).toBeInTheDocument();
  });
});

describe('copy: CDN only, no assumed customer stack', () => {
  const all = JSON.stringify(content) + JSON.stringify(engine);
  it('never names Scene7', () => {
    expect(all).not.toMatch(/Scene ?7/i);
  });
  it('never names AWS, Kafka or Kubernetes', () => {
    expect(all).not.toMatch(/\bAWS\b|Kafka|Kubernetes/);
  });
  it('never names Apigee, Datadog, Databricks, Contentful or SFCC', () => {
    expect(all).not.toMatch(/Apigee|Datadog|Databricks|Contentful|SFCC/);
  });
  it('rendered hero, layer and demo say CDN, not Scene7', async () => {
    const user = userEvent.setup();
    const { container: a } = render(<Hero />);
    const { container: b } = render(<Layer />);
    const { container: c } = render(<TryIt />);
    await user.click(screen.getByRole('button', { name: 'Contract expires tomorrow' }));
    for (const el of [a, b, c]) expect(el.textContent).not.toMatch(/Scene ?7/i);
    expect(a.textContent).toContain('CDN');
  });
});

describe('orchestration legend', () => {
  it('sits in the gap section, just before build or buy, not in the layer section', () => {
    const { container: layer } = render(<Layer />);
    expect(within(layer).queryByRole('region', { name: 'Legend: who runs the agents' })).toBeNull();
    const { container } = render(<Gap />);
    const legend = within(container).getByRole('region', { name: 'Legend: who runs the agents' });
    const bvb = within(container).getByRole('region', { name: 'Build or buy' });
    expect(legend.compareDocumentPosition(bvb) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it('explains Agent Mesh and an in-house orchestrator side by side, with the Day 60 decision and a source', () => {
    render(<Gap />);
    const legend = screen.getByRole('region', { name: 'Legend: who runs the agents' });
    expect(legend).toHaveTextContent('Hyland Enterprise Agent Mesh');
    expect(legend).toHaveTextContent('In-house orchestrator');
    for (const h of ['What it is', 'Why it fits', 'Trade-off']) expect(legend.textContent!.split(h).length - 1).toBe(2);
    expect(legend).toHaveTextContent('Day 60');
    for (const name of ['Hyland Enterprise Agent Mesh', 'In-house orchestrator']) {
      expect(within(legend).getByRole('group', { name })).toHaveClass('border', 'border-ink');
    }
    expect(legend.querySelector('a[href="#source-11"]')).not.toBeNull();
  });
});

describe('build or buy', () => {
  it('has no "scored on the posting" line', () => {
    const { container } = render(<Gap />);
    expect(container.textContent).not.toMatch(/Scored on the posting/);
  });
});
