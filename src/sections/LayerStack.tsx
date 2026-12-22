import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { useInView } from 'framer-motion';
import { layers, observability, type Trace } from '@/content';
import { useMotionOK } from '@/hooks/useMotionOK';
import { cn } from '@/lib/utils';

interface Props {
  /** The workflow being traced, if any; its layers light up and a numbered path joins them. */
  trace: Trace | null;
  onOpen: (layerId: number) => void;
}

/** Spacing of the exploded slabs, shared with the CSS in globals.css (.lstack). */
const STEP_Y = 86;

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

  useEffect(() => { if (seen) setExploded(true); }, [seen]);

  const lit = new Set(trace?.steps.map((s) => s.layer) ?? []);

  const onKey = (e: KeyboardEvent, i: number) => {
    const d = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    slabRefs.current[Math.min(layers.length - 1, Math.max(0, i + d))]?.focus();
  };

  // Numbered path beside the side labels: one point per step, zig-zagging so revisits stay readable.
  const points = trace?.steps.map((s, k) => ({ x: 14 + (k % 2) * 26, y: (s.layer - 1) * STEP_Y + 58, k })) ?? [];

  return (
    <div>
      {/* Only the 3D view (wide screens, motion allowed) can explode, so the button only shows there. */}
      {motionOK && (
        <button type="button" className="btn btn-primary hidden lg:inline-flex" aria-pressed={exploded} onClick={() => setExploded((x) => !x)}>
          Explode the layers
        </button>
      )}
      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto]">
        <div
          ref={ref}
          data-testid="layer-stack"
          data-exploded={exploded}
          data-flat={!motionOK}
          className="lstack"
        >
          {points.length > 0 && (
            <svg className="lstack-trace" aria-hidden="true" viewBox={`0 0 60 ${layers.length * STEP_Y + 40}`} preserveAspectRatio="xMinYMin meet">
              <path d={points.map((p, i) => `${i ? 'L' : 'M'}${p.x} ${p.y}`).join(' ')} />
              {points.map((p) => (
                <g key={p.k}>
                  <circle cx={p.x} cy={p.y} r={10} />
                  <text x={p.x} y={p.y + 4} textAnchor="middle">{p.k + 1}</text>
                </g>
              ))}
            </svg>
          )}
          <ol aria-label="The seven layers, top to bottom" className="lstack-list">
            {layers.map((l, i) => (
              <li key={l.id} style={{ ['--i' as string]: i }}>
                <button
                  ref={(el) => { slabRefs.current[i] = el; }}
                  type="button"
                  data-layer={l.id}
                  data-active={lit.has(l.id)}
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
                <div className="lstack-side" aria-hidden="true">
                  <b>{l.title}</b>
                  <span>{l.short}</span>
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
