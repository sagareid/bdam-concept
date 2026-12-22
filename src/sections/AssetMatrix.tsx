import type { Result } from '@/demo/engine';
import { statusLabel } from './AssetTile';
import { cn } from '@/lib/utils';

const quadrants = [
  { label: 'Investigate: should guidelines change?', pos: 'left-0 top-0' },
  { label: 'Scale', pos: 'right-0 top-0 text-right', strong: true },
  { label: 'Retire', pos: 'left-0 bottom-0' },
  { label: 'Rework', pos: 'right-0 bottom-0 text-right' },
] as const;

const dotColour = { cleared: 'bg-cleared', review: 'bg-review', blocked: 'bg-blocked' } as const;

interface Props { points: Result[]; selected: string | null; onSelect: (id: string) => void }

/** Brand fit (x) against performance (y) for every asset that matched the request, coloured by rights status. */
export function AssetMatrix({ points, selected, onSelect }: Props) {
  return (
    <div className="pb-8 pl-7">
      <div role="group" aria-label="Brand fit against performance" className="relative aspect-square w-full border border-ink bg-paper">
        <span aria-hidden="true" className="absolute right-0 top-0 h-1/2 w-1/2 bg-stone" />
        <span aria-hidden="true" className="absolute inset-x-0 top-1/2 h-px bg-mist" />
        <span aria-hidden="true" className="absolute inset-y-0 left-1/2 w-px bg-mist" />
        {quadrants.map((q) => (
          <span key={q.label} className={cn('absolute max-w-[46%] p-2.5 text-xs sm:text-sm', q.pos, 'strong' in q ? 'font-medium text-ink' : 'text-graphite')}>
            {q.label}
          </span>
        ))}
        {points.map((p) => {
          const on = p.id === selected;
          return (
            <button
              key={p.id}
              type="button"
              data-status={p.status}
              aria-pressed={on}
              aria-label={`${p.title}: ${statusLabel[p.status]}, brand fit ${p.fit}, performance ${p.perf}`}
              onClick={() => onSelect(p.id)}
              className="absolute flex size-9 -translate-x-1/2 translate-y-1/2 items-center justify-center rounded-full"
              style={{ left: `${p.fit}%`, bottom: `${p.perf}%`, zIndex: on ? 2 : 1 }}
            >
              <span
                className={cn(
                  'block size-4 rounded-full border-2 border-paper transition-transform duration-150',
                  dotColour[p.status],
                  on && 'scale-150 shadow-[0_0_0_2px_var(--color-ink)]',
                )}
              />
            </button>
          );
        })}
        <span aria-hidden="true" className="absolute -bottom-7 left-0 text-xs text-graphite">Brand fit, low to high</span>
        <span aria-hidden="true" className="absolute -left-2 top-0 -translate-x-full rotate-180 text-xs text-graphite [writing-mode:vertical-rl]">Performance, low to high</span>
      </div>
    </div>
  );
}
