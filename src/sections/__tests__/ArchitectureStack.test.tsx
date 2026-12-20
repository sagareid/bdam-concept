import { render, screen, within } from '@testing-library/react';
import { describe, it, expect, afterEach } from 'vitest';
import { media } from '@/test/setup';
import { architecture } from '@/content';
import { ArchitectureStack } from '../ArchitectureStack';

const layers = () => within(screen.getByRole('list', { name: /^Architecture/ })).getAllByRole('listitem');

describe('Architecture, exploded view', () => {
  afterEach(() => { media.reducedMotion = false; media.maxWidth768 = false; });

  it('every layer says what it does in one line', () => {
    for (const l of architecture) {
      expect(l.does.length).toBeGreaterThan(20);
      expect(l.does.split(/(?<=\.)\s/)).toHaveLength(1);
    }
  });

  it('lists the six layers top to bottom, each with its line', () => {
    render(<ArchitectureStack />);
    const items = layers();
    expect(items.map((li) => within(li).getByRole('heading', { level: 4 }).textContent)).toEqual(
      ['Orchestration layer', 'Interfaces', 'Rules', 'Enrichment', 'Knowledge graph', 'Sources'],
    );
    for (const l of architecture) expect(screen.getByText(l.does)).toBeInTheDocument();
    expect(within(items[0]).getByText('Design assumption')).toBeInTheDocument();
  });

  it('draws each layer as a plate', () => {
    render(<ArchitectureStack />);
    for (const li of layers()) expect(li.querySelector('svg[aria-hidden="true"] polygon')).not.toBeNull();
  });

  it('with reduced motion the view is already exploded and every line is visible', () => {
    media.reducedMotion = true;
    render(<ArchitectureStack />);
    for (const li of layers()) {
      expect(li.style.transform || 'none').toBe('none');
      expect(li.style.opacity || '1').toBe('1');
    }
  });

  it('on small screens it is a simple stacked list', () => {
    media.maxWidth768 = true;
    render(<ArchitectureStack />);
    for (const li of layers()) expect(li).not.toHaveClass('absolute');
  });
});
