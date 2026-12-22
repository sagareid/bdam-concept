import { traces, type TraceId } from '@/content';
import { cn } from '@/lib/utils';

/** Four workflows; choosing one lights its layers in the stack and lists the steps. */
export function TraceWorkflow({ selected, shown, onSelect }: { selected: TraceId | null; shown: number; onSelect: (id: TraceId) => void }) {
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
            <li key={k} data-on={k < shown} className={cn('grid grid-cols-[1.75rem_minmax(0,1fr)] items-start gap-3 text-sm transition-opacity duration-300', k < shown ? 'text-ink opacity-100' : 'text-graphite opacity-40')}>
              <span className={cn('grid size-6 place-items-center rounded-full text-xs font-semibold', k < shown ? 'bg-accent text-white' : 'border border-mist text-graphite')} aria-hidden="true">{k + 1}</span>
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
