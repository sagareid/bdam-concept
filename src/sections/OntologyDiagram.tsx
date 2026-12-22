import { useEffect, useRef, useState } from 'react';
import { m, useInView } from 'framer-motion';
import { ontologyBranches, ontologyEdges, ontologyNodes } from '@/content';
import { useMotionOK } from '@/hooks/useMotionOK';
import { cn } from '@/lib/utils';

const W = 150;
const H = 44;
const AW = 190;
const AH = 68;
/** How long each branch stays highlighted while playing. */
const STEP_MS = 4500;

const byId = Object.fromEntries(ontologyNodes.map((n) => [n.id, n]));
const edgeKey = (a: string, b: string) => [a, b].sort().join('|');

/** Each branch's links, walked outward from the asset, using the edge's own direction for its sentence. */
const branchLinks = ontologyBranches.map((b) => {
  const chain = ['asset', ...b.nodes];
  return chain.slice(1).map((to, i) => {
    const from = chain[i];
    const e = ontologyEdges.find((x) => edgeKey(x.from, x.to) === edgeKey(from, to))!;
    return { edge: e, outFrom: from, outTo: to, step: i };
  });
});
const branchOfEdge = new Map<string, number>();
branchLinks.forEach((links, bi) => links.forEach((l) => branchOfEdge.set(edgeKey(l.edge.from, l.edge.to), bi)));

