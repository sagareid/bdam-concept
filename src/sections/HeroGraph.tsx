import { useEffect, useState } from 'react';
import { m } from 'framer-motion';
import { DrawPath } from '@/components/DrawPath';
import { useMotionOK } from '@/hooks/useMotionOK';

// Product → Asset A → Talent → Contract → Market draws in, then Asset A clears and Asset B is blocked.
const nodes = [
  { id: 'product', label: 'Product', x: 40, y: 60 },
  { id: 'assetA', label: 'Asset A', x: 200, y: 140 },
  { id: 'talent', label: 'Talent', x: 360, y: 60 },
  { id: 'contract', label: 'Contract', x: 360, y: 230 },
  { id: 'market', label: 'Market', x: 200, y: 310 },
  { id: 'assetB', label: 'Asset B', x: 40, y: 310 },
];
const at = (id: string) => nodes.find((n) => n.id === id)!;
const chain = ['product', 'assetA', 'talent', 'contract', 'market'];
const STEP = 0.45;

export function HeroGraph() {
  const motionOK = useMotionOK();
  const [done, setDone] = useState(!motionOK);
  useEffect(() => {
    if (!motionOK) { setDone(true); return; }
    const t = setTimeout(() => setDone(true), (chain.length - 1) * STEP * 1000 + 600);
    return () => clearTimeout(t);
  }, [motionOK]);

  return (
    <figure className="relative" aria-labelledby="hero-graph-caption">
      <svg viewBox="0 0 440 370" className="h-auto w-full max-w-[520px] overflow-visible" role="img" aria-labelledby="hero-graph-title">
        <title id="hero-graph-title">
          Knowledge graph: Product links to Asset A, which features Talent, bound by a Contract that allows a Market. Asset A is cleared to 31 March. Asset B is blocked because its contract expired.
        </title>
        {chain.slice(1).map((id, i) => {
          const a = at(chain[i]);
          const b = at(id);
          return (
            <DrawPath
              key={id}
              d={`M${a.x + 30} ${a.y + 18} L${b.x + 30} ${b.y + 18}`}
              className="guide"
              strokeWidth={1.5}
              fill="none"
              play={true}
              delay={i * STEP}
              duration={STEP}
            />
          );
        })}
        <DrawPath d={`M${at('assetB').x + 30} ${at('assetB').y + 18} L${at('market').x + 30} ${at('market').y + 18}`} stroke="currentColor" strokeOpacity={0.35} strokeDasharray="4 4" fill="none" play={true} delay={chain.length * STEP} duration={0.3} />
        {nodes.map((n) => {
          const state = done && n.id === 'assetA' ? 'cleared' : done && n.id === 'assetB' ? 'blocked' : 'idle';
          return (
            <g key={n.id} transform={`translate(${n.x} ${n.y})`}>
              <m.rect
                width={92}
                height={36}
                rx={2}
                className="transition-colors duration-500"
                style={{
                  fill: state === 'cleared' ? 'var(--color-cleared)' : state === 'blocked' ? 'var(--color-blocked)' : 'var(--color-band)',
                  stroke: 'color-mix(in oklab, var(--color-on-band) 45%, transparent)',
                }}
              />
              <text x={12} y={23} fontSize={14} fontWeight={500} style={{ fill: state === 'cleared' ? 'var(--color-on-cleared)' : state === 'blocked' ? 'var(--color-on-blocked)' : 'var(--color-on-band)' }}>
                {n.label}
              </text>
            </g>
          );
        })}
        <g aria-hidden={!done} style={{ opacity: done ? 1 : 0, transition: 'opacity 400ms' }}>
          <text x={at('assetA').x} y={at('assetA').y - 10} fontSize={13} style={{ fill: 'var(--color-on-band)' }}>Cleared to 31 Mar</text>
          <text x={at('assetB').x} y={at('assetB').y + 58} fontSize={13} style={{ fill: 'var(--color-on-band)' }}>Blocked: contract expired</text>
        </g>
      </svg>
      <figcaption id="hero-graph-caption" className="sr-only">Every asset carries its rights path, so search can say why it is cleared or blocked.</figcaption>
    </figure>
  );
}
