import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect } from 'vitest';
import { Problems } from '../Problems';

describe('Problems', () => {
  it('problem card expands with Enter and shows who it hits and what it costs', async () => {
    const user = userEvent.setup();
    render(<Problems />);
    const trigger = screen.getByRole('button', { name: /Rights don’t reach the channels/ });
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    trigger.focus();
    await user.keyboard('{Enter}');
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText('Who it hits')).toBeVisible();
    expect(screen.getByText('What it costs')).toBeVisible();
    expect(screen.getByText('Legal, regional marketing')).toBeVisible();
  });

  it('renders the five brief problems in order on a stone band', () => {
    const { container } = render(<Problems />);
    expect(container.querySelector('section')).toHaveClass('band-stone');
    const titles = screen.getAllByRole('button', { expanded: false }).map((b) => b.querySelector('[data-title]')!.textContent);
    expect(titles).toEqual([
      'Rights don’t reach the channels.', 'Nobody can tell what’s final.', 'The real work happens in SharePoint.',
      'Metadata is missing in predictable ways:', 'AI edits leave no trace.',
    ]);
  });
});
