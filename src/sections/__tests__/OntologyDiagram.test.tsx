import { render, screen, act, within, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, afterEach, vi } from 'vitest';
import { media } from '@/test/setup';
import { ontologyBranches, ontologyEdges } from '@/content';
import { OntologyDiagram } from '../OntologyDiagram';

const panel = () => screen.getByRole('status');
const flush = () => act(async () => { await Promise.resolve(); await Promise.resolve(); });

describe('OntologyDiagram', () => {
  afterEach(() => { media.maxWidth768 = false; media.reducedMotion = false; vi.useRealTimers(); });

  it('every branch starts at the asset and every edge belongs to exactly one branch', () => {
    const owned = ontologyEdges.map((e) => ontologyBranches.filter((b) => {
      const chain = ['asset', ...b.nodes];
      return chain.some((n, i) => i > 0 && ((chain[i - 1] === e.from && n === e.to) || (chain[i - 1] === e.to && n === e.from)));
    }).length);
    expect(owned.every((n) => n === 1)).toBe(true);
    expect(ontologyBranches).toHaveLength(6);
  });

  it('starts on the rights branch, with the asset always described', () => {
    render(<OntologyDiagram />);
    expect(panel()).toHaveTextContent('Talent and rights');
    expect(panel()).toHaveTextContent('The approved image or video of record in the DAM.');
    expect(screen.getByTestId('edge-asset-talent')).toHaveAttribute('data-active', 'true');
    expect(screen.getByTestId('edge-asset-source')).toHaveAttribute('data-active', 'false');
  });

  it('plays through the branches on its own', async () => {
    vi.useFakeTimers();
    render(<OntologyDiagram />);
    await flush();
    expect(panel()).toHaveTextContent('Talent and rights');
    await act(async () => { vi.advanceTimersByTime(4600); });
    expect(panel()).toHaveTextContent(ontologyBranches[1].title);
    expect(screen.getByTestId('edge-asset-talent')).toHaveAttribute('data-active', 'false');
  });

  it('pause stops it, and the button says what it will do', async () => {
    vi.useFakeTimers();
    render(<OntologyDiagram />);
    await flush();
    act(() => screen.getByRole('button', { name: 'Pause animation' }).click());
    await act(async () => { vi.advanceTimersByTime(10000); });
    expect(panel()).toHaveTextContent('Talent and rights');
    expect(screen.getByRole('button', { name: 'Play animation' })).toBeInTheDocument();
  });

  it('loops: after the last branch it returns to the first', async () => {
    vi.useFakeTimers();
    render(<OntologyDiagram />);
    await flush();
    for (let i = 0; i < ontologyBranches.length; i++) await act(async () => { vi.advanceTimersByTime(4600); });
    expect(panel()).toHaveTextContent(ontologyBranches[0].title);
  });

  it('with reduced motion it does not advance until the visitor presses play', async () => {
    media.reducedMotion = true;
    vi.useFakeTimers();
    render(<OntologyDiagram />);
    await flush();
    await act(async () => { vi.advanceTimersByTime(10000); });
    expect(panel()).toHaveTextContent('Talent and rights');
    expect(screen.getByRole('button', { name: 'Play animation' })).toBeInTheDocument();
  });

  it('nothing in the diagram responds to hover, focus or click', async () => {
    vi.useFakeTimers();
    render(<OntologyDiagram />);
    await flush();
    const svg = screen.getByRole('img', { name: /^Ontology/ });
    expect(svg.querySelectorAll('[tabindex], [role="button"]')).toHaveLength(0);
    const product = [...svg.querySelectorAll('text')].find((t) => t.textContent === 'Product')!;
    fireEvent.mouseEnter(product.parentElement!);
    fireEvent.click(product.parentElement!);
    expect(panel()).toHaveTextContent('Talent and rights');
    await act(async () => { vi.advanceTimersByTime(4600); });
    expect(panel()).toHaveTextContent(ontologyBranches[1].title);
  });

  it('shows progress through the branches without clickable controls, only pause', () => {
    render(<OntologyDiagram />);
    const steps = within(screen.getByRole('list', { name: 'Branches' }));
    expect(steps.getAllByRole('listitem')).toHaveLength(6);
    expect(steps.queryAllByRole('button')).toHaveLength(0);
    expect(steps.getByText('Talent and rights').closest('li')).toHaveAttribute('aria-current', 'step');
    expect(screen.getAllByRole('button').map((b) => b.textContent)).toEqual(['Pause animation']);
  });
});
