import { render, screen, within, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, afterEach } from 'vitest';
import { media } from '@/test/setup';
import { WhyMe } from '../WhyMe';

describe('Why me', () => {
  afterEach(() => { media.reducedMotion = false; });

  it('uses the new headline and lede', () => {
    render(<WhyMe />);
    expect(screen.getByRole('heading', { level: 2, name: 'Why I’m the right person to build this.' })).toBeInTheDocument();
    expect(screen.getByText(/I’ve worked in each of them, and in marketing transformation, which is the blend a platform like this needs\./)).toBeInTheDocument();
  });

  it('shows four pillars in order, each with a role and three points', () => {
    render(<WhyMe />);
    const list = screen.getByRole('list', { name: 'Four pillars' });
    const cards = within(list).getAllByRole('listitem').filter((li) => li.parentElement === list);
    expect(cards.map((c) => within(c).getByRole('heading', { level: 3 }).textContent)).toEqual(
      ['Product management', 'Marketing transformation', 'Data science and AI', 'Engineering'],
    );
    for (const c of cards) expect(within(c).getAllByRole('listitem')).toHaveLength(3);
    expect(within(cards[0]).getByText(/Accenture Strategy & Consulting \(July 2024–present\)/)).toBeInTheDocument();
    expect(within(cards[2]).getByText(/multimodal search, the core of this concept/)).toBeInTheDocument();
    expect(within(cards[3]).getByText(/Drishti Works \(Nov 2017–Jan 2021\)/)).toBeInTheDocument();
  });

  it('shows four results as count-up stats with their caption', () => {
    render(<WhyMe />);
    const stats = within(screen.getByRole('list', { name: 'Results' }));
    for (const v of ['15–20%', '+8%', '+3%', '7 years']) expect(stats.getByText(v, { selector: '.sr-only' })).toBeInTheDocument();
    expect(stats.getByText(/programmes reaching 1M users/)).toBeInTheDocument();
    expect(screen.getByText(/Results as reported on projects I led or contributed to\. Champion of the Quarter, Accenture \(2026\)\. MBA \(PGPEM\), IIM Bangalore \(2023–25\)\./)).toBeInTheDocument();
  });

  it('has the blend callout and no gap or weakness card', () => {
    render(<WhyMe />);
    expect(screen.getByText(/I can talk model accuracy with data scientists/)).toBeInTheDocument();
    expect(screen.queryByText(/The gap, and how I'd close it/)).toBeNull();
    expect(screen.queryByText(/haven't owned/)).toBeNull();
  });

  it('lists eight needs; opening one shows the skill, where shown and what it means for bDAM', async () => {
    const user = userEvent.setup();
    render(<WhyMe />);
    const list = screen.getByRole('list', { name: 'What the role needs' });
    expect(within(list).getAllByRole('button')).toHaveLength(8);
    const btn = within(list).getByRole('button', { name: /AI-enabled discovery/ });
    await user.click(btn);
    expect(btn).toHaveAttribute('aria-expanded', 'true');
    const panel = document.getElementById(btn.getAttribute('aria-controls')!)!;
    for (const t of ['The skill', 'Where I’ve shown it', 'What it means for bDAM']) expect(within(panel).getByText(t)).toBeInTheDocument();
  });

  it('shows the 90-day plan with titles, caption and full detail', () => {
    media.reducedMotion = true;
    render(<WhyMe />);
    const plan = screen.getByRole('list', { name: 'My first 90 days' });
    const heads = within(plan).getAllByRole('heading', { level: 3 }).map((h) => h.textContent);
    expect(heads).toEqual(['Day 30Discover and plan', 'Day 60Validate and build the ontology', 'Day 90Pilot and launch search']);
    const [, day60, day90] = [...plan.children].map((c) => c.textContent!);
    const inOrder = (text: string, parts: string[]) => {
      const at = parts.map((x) => text.indexOf(x));
      expect(at).not.toContain(-1);
      expect(at).toEqual([...at].sort((x, y) => x - y));
    };
    inOrder(day60, ['Validate the plan', 'Develop the apparel ontology', 'Upload the ontology to Hyland Nuxeo', 'Launch the SharePoint connectors']);
    expect(day60).toMatch(/Agent Mesh or the in-house orchestrator can reach the legal contracts/);
    expect(day60).not.toMatch(/pilot|UAT/i);
    inOrder(day90, ['end-to-end content supply chain team', 'Run a pilot', 'Then run UAT', 'Launch to other users', 'next releases']);
    expect(screen.getByText('Each release moves ahead only when it meets its agreed metrics and tolerance limits.')).toBeInTheDocument();
  });

  it('the 90-day line fills as the columns come into view, and is full under reduced motion', async () => {
    const { container } = render(<WhyMe />);
    const line = container.querySelector('[data-progress]')!;
    await waitFor(() => expect(line).toHaveAttribute('data-progress', '1'));
    media.reducedMotion = true;
    const { container: c2 } = render(<WhyMe />);
    expect(c2.querySelector('[data-progress]')).toHaveAttribute('data-progress', '1');
  });
});
