import { traces, type TraceId } from '@/content';
import { cn } from '@/lib/utils';

/** Four workflows; choosing one lights its layers in the stack and lists the steps. */
export function TraceWorkflow({ selected, onSelect }: { selected: TraceId | null; onSelect: (id: TraceId) => void }) {
  const trace = traces.find((t) => t.id === selected) ?? null;
  return (
    <div>
      <h3 className="h-title">Trace a workflow</h3>
      <div role="group" aria-label="Workflows" className="mt-4 grid gap-2">
        {traces.map((t) => (
          <button
            key={t.id}
            type="button"
            aria-pressed={t.id === selected}
            onClick={() => onSelect(t.id)}
            className={cn(
              'min-h-12 rounded-[var(--radius-card)] border px-4 py-3 text-left font-semibold transition-colors',
              t.id === selected ? 'border-accent bg-panel text-ink' : 'border-mist text-ink hover:border-graphite',
            )}
          >
            {t.label}
          </button>
        ))}
      </div>
      <ol aria-label="Workflow steps" aria-live="polite" className="mt-6 grid gap-3">
        {trace ? (
          trace.steps.map((s, k) => (
            <li key={k} className="grid grid-cols-[1.75rem_minmax(0,1fr)] items-start gap-3 text-sm text-ink">
              <span className="grid size-6 place-items-center rounded-full bg-accent text-xs font-semibold text-white" aria-hidden="true">{k + 1}</span>
              <span>{s.text}<span className="text-graphite"> · layer {s.layer}</span></span>
            </li>
          ))
        ) : (
          <li className="text-sm text-graphite">Pick a workflow to see it move through the layers.</li>
        )}
      </ol>
    </div>
  );
}
