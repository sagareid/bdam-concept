import { SourceRef } from '@/components/SourceRef';
import { cases, casesLabel } from '@/content';

/** Reported rights cases, each with its source. Never presented as findings of fact. */
export function CaseCards() {
  return (
    <>
      <p className="label mt-2">{casesLabel}</p>
      <ul aria-label={casesLabel} className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cases.map((c) => (
          <li key={c.brand} className="card flex flex-col gap-3 p-6">
            <div className="flex items-baseline justify-between gap-3">
              <h4 className="font-display text-xl font-semibold text-ink">{c.brand}</h4>
              {c.when && <span className="label">{c.when}</span>}
            </div>
            <p className="text-ink">{c.summary}</p>
            <p className="mt-auto pt-2"><SourceRef id={c.sourceId} /></p>
          </li>
        ))}
      </ul>
    </>
  );
}