/** Animated ontology: the asset stays at the centre while each branch is drawn out from it in turn. It plays on its own; only pause stops it. */
export function OntologyDiagram() {
  const motionOK = useMotionOK();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const [active, setActive] = useState(0);
  // Loops by design (user decision 2026-12-22); under reduced motion it waits for Play.
  const [playing, setPlaying] = useState(motionOK);

  useEffect(() => {
    if (!playing || !inView) return;
    const t = window.setTimeout(() => setActive((a) => (a + 1) % ontologyBranches.length), STEP_MS);
    return () => window.clearTimeout(t);
  }, [playing, inView, active]);

  const branch = ontologyBranches[active];
  const links = branchLinks[active];
  const lit = new Set(['asset', ...branch.nodes]);
  const animate = motionOK;

  return (
    <div ref={ref} className="mt-12 grid gap-8 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
      <div>
        <svg
          viewBox="0 0 1000 660"
          className="h-auto w-full"
          role="img"
          aria-label="Ontology: the asset at the centre, linked to talent and rights, product, source and AI edit, placement and performance, brand guideline and renditions"
        >
          {ontologyEdges.map((e) => {
            const a = byId[e.from];
            const b = byId[e.to];
            const bi = branchOfEdge.get(edgeKey(e.from, e.to))!;
            const on = bi === active;
            const link = branchLinks[bi].find((l) => l.edge === e)!;
            const s = byId[link.outFrom];
            const t = byId[link.outTo];
            return (
              <g key={`${e.from}-${e.to}`} data-testid={`edge-${e.from}-${e.to}`} data-active={on}>
                <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} strokeWidth={1} style={{ stroke: 'var(--color-mist)', opacity: on ? 0 : 1, transition: 'opacity 300ms' }} />
                {on && (
                  <m.path
                    key={`draw-${active}`}
                    d={`M${s.x} ${s.y} L${t.x} ${t.y}`}
                    fill="none"
                    strokeWidth={2.5}
                    style={{ stroke: 'var(--color-accent)' }}
                    initial={animate ? { pathLength: 0 } : false}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.6, delay: link.step * 0.55, ease: [0.65, 0, 0.35, 1] }}
                  />
                )}
                {on && (
                  <m.text
                    key={`label-${active}`}
                    x={(a.x + b.x) / 2}
                    y={(a.y + b.y) / 2 - 8}
                    textAnchor="middle"
                    fontSize={16}
                    fontWeight={500}
                    style={{ fill: 'var(--color-ink)', paintOrder: 'stroke', stroke: 'var(--color-paper)', strokeWidth: 6 }}
                    initial={animate ? { opacity: 0 } : false}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3, delay: link.step * 0.55 + 0.45 }}
                  >
                    {e.label}
                  </m.text>
                )}
              </g>
            );
          })}

          {ontologyNodes.map((n) => {
            const centre = !!n.centre;
            const on = lit.has(n.id);
            const w = centre ? AW : W;
            const h = centre ? AH : H;
            const step = centre ? 0 : branch.nodes.indexOf(n.id);
            return (
              <g
                key={n.id}
                transform={`translate(${n.x - w / 2} ${n.y - h / 2})`}
aria-hidden="true"
              >
                <m.g
                  key={centre ? 'asset' : `${n.id}-${on ? active : 'off'}`}
                  initial={animate && on && !centre ? { opacity: 0.35 } : false}
                  animate={{ opacity: on ? 1 : 0.4 }}
                  transition={{ duration: 0.35, delay: on && !centre ? step * 0.55 + 0.45 : 0 }}
                >
                  {centre && animate && (
                    <m.rect
                      key={`ring-${active}`}
                      x={-8} y={-8} width={w + 16} height={h + 16} rx={6}
                      fill="none" strokeWidth={2}
                      style={{ stroke: 'var(--color-accent)', transformBox: 'fill-box', transformOrigin: 'center' }}
                      initial={{ opacity: 0.9, scale: 0.94 }}
                      animate={{ opacity: 0, scale: 1.12 }}
                      transition={{ duration: 1.1, ease: 'easeOut' }}
                    />
                  )}
                  <rect
                    width={w}
                    height={h}
                    rx={3}
                    style={{
                      fill: centre ? 'var(--color-ink)' : 'var(--color-panel)',
                      stroke: centre || on ? 'var(--color-accent)' : 'var(--color-mist)',
                      strokeWidth: centre ? 2.5 : on ? 2 : 1,
                      transition: 'fill 200ms, stroke 200ms',
                    }}
                  />
                  <text
                    x={w / 2}
                    y={h / 2 + (centre ? 8 : 5)}
                    textAnchor="middle"
                    fontSize={centre ? 24 : n.label.length > 14 ? 14 : 16}
                    fontWeight={500}
                    style={{ fill: centre ? 'var(--color-paper)' : 'var(--color-ink)', fontFamily: centre ? 'var(--font-display)' : undefined }}
                  >
                    {n.label}
                  </text>
                </m.g>
              </g>
            );
          })}
        </svg>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <ol aria-label="Branches" className="flex flex-wrap gap-2">
            {ontologyBranches.map((b, i) => (
              <li
                key={b.id}
                aria-current={i === active ? 'step' : undefined}
                className={cn(
                  'relative overflow-hidden rounded-[var(--radius-card)] border px-3 py-2 text-sm transition-colors duration-200',
                  i === active ? 'border-ink bg-ink text-paper' : 'border-mist text-graphite',
                )}
              >
                {b.title}
                {i === active && playing && inView && motionOK && (
                  <m.span
                    key={`bar-${active}`}
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[3px] origin-left bg-accent"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: STEP_MS / 1000, ease: 'linear' }}
                  />
                )}
              </li>
            ))}
          </ol>
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="btn btn-quiet min-h-10 text-sm"
          >
            {playing ? 'Pause animation' : 'Play animation'}
          </button>
        </div>
      </div>

      <div role="status" aria-live={playing ? 'off' : 'polite'} className="sheet h-fit p-6 lg:mt-6">
        <p className="label">Branch {active + 1} of {ontologyBranches.length}</p>
        <p className="h-title mt-1 font-display">{branch.title}</p>
        <p className="mt-3 text-ink">{branch.body}</p>
        <ol aria-label="Links from the asset" className="set mt-5 text-sm">
          {links.map((l) => (
            <li key={l.edge.label} className="py-2.5 text-ink">
              {byId[l.edge.from].label} <span className="font-medium underline decoration-accent decoration-2 underline-offset-4">{l.edge.label}</span> {byId[l.edge.to].label}
            </li>
          ))}
        </ol>
        <dl className="mt-5 space-y-3 text-sm">
          {['asset', ...branch.nodes].map((id) => (
            <div key={id}>
              <dt className="font-medium text-ink">{byId[id].label}</dt>
              <dd className="text-ink">{byId[id].definition}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
