import { useRef, useState, type KeyboardEvent } from 'react';
import { Section } from '@/components/Section';
import { SourceRef } from '@/components/SourceRef';
import { gapCallout, headlines, tools } from '@/content';
import { cn } from '@/lib/utils';
import { BuildVsBuy } from './BuildVsBuy';
import { OrchestrationLegend } from './OrchestrationLegend';

export function Gap() {
  const [selected, setSelected] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const move = (e: KeyboardEvent, i: number) => {
    const delta = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
    if (!delta) return;
    e.preventDefault();
    const next = (i + delta + tools.length) % tools.length;
    setSelected(next);
    refs.current[next]?.focus();
  };

  const tool = tools[selected];
  return (
    <Section id="gap" band="stone" headline={headlines.gap}>
      <div className="mt-12 grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <div
          role="radiogroup"
          aria-label="Tools compared"
          className="-mx-[var(--gutter)] flex snap-x snap-mandatory gap-3 overflow-x-auto px-[var(--gutter)] pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3"
        >
          {tools.map((t, i) => (
            <button
              key={t.name}
              ref={(el) => { refs.current[i] = el; }}
              type="button"
              role="radio"
              aria-checked={i === selected}
              tabIndex={i === selected ? 0 : -1}
              onClick={() => setSelected(i)}
              onKeyDown={(e) => move(e, i)}
              className={cn(
                'card min-h-24 w-[70%] shrink-0 snap-start p-5 text-left font-display text-lg font-semibold text-ink sm:w-auto',
                i === selected ? 'border-ink bg-panel' : 'bg-transparent',
              )}
            >
              {t.name}
            </button>
          ))}
        </div>
        <section aria-label={tool.name} aria-live="polite" className="sheet p-6 md:p-8">
          <h3 className="h-title">{tool.name}</h3>
          {tool.note && <p className="label mt-1">{tool.note}</p>}
          <dl className="mt-6 space-y-5">
            <div>
              <dt className="label">Strong at</dt>
              <dd className="mt-1 text-ink">{tool.strongAt}</dd>
            </div>
            <div>
              <dt className="label">Falls short</dt>
              <dd className="mt-1 text-ink">{tool.fallsShort}</dd>
            </div>
          </dl>
          <p className="mt-6"><SourceRef id={tool.sourceId} /></p>
        </section>
      </div>
      <p className="mt-16 max-w-[34ch] border-l-2 border-accent pl-6 font-display text-[clamp(1.75rem,2vw+1rem,2.5rem)] font-semibold leading-tight text-ink">{gapCallout}</p>
      <OrchestrationLegend />
      <BuildVsBuy />
    </Section>
  );
}
