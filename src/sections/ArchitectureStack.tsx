import { useRef } from 'react';
import { m, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { architecture } from '@/content';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { useMotionOK } from '@/hooks/useMotionOK';
import { cn } from '@/lib/utils';

type Layer = (typeof architecture)[number];

/** Exploded spacing between plates, and the tight spacing they start from. */
const GAP_OPEN = 104;
const GAP_SHUT = 20;
const PLATE_W = 300;
const PLATE_H = 150;
const DEPTH = 14;
const SHUT_TOP = 200;

const tone = (l: Layer) => (l.assumption ? 'assumption' : l.layer === 'Knowledge graph' ? 'core' : 'plain');

/** One isometric plate: a top face and two side faces. */
function Plate({ l, width = PLATE_W }: { l: Layer; width?: number }) {
  const w = PLATE_W, h = PLATE_H, d = DEPTH;
  const t = tone(l);
  const top = `${w / 2},0 ${w},${h / 2} ${w / 2},${h} 0,${h / 2}`;
  const left = `0,${h / 2} ${w / 2},${h} ${w / 2},${h + d} 0,${h / 2 + d}`;
  const right = `${w / 2},${h} ${w},${h / 2} ${w},${h / 2 + d} ${w / 2},${h + d}`;
  const face = t === 'core' ? 'var(--color-ink)' : t === 'assumption' ? 'var(--color-paper)' : 'var(--color-paper-hi)';
  const sideA = t === 'core' ? 'var(--color-ink-2)' : 'var(--color-paper-3)';
  const sideB = t === 'core' ? 'var(--color-ink)' : 'var(--color-paper-2)';
  const edge = t === 'core' ? 'var(--color-ink)' : t === 'assumption' ? 'var(--color-ink-2)' : 'var(--color-rule)';
  return (
    <svg viewBox={`-2 -2 ${w + 4} ${h + d + 4}`} width={width} className="h-auto shrink-0 overflow-visible" aria-hidden="true">
      {t !== 'assumption' && <polygon points={left} style={{ fill: sideA, stroke: edge, strokeWidth: 1 }} />}
      {t !== 'assumption' && <polygon points={right} style={{ fill: sideB, stroke: edge, strokeWidth: 1 }} />}
      <polygon
        points={top}
        strokeWidth={t === 'assumption' ? 1.5 : 1}
        strokeDasharray={t === 'assumption' ? '6 5' : undefined}
        style={{ fill: face, stroke: edge, fillOpacity: t === 'assumption' ? 0.6 : 1 }}
      />
      {t === 'core' && <polygon points={top} transform={`translate(${w * 0.2} ${h * 0.2}) scale(0.6)`} fill="none" strokeWidth={1.5} style={{ stroke: 'var(--color-accent)' }} />}
    </svg>
  );
}

function Label({ l }: { l: Layer }) {
  return (
    <div className="min-w-0">
      <h4 className="font-medium text-ink">{l.layer}</h4>
      {l.assumption && <p className="tag mt-1">Design assumption</p>}
      <p className="mt-1 max-w-[52ch] text-sm text-ink-2">{l.does}</p>
      {l.detail && !l.assumption && <p className="mt-1 text-xs text-muted">{l.detail}</p>}
    </div>
  );
}

/** A layer that slides from its stacked position to its exploded one as `p` goes from 0 to 1. */
function ExplodingRow({ l, rank, p }: { l: Layer; rank: number; p: MotionValue<number> }) {
  const open = rank * GAP_OPEN;
  const shut = SHUT_TOP + rank * GAP_SHUT;
  const y = useTransform(p, [0, 1], [shut - open, 0]);
  const labelOpacity = useTransform(p, [0.55, 0.95], [0, 1]);
  return (
    <m.li style={{ y, top: open, zIndex: 10 - rank }} className="absolute inset-x-0 flex items-center gap-0">
      <Plate l={l} />
      <m.div style={{ opacity: labelOpacity }} className="flex min-w-0 flex-1 items-center gap-4">
        <span aria-hidden="true" className="h-px w-16 shrink-0 bg-ink-2 lg:w-24" />
        <Label l={l} />
      </m.div>
    </m.li>
  );
}

/** Exploded architecture: plates start stacked and pull apart as the figure scrolls into view. */
export function ArchitectureStack() {
  const motionOK = useMotionOK();
  const small = useMediaQuery('(max-width: 767px)');
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 90%', 'start 25%'] });
  const top = [...architecture].reverse();
  const label = 'Architecture, from orchestration at the top to sources at the bottom';

  if (small || !motionOK) {
    return (
      <figure className="mt-16">
        <figcaption className="h-title">How it fits together</figcaption>
        <ol ref={ref} aria-label={label} className={cn('mt-8', small ? 'space-y-6' : 'relative')} style={small ? undefined : { height: 5 * GAP_OPEN + PLATE_H + DEPTH }}>
          {top.map((l, rank) => (
            <li
              key={l.layer}
              style={small ? undefined : { top: rank * GAP_OPEN, zIndex: 10 - rank }}
              className={cn('flex items-center', small ? 'gap-4' : 'absolute inset-x-0')}
            >
              <Plate l={l} width={small ? 96 : PLATE_W} />
              {!small && <span aria-hidden="true" className="h-px w-16 shrink-0 bg-ink-2 lg:w-24" />}
              <Label l={l} />
            </li>
          ))}
        </ol>
      </figure>
    );
  }

  return (
    <figure className="mt-16">
      <figcaption className="h-title">How it fits together</figcaption>
      <p className="mt-2 text-sm text-muted">Scroll to pull the layers apart.</p>
      <ol ref={ref} aria-label={label} className="relative mt-8" style={{ height: 5 * GAP_OPEN + PLATE_H + DEPTH }}>
        {top.map((l, rank) => <ExplodingRow key={l.layer} l={l} rank={rank} p={scrollYProgress} />)}
      </ol>
    </figure>
  );
}
