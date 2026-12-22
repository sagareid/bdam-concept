import { Check, X } from 'lucide-react';
import { buildVsBuy } from '@/content';
import { cn } from '@/lib/utils';

export function BuildVsBuy() {
  const b = buildVsBuy;
  const options = [
    { ...b.recommended, good: true },
    { ...b.notRecommended, good: false },
  ];
  return (
    <section aria-labelledby="bvb-h" className="sheet mt-16 p-6 md:p-10">
      <h3 id="bvb-h" className="h-title">{b.title}</h3>
      <p className="label mt-1">Scored on the posting’s own criteria: value, feasibility, effort, risk.</p>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {options.map((o) => (
          <div key={o.label} className={cn('rounded-[var(--radius-card)] border p-6', o.good ? 'border-ink' : 'border-mist')}>
            <p className="inline-flex items-center gap-2 font-semibold text-ink">
              {o.good ? <Check aria-hidden="true" className="size-5 text-cleared" strokeWidth={1.75} /> : <X aria-hidden="true" className="size-5 text-graphite" strokeWidth={1.75} />}
              {o.label}
            </p>
            <p className="mt-3 font-display text-lg font-semibold leading-snug text-ink">{o.title}</p>
            <p className="mt-2 text-ink">{o.body}</p>
            <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-2 border-t border-mist pt-4 text-sm">
              {b.criteria.map((c) => (
                <div key={c} className="flex justify-between gap-2">
                  <dt className="text-graphite">{c}</dt>
                  <dd className="font-semibold text-ink">{o.ratings[c]}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
      <div className="mt-6 border-l-2 border-ink pl-4">
        <p className="font-semibold text-ink">{b.openDecision.label}</p>
        <p className="mt-1 text-ink">{b.openDecision.body}</p>
      </div>
    </section>
  );
}
