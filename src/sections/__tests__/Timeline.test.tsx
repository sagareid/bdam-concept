import { render, screen, within } from '@testing-library/react';
import { describe, it, expect, afterEach } from 'vitest';
import { media } from '@/test/setup';
import { DayInLife } from '../DayInLife';

describe('Day in the life timeline', () => {
  afterEach(() => { media.reducedMotion = false; });

  it('reduced motion renders all steps active', () => {
    media.reducedMotion = true;
    render(<DayInLife />);
    const steps = screen.getAllByRole('listitem', { name: /^\d{1,2}:\d{2}/ });
    expect(steps).toHaveLength(6);
    for (const s of steps) expect(s).toHaveAttribute('data-active', 'true');
  });

  it('summary shows 150 / 80 / ~10 min from timeline data', () => {
    media.reducedMotion = true;
    render(<DayInLife />);
    const summary = screen.getByRole('group', { name: 'Morning in numbers' });
    expect(within(summary).getByText('150 min', { selector: '[aria-hidden="true"]' })).toBeInTheDocument();
    expect(within(summary).getByText('80 min', { selector: '[aria-hidden="true"]' })).toBeInTheDocument();
    expect(within(summary).getByText('~10 min')).toBeInTheDocument();
  });

  it('starts with only the first step active when motion is allowed', () => {
    render(<DayInLife />);
    const steps = screen.getAllByRole('listitem', { name: /^\d{1,2}:\d{2}/ });
    expect(steps[0]).toHaveAttribute('data-active', 'true');
    expect(steps[5]).toHaveAttribute('data-active', 'false');
  });
});
