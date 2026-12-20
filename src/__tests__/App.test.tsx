import { render, screen } from '@testing-library/react';
import { describe, it, expect, afterEach } from 'vitest';
import App from '../App';

describe('App', () => {
  afterEach(() => window.history.replaceState(null, '', '/'));

  it('sections render in spec order', () => {
    const { container } = render(<App />);
    const ids = [...container.querySelectorAll('main section[id]')].map((s) => s.id);
    expect(ids).toEqual(['hero', 'day', 'problems', 'evidence', 'gap', 'solution', 'try', 'benefits', 'why', 'cta']);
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
