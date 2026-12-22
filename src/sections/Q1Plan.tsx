import { ArrowRight } from 'lucide-react';
import { Section } from '@/components/Section';
import { contractRules, headlines, notDo, q1Cards, risks, roadmap } from '@/content';
import { cn } from '@/lib/utils';

export function Q1Plan() {
  return (
    <Section id="q1" band="stone" headline={headlines.q1}>
      {/* The expiry loop is the headline card: wide, with its flow drawn out. */}
      <ul aria-label="Ships in Q1" className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {q1Cards.map((c) => (
          <li key={c.title} aria-label={c.title} className={cn('card flex flex-col gap-3 p-6', c.flow && 'md:col-span-2 lg:row-span-2 border-ink')}>
            <div className="flex items-start justify-between gap-3">
              <h3 className="h-title">{c.title}</h3>
              <span className="tag shrink-0">Q1</span>
            </div>
            {c.flow && (
              <ol aria-label="The expiry loop" className="mt-2 flex flex-wrap items-center gap-2">
                {c.flow.map((f, i) => (
                  <li key={f} className="flex items-center gap-2">
                    <span className={cn('rounded-[var(--radius-card)] border px-3 py-2 text-sm font-semibold', i === c.flow!.length - 1 ? 'border-accent text-ink' : 'border-mist text-ink')}>{f}</span>
                    {i < c.flow!.length - 1 && <ArrowRight aria-hidden="true" className="size-[18px] text-graphite" strokeWidth={1.5} />}
                  </li>
                ))}
              </ol>
            )}
            <p className="text-ink">{c.body}</p>
          </li>
        ))}
      </ul>

      <aside aria-labelledby="rules-h" className="mt-8 grid gap-4 rounded-[var(--radius-card)] border border-band-rule bg-band p-6 text-on-band md:grid-cols-[12rem_minmax(0,1fr)] md:p-8">
        <h3 id="rules-h" className="h-title !text-on-band">{contractRules.title}</h3>
        <p>{contractRules.body}</p>
      </aside>

      <h3 className="h-title mt-16">Release roadmap</h3>
      <ol aria-label="Release roadmap" className="mt-6 grid border-t border-ink md:grid-cols-3">
        {roadmap.map((r) => (
          <li key={r.release} className="border-b border-mist py-6 md:border-b-0 md:border-r md:px-6 md:first:pl-0 md:last:border-r-0">
            <p className="font-display text-3xl font-bold text-ink">{r.release} <span className="text-base font-semibold text-graphite">{r.when}</span></p>
            <p className="mt-2 text-ink">{r.items}</p>
          </li>
        ))}
      </ol>

      <div className="mt-16 grid gap-12 md:grid-cols-2">
        <div>
          <h3 id="notdo-h" className="h-title">What I’d deliberately not do</h3>
          <ul aria-label="What I’d deliberately not do" className="mt-4 space-y-3">
            {notDo.map((n) => <li key={n} className="border-l-2 border-ink pl-4 text-ink">{n}</li>)}
          </ul>
        </div>
        <div>
          <h3 className="h-title">Risks I’d manage</h3>
          <ul aria-label="Risks I’d manage" className="mt-4 divide-y divide-mist border-y border-mist">
            {risks.map((r) => (
              <li key={r.risk} className="grid gap-1 py-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] sm:gap-4">
                <span className="font-semibold text-ink">{r.risk}</span>
                <span className="text-ink">{r.mitigation}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
