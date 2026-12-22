import { render, screen } from '@testing-library/react';
import { describe, it, expect, afterEach } from 'vitest';
import App from '../App';

describe('App', () => {
  afterEach(() => window.history.replaceState(null, '', '/'));

  it('sections render in brief order', () => {
    const { container } = render(<App />);
    const ids = [...container.querySelectorAll('main section[id]')].map((s) => s.id);
    expect(ids).toEqual(['hero', 'day', 'problems', 'evidence', 'law', 'gap', 'layer', 'q1', 'try', 'benefits', 'why', 'talk']);
  });

  it('bands alternate as the direction sets them', () => {
    const { container } = render(<App />);
    const band = (id: string) => [...container.querySelector(`section#${id}`)!.classList].find((c) => c.startsWith('band-'));
    expect(['hero', 'day', 'problems', 'evidence', 'law', 'gap', 'layer', 'q1', 'try', 'benefits', 'why', 'talk'].map(band)).toEqual([
      'band-ink', 'band-paper', 'band-stone', 'band-paper', 'band-ink', 'band-stone', 'band-paper', 'band-stone', 'band-ink', 'band-paper', 'band-stone', 'band-ink',
    ]);
  });

  it('the summary covers the layer and the Q1 plan, with a print button', () => {
    window.history.replaceState(null, '', '/bdam-concept/?view=summary');
    render(<App />);
    expect(screen.getByRole('heading', { level: 2, name: 'The layer' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'What Q1 looks like' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Print or save as PDF' })).toBeInTheDocument();
  });

  it('footer carries both disclaimers and 14 numbered sources', () => {
    const { container } = render(<App />);
    const foot = container.querySelector('footer')!;
    expect(foot.textContent).toContain('Not affiliated with or endorsed by any company. Personas and demo data are synthetic.');
    expect(foot.textContent).toContain('Built with AI-assisted tools. The analysis, prioritisation and product decisions are my own.');
    expect(foot.querySelectorAll('ol > li')).toHaveLength(14);
  });

  it('?view=summary renders summary', () => {
    window.history.replaceState(null, '', '/bdam-concept/?view=summary');
    render(<App />);
    expect(screen.getByRole('heading', { level: 1, name: 'Cleared: a rights-aware brand DAM concept' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Back to the full page' })).toBeInTheDocument();
    expect(document.querySelector('#try')).toBeNull();
  });

  it('closing band links to LinkedIn and the summary, with no email', () => {
    render(<App />);
    expect(screen.getByRole('link', { name: 'Connect on LinkedIn' })).toHaveAttribute('href', 'https://www.linkedin.com/in/sagar-eidnani-008572121/');
    expect(screen.queryByRole('link', { name: 'Email me' })).toBeNull();
    expect(document.querySelector('a[href^="mailto:"]')).toBeNull();
    expect(screen.getByRole('link', { name: 'View one-page summary' })).toHaveAttribute('href', '?view=summary');
  });
});
