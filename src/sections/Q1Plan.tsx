import { ArrowRight, Plus } from 'lucide-react';
import { Section } from '@/components/Section';
import { creativeIntelligence as ci, expiryLoop, headlines, notDo, q1Cards, risks, roadmap } from '@/content';

export function Q1Plan() {
  return (
    <Section id="q1" band="stone" headline={headlines.q1}>
      <ul aria-label="Ships in Q1" className="mt-12 grid auto-rows-fr gap-4 has-[details[open]]:auto-rows-auto md:grid-cols-2 lg:grid-cols-3">
        {q1Cards.map((c, i) => (
          <li key={c.title} aria-label={c.title} className="card flex h-full flex-col gap-3 p-6">
            <div className="flex items-start justify-between gap-3">
              <span data-n className="grid size-7 shrink-0 place-items-center rounded-full bg-ink text-sm font-semibold text-paper">{i + 1}</span>
              <span className="tag shrink-0">Q1</span>
            </div>
            <h3 className="h-title">{c.title}</h3>
            <p className="text-ink">{c.body}</p>
            <details className="group mt-auto border-t border-mist pt-3">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 font-semibold text-ink [&::-webkit-details-marker]:hidden">
                <span>User story</span>
                <Plus aria-hidden="true" className="size-5 shrink-0 transition-transform duration-200 group-open:rotate-45 motion-reduce:transition-none" strokeWidth={1.5} />
              </summary>
              <p data-story className="mt-2 text-ink">{c.story.text}</p>
              <p className="label mt-4">Acceptance criteria</p>
              <ul aria-label="Acceptance criteria" className="mt-2 list-disc space-y-2 pl-5 text-sm text-ink">
                {c.story.criteria.map((a) => <li key={a}>{a}</li>)}
              </ul>
            </details>
          </li>
        ))}
      </ul>

      <section aria-labelledby="loop-h" className="mt-8 rounded-[var(--radius-card)] border border-ink p-6 md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 id="loop-h" className="h-title">{expiryLoop.title}</h3>
          <span className="tag">After Q1</span>
        </div>
        <p className="mt-3 max-w-[68ch] text-ink">{expiryLoop.body}</p>
        <ol aria-label="The end-to-end expiry loop" className="mt-6 grid gap-3 md:grid-cols-5">
          {expiryLoop.steps.map((st, i) => (
            <li key={st.text} className="relative flex flex-col gap-2 rounded-[var(--radius-card)] bg-stone p-4">
              <span className="text-sm font-semibold text-ink">{st.text}</span>
              <span className="mt-auto flex flex-wrap items-center gap-1.5 text-xs text-graphite">
                <span>{st.layers.length > 1 ? 'Layers' : 'Layer'}</span>
                {st.layers.map((n) => (
                  <span key={n} data-ref className="grid size-5 place-items-center rounded-full border border-ink text-[0.6875rem] font-semibold text-ink">{n}</span>
                ))}
              </span>
              {i < expiryLoop.steps.length - 1 && (
                <ArrowRight aria-hidden="true" className="absolute -right-3 top-1/2 hidden size-4 -translate-y-1/2 text-graphite md:block" strokeWidth={1.5} />
              )}
            </li>
          ))}
        </ol>
      </section>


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
          <aside role="note" aria-labelledby="ci-h" className="mt-6 rounded-[var(--radius-card)] bg-panel p-5">
            <p id="ci-h" className="label"><span className="sr-only">What creative intelligence means</span><span aria-hidden="true">Legend: {ci.term.toLowerCase()}</span></p>
            <p className="mt-2 text-ink"><strong className="font-semibold">{ci.term}</strong>: {ci.definition}</p>
            <p className="mt-2 text-sm text-graphite">{ci.why}</p>
          </aside>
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
