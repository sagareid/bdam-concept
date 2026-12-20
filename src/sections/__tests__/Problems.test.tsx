import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect } from 'vitest';
import { Problems } from '../Problems';

describe('Problems', () => {
  it('problem card expands with Enter and sets aria-expanded', async () => {
    const user = userEvent.setup();
    render(<Problems />);
    const trigger = screen.getByRole('button', { name: /Rights don't travel with the asset/ });
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    trigger.focus();
    await user.keyboard('{Enter}');
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText('Legal, regional marketing')).toBeVisible();
  });

  it('renders all five problems', () => {
    render(<Problems />);
    expect(screen.getAllByRole('button', { expanded: false })).toHaveLength(5);
  });
});
