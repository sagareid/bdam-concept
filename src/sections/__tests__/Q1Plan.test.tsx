import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect } from 'vitest';
import { layers } from '@/content';
import { Q1Plan } from '../Q1Plan';

describe('Q1 plan', () => {
  it('is the q1 stone band with the brief headline', () => {
    const { container } = render(<Q1Plan />);
    expect(container.querySelector('section#q1')).toHaveClass('band-stone');
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('What should Q1 look like?');
  });

  it('six numbered cards, each tagged Q1, in the agreed order', () => {
    render(<Q1Plan />);
    const cards = within(screen.getByRole('list', { name: 'Ships in Q1' })).getAllByRole('listitem', { name: /./ });
    expect(cards.map((c) => c.getAttribute('aria-label'))).toEqual([
      'Baseline', 'Understand the tech stack and build the apparel ontology', 'Rights and validity as structured feeds',
      'SharePoint connectors', 'Simpler uploads for librarians', 'Faster search, with metrics',
    ]);
    cards.forEach((c, i) => {
      expect(within(c).getByText('Q1')).toBeInTheDocument();
      expect(c.querySelector('[data-n]')).toHaveTextContent(String(i + 1));
    });
    expect(cards[2].textContent).not.toMatch(/Nuxeo/);
    expect(cards[3].textContent).toMatch(/policy and approval/);
  });

  it('all six cards open to a user story with three acceptance criteria each', async () => {
    const user = userEvent.setup();
    render(<Q1Plan />);
    const cards = within(screen.getByRole('list', { name: 'Ships in Q1' })).getAllByRole('listitem', { name: /./ });
    const stories = cards.map((c) => c.querySelector('details'));
    expect(stories.map(Boolean)).toEqual(Array(6).fill(true));
    const who = ['bDAM product lead', 'DAM librarian', 'regional marketer', 'DAM librarian', 'agency producer', 'e-commerce content specialist'];
    for (const [i, d] of stories.entries()) {
      expect(d!.open).toBe(false);
      await user.click(within(d!).getByText('User story'));
      expect(d!.open).toBe(true);
      expect(d!.querySelector('[data-story]')!.textContent).toMatch(new RegExp(`^As an? ${who[i]}, I want .+, so that .+\\.$`));
      expect(within(within(d!).getByRole('list', { name: 'Acceptance criteria' })).getAllByRole('listitem')).toHaveLength(3);
    }
  });

  it('says the cards are building blocks and the full expiry loop is not a Q1 promise', () => {
    render(<Q1Plan />);
    const note = screen.getByRole('region', { name: 'Building blocks for the expiry loop' });
    expect(note).toHaveTextContent(/not a Q1 promise/);
    expect(note).toHaveTextContent('After Q1');
    expect(within(note).getAllByRole('listitem').length).toBeGreaterThanOrEqual(4);
    expect(screen.queryByText('The rights-expiry loop, end to end')).toBeNull();
  });

  it('every expiry loop step shows the layers it runs through, in order', () => {
    render(<Q1Plan />);
    const steps = within(screen.getByRole('list', { name: 'The end-to-end expiry loop' })).getAllByRole('listitem');
    const badges = (el: HTMLElement) => [...el.querySelectorAll('[data-ref]')].map((b) => b.textContent);
    expect(steps[0]).toHaveTextContent('Contract terms as structured feeds');
    expect(steps.map(badges)).toEqual([['7', '6', '5'], ['5'], ['3', '4'], ['2', '6', '1'], ['1']]);
    for (const s of steps) expect(within(s).getByText(badges(s).length > 1 ? 'Layers' : 'Layer')).toBeInTheDocument();
  });

  it('roadmap: workflow and first agents in R2, end-to-end expiry loop in R3 only', () => {
    render(<Q1Plan />);
    const [r1, r2, r3] = within(screen.getByRole('list', { name: 'Release roadmap' })).getAllByRole('listitem');
    expect(r1.textContent).not.toMatch(/expiry loop/i);
    expect(r2.textContent).not.toMatch(/expiry loop/i);
    for (const t of [/SharePoint-to-bDAM upload workflow/, /discovery/i, /ingestion/i, /decision agents.*guardians.*internal protocols and processes/i]) expect(r2.textContent).toMatch(t);
    for (const t of [/end-to-end rights-expiry loop/i, /brand check/i, /distribution/i, /performance/i]) expect(r3.textContent).toMatch(t);
    expect(JSON.stringify(layers) + r2.textContent).not.toMatch(/missing.feed/i);
    expect(layers.find((l) => l.id === 3)!.actions.join()).toMatch(/internal protocols and processes/);
    expect(layers.find((l) => l.id === 3)!.rule).toBe('Guardians check that the process is followed; layer 4 still makes the final rights and approval decision.');
    expect(layers.find((l) => l.id === 2)!.release).toMatch(/expiry loop in R3/);
    expect(layers.find((l) => l.id === 3)!.components.join()).not.toMatch(/first, after Q1/);
  });

  it('no contract rules strip; three-release roadmap, not-do and risks lists', () => {
    render(<Q1Plan />);
    expect(screen.queryByText(/^Signed DocuSign version is the record\./)).toBeNull();
    expect(screen.queryByRole('complementary', { name: 'Contract rules' })).toBeNull();
    expect(within(screen.getByRole('list', { name: 'Release roadmap' })).getAllByRole('listitem')).toHaveLength(3);
    expect(within(screen.getByRole('list', { name: 'What I’d deliberately not do' })).getAllByRole('listitem')).toHaveLength(4);
    expect(within(screen.getByRole('list', { name: 'Risks I’d manage' })).getAllByRole('listitem')).toHaveLength(4);
  });

  it('all six Q1 cards are the same size: none spans extra columns or rows', () => {
    render(<Q1Plan />);
    const cards = within(screen.getByRole('list', { name: 'Ships in Q1' })).getAllByRole('listitem', { name: /./ });
    for (const c of cards) {
      expect(c.className).not.toMatch(/col-span|row-span/);
      expect(c).toHaveClass('h-full');
    }
  });

  it('explains creative intelligence right under the not-do list', () => {
    render(<Q1Plan />);
    const list = screen.getByRole('list', { name: 'What I’d deliberately not do' });
    const legend = screen.getByRole('note', { name: 'What creative intelligence means' });
    expect(list.compareDocumentPosition(legend) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(legend).toHaveTextContent(/performance/i);
    expect(legend).toHaveTextContent(/creative asset/i);
  });
});
