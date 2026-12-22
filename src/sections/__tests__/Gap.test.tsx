import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect } from 'vitest';
import { Gap } from '../Gap';

describe('Gap', () => {
  it('lists the six brief tools in order', () => {
    render(<Gap />);
    expect(screen.getAllByRole('radio').map((r) => r.textContent)).toEqual([
      'Hyland ECE and Agent Mesh', 'Adobe AEM Assets', 'Bynder · Aprimo', 'Snowflake Cortex', 'DocuSign Agreement Manager', 'CreativeX · Vidmob',
    ]);
  });

  it('selecting a tool shows Strong at / Falls short with its source', async () => {
    const user = userEvent.setup();
    render(<Gap />);
    await user.click(screen.getByRole('radio', { name: 'Snowflake Cortex' }));
    expect(screen.getByRole('radio', { name: 'Snowflake Cortex' })).toHaveAttribute('aria-checked', 'true');
    const panel = screen.getByRole('region', { name: 'Snowflake Cortex' });
    expect(panel).toHaveTextContent('Strong at');
    expect(panel).toHaveTextContent('Multimodal AI and a managed MCP server.');
    expect(panel).toHaveTextContent('Falls short');
    expect(panel).toHaveTextContent('Building blocks, with no model of what an asset is allowed to do.');
    expect(panel.querySelector('a[href="#source-13"]')).not.toBeNull();
  });

  it('Hyland card notes general availability since June 2026', () => {
    render(<Gap />);
    expect(screen.getByRole('region', { name: 'Hyland ECE and Agent Mesh' })).toHaveTextContent('Generally available since June 2026');
  });

  it('arrow keys move the selection', async () => {
    const user = userEvent.setup();
    render(<Gap />);
    screen.getByRole('radio', { name: 'Hyland ECE and Agent Mesh' }).focus();
    await user.keyboard('{ArrowRight}');
    expect(screen.getByRole('radio', { name: 'Adobe AEM Assets' })).toHaveAttribute('aria-checked', 'true');
  });

  it('shows the gap callout verbatim', () => {
    render(<Gap />);
    expect(screen.getByText('The gap: an apparel ontology that connects contract, asset, rendition, market, channel and AI edit, and acts on it at the CDN. The pieces exist. Nobody has joined them.')).toBeInTheDocument();
  });

  it('build-vs-buy card scores on the posting criteria with recommendation and open decision', () => {
    render(<Gap />);
    const card = screen.getByRole('region', { name: 'Build or buy' });
    for (const c of ['Value', 'Feasibility', 'Effort', 'Risk']) expect(within(card).getAllByText(c).length).toBeGreaterThan(0);
    expect(card).toHaveTextContent('Recommended');
    expect(card).toHaveTextContent('Extend Nuxeo with Hyland ECE (apparel ontology) and orchestrate with Agent Mesh or in-house.');
    expect(card).toHaveTextContent('Not recommended');
    expect(card).toHaveTextContent('Open decision for Day 60 feasibility');
  });
});

describe('Gap focus', () => {
  it('the selected card uses no outline utility and no shadow', () => {
    render(<Gap />);
    const selected = screen.getByRole('radio', { checked: true });
    expect(selected.className).not.toMatch(/\boutline(-\S+)?\b|shadow/);
  });
});
