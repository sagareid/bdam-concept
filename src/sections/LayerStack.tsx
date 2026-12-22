import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { useInView } from 'framer-motion';
import { layers, observability, type Trace } from '@/content';
import { useMotionOK } from '@/hooks/useMotionOK';
import { cn } from '@/lib/utils';
import { Switch } from '@/components/ui/switch';

interface Props {
  /** The workflow being traced, if any; its slabs and their numbered descriptions light up in step order. */
  trace: Trace | null;
  onOpen: (layerId: number) => void;
}

/**
 * Seven slabs, compact by default. They separate on first view or on the button, each tilted in
 * 3D (wide screens with motion only). Under reduced motion it is a flat list with no transforms.
 */
export function LayerStack({ trace, onOpen }: Props) {
  const motionOK = useMotionOK();
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.3 });
  const [exploded, setExploded] = useState(false);
  const slabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  // The layer whose slab and description are linked (hover or focus on either).
  const [linked, setLinked] = useState<number | null>(null);

  useEffect(() => { if (seen) setExploded(true); }, [seen]);

  const lit = new Set(trace?.steps.map((s) => s.layer) ?? []);

  const onKey = (e: KeyboardEvent, i: number) => {
    const d = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    slabRefs.current[Math.min(layers.length - 1, Math.max(0, i + d))]?.focus();
  };

  return (
    <div>
      {/* Only the 3D view (wide screens, motion allowed) can explode, so the toggle only shows there. */}
      {motionOK && (
        <label className="hidden cursor-pointer items-center gap-3 font-semibold text-ink lg:inline-flex">
          <Switch checked={exploded} onCheckedChange={setExploded} aria-label="Exploded view" />
          Exploded view
        </label>
      )}
      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto]">
        <div
          ref={ref}
          data-testid="layer-stack"
          data-exploded={exploded}
          data-flat={!motionOK}
          className="lstack"
        >
          <ol aria-label="The seven layers, top to bottom" className="lstack-list">
            {layers.map((l, i) => (
              <li key={l.id} style={{ ['--i' as string]: i }}>
                <button
                  ref={(el) => { slabRefs.current[i] = el; }}
                  type="button"
                  data-layer={l.id}
                  data-active={lit.has(l.id)}
                  data-linked={linked === l.id}
                  onMouseEnter={() => setLinked(l.id)}
                  onMouseLeave={() => setLinked(null)}
                  onFocus={() => setLinked(l.id)}
                  onBlur={() => setLinked(null)}
                  aria-label={`Layer ${l.id}: ${l.title}. ${l.short}`}
                  onClick={() => onOpen(l.id)}
                  onKeyDown={(e) => onKey(e, i)}
                  className={cn('lslab', l.id === 1 && 'lslab-top')}
                >
                  <span className="lslab-n" aria-hidden="true">{l.id}</span>
                  <span className="lslab-label" aria-hidden="true">
                    <b>{l.title}</b>
                    <span>{l.short}</span>
                  </span>
                </button>
                {/* Mouse twin of the slab: same number, linked on hover, opens the same panel. The slab button is the accessible control. */}
                <div
                  className="lstack-side"
                  aria-hidden="true"
                  data-layer-label={l.id}
                  data-linked={linked === l.id}
                  data-active={lit.has(l.id)}
                  onMouseEnter={() => setLinked(l.id)}
                  onMouseLeave={() => setLinked(null)}
                  onClick={() => onOpen(l.id)}
                >
                  <span className="lstack-side-n">{l.id}</span>
                  <span className="lstack-side-text">
                    <b>{l.title}</b>
                    <span>{l.short}</span>
                  </span>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <p className="lstack-rail text-sm text-ink">
          <span>{observability}</span>
        </p>
      </div>
    </div>
  );
}
