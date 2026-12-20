import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect } from 'vitest';
import { Gap } from '../Gap';

describe('Gap', () => {
  it('selecting a tool card shows Strong at / Where it falls short', async () => {
    const user = userEvent.setup();
    render(<Gap />);
    const group = screen.getByRole('radiogroup', { name: 'Tools compared' });
    expect(group).toBeInTheDocument();
    await user.click(screen.getByRole('radio', { name: 'Bynder' }));
    expect(screen.getByRole('radio', { name: 'Bynder' })).toHaveAttribute('aria-checked', 'true');
    const panel = screen.getByRole('region', { name: 'Bynder' });
    expect(panel).toHaveTextContent('Strong at');
    expect(panel).toHaveTextContent('Multimodal search and AI agents.');
    expect(panel).toHaveTextContent('Where it falls short');
    expect(panel).toHaveTextContent('No link to contracts or placements elsewhere.');
  });

  it('arrow keys move the selection', async () => {
    const user = userEvent.setup();
    render(<Gap />);
    screen.getByRole('radio', { name: 'Hyland Nuxeo' }).focus();
    await user.keyboard('{ArrowRight}');
    expect(screen.getByRole('radio', { name: 'Adobe AEM Assets' })).toHaveAttribute('aria-checked', 'true');
  });
});

describe('Gap focus', () => {
  it('the selected card does not suppress the focus ring with an outline utility', () => {
    render(<Gap />);
    const selected = screen.getByRole('radio', { checked: true });
    expect(selected.className).not.toMatch(/\boutline(-\S+)?\b/);
  });
});
