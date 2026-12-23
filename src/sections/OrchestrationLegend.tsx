import { SourceRef } from '@/components/SourceRef';
import { orchestrationLegend as o } from '@/content';

/** Explains layer 2's two options, Agent Mesh and an in-house orchestrator, side by side. */
export function OrchestrationLegend() {
  return (
    <section aria-labelledby="orch-h" className="mt-16 rounded-[var(--radius-card)] border border-mist p-6 md:p-8">
      <h3 id="orch-h" className="h-title">{o.title}</h3>
      <p className="mt-3 max-w-[68ch] text-ink">{o.intro}</p>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {o.options.map((opt) => (
          <div key={opt.name} role="group" aria-label={opt.name} className="rounded-[var(--radius-card)] border border-ink bg-panel p-5">
            <p className="font-display text-lg font-semibold text-ink">{opt.name}</p>
            <p className="label">{opt.note}</p>
            <dl className="mt-4 space-y-3 text-sm">
              <div><dt className="font-semibold text-ink">What it is</dt><dd className="mt-0.5 text-ink">{opt.what}</dd></div>
              <div><dt className="font-semibold text-ink">Why it fits</dt><dd className="mt-0.5 text-ink">{opt.fits}</dd></div>
              <div><dt className="font-semibold text-ink">Trade-off</dt><dd className="mt-0.5 text-ink">{opt.tradeoff}</dd></div>
            </dl>
          </div>
        ))}
      </div>
      <p className="mt-6 border-l-2 border-ink pl-4 text-ink">{o.decision}</p>
      <p className="mt-3"><SourceRef id={o.sourceId} /></p>
    </section>
  );
}
