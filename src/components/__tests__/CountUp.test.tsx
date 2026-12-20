import { render, screen } from '@testing-library/react';
import { describe, it, expect, afterEach } from 'vitest';
import { media } from '@/test/setup';
import { CountUp } from '../CountUp';

describe('CountUp', () => {
  afterEach(() => { media.reducedMotion = false; });

  it('shows final value immediately under reduced motion', () => {
    media.reducedMotion = true;
    render(<CountUp value={76} suffix="%" />);
    expect(screen.getByText('76%', { selector: '[aria-hidden="true"]' })).toBeInTheDocument();
  });

  it('exposes the final value to assistive tech while animating', () => {
    render(<CountUp value={13} suffix=" days" />);
    expect(screen.getByText('13 days', { selector: '.sr-only' })).toBeInTheDocument();
  });
});

describe('CountUp prefix', () => {
  it('keeps a prefix in front of the number for screen readers', async () => {
    const { render, screen } = await import('@testing-library/react');
    render(<CountUp value={20} prefix="15–" suffix="%" />);
    expect(screen.getByText('15–20%', { selector: '.sr-only' })).toBeInTheDocument();
  });
});
