import { useEffect, useState } from 'react';
import { DrawPath } from '@/components/DrawPath';
import { useMotionOK } from '@/hooks/useMotionOK';

// Plays once: links draw in, Asset A clears, Asset B's contract expires, then B is unpublished from the CDN.
type NodeId = 'contract' | 'assetA' | 'assetB' | 'market' | 'scene7';
const nodes: Record<NodeId, { label: string; x: number; y: number; w: number }> = {
  contract: { label: 'Contract (DocuSign)', x: 0, y: 150, w: 168 },
  assetA: { label: 'Asset A', x: 214, y: 50, w: 96 },
  assetB: { label: 'Asset B', x: 214, y: 250, w: 96 },
  market: { label: 'Market', x: 360, y: 150, w: 88 },
  scene7: { label: 'CDN', x: 360, y: 340, w: 88 },
};
const H = 40;
const mid = (id: NodeId, side: 'l' | 'r' | 'b' | 't') => {
  const n = nodes[id];
  return side === 'l' ? [n.x, n.y + H / 2] : side === 'r' ? [n.x + n.w, n.y + H / 2] : side === 'b' ? [n.x + n.w / 2, n.y + H] : [n.x + n.w / 2, n.y];
};
const line = (a: number[], b: number[]) => `M${a[0]} ${a[1]} L${b[0]} ${b[1]}`;
const links = [
  line(mid('contract', 'r'), mid('assetA', 'l')),
  line(mid('contract', 'r'), mid('assetB', 'l')),
  line(mid('assetA', 'r'), mid('market', 'l')),
  line(mid('assetB', 'r'), mid('market', 'l')),
];
const STEP = 0.35;
type Phase = 0 | 1 | 2 | 3; // 0 drawing, 1 A cleared, 2 B expired, 3 B unpublished

export function HeroGraph() {
  const motionOK = useMotionOK();
  const [phase, setPhase] = useState<Phase>(motionOK ? 0 : 3);
  useEffect(() => {
    if (!motionOK) { setPhase(3); return; }
    const base = links.length * STEP * 1000;
    const ts = [setTimeout(() => setPhase(1), base + 200), setTimeout(() => setPhase(2), base + 1100), setTimeout(() => setPhase(3), base + 2200)];
    return () => ts.forEach(clearTimeout);
  }, [motionOK]);

  const fill = (id: NodeId) =>
    id === 'assetA' && phase >= 1 ? 'var(--color-cleared)' : id === 'assetB' && phase >= 2 ? 'var(--color-blocked)' : 'var(--color-band)';
  const ink = (id: NodeId) => ((id === 'assetA' && phase >= 1) || (id === 'assetB' && phase >= 2) ? '#FFFFFF' : 'var(--color-on-band)');
  const show = (p: Phase) => ({ opacity: phase >= p ? 1 : 0, transition: 'opacity 400ms' });

  return (
    <figure className="relative">
      <svg viewBox="-4 0 460 420" className="h-auto w-full max-w-[540px] overflow-visible" role="img" aria-labelledby="hero-graph-title">
        <title id="hero-graph-title">
          A contract in DocuSign governs Asset A and Asset B for a market. Asset A is cleared to 31 March. Asset B’s contract expired, so it is unpublished from the CDN and the cache is purged.
        </title>
        {links.map((d, i) => (
          <DrawPath key={d} d={d} stroke="var(--color-on-band-muted)" strokeWidth={1.25} fill="none" play delay={i * STEP} duration={STEP} />
        ))}
        {phase >= 3 && (
          <DrawPath d={line(mid('assetB', 'b'), [mid('scene7', 'l')[0] - 6, mid('scene7', 'l')[1]])} stroke="var(--color-accent)" strokeWidth={1.5} fill="none" markerEnd="url(#hero-arrow)" play duration={0.5} />
        )}
        <defs>
          <marker id="hero-arrow" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="8" markerHeight="8" orient="auto">
            <path d="M0 0 L8 4 L0 8 z" fill="var(--color-accent)" />
          </marker>
        </defs>
        {(Object.keys(nodes) as NodeId[]).map((id) => {
          const n = nodes[id];
          return (
            <g key={id} transform={`translate(${n.x} ${n.y})`} style={id === 'scene7' ? show(3) : undefined}>
              <rect width={n.w} height={H} rx={12} style={{ fill: fill(id), stroke: 'var(--color-band-rule)', transition: 'fill 500ms' }} />
              <text x={14} y={25} fontSize={14} fontWeight={600} style={{ fill: ink(id), transition: 'fill 500ms' }}>{n.label}</text>
            </g>
          );
        })}
        <text x={nodes.assetA.x} y={nodes.assetA.y - 12} fontSize={13} style={{ fill: 'var(--color-on-band)', ...show(1) }}>Cleared to 31 Mar</text>
        <text x={nodes.assetB.x} y={nodes.assetB.y - 12} fontSize={13} style={{ fill: 'var(--color-on-band)', ...show(2) }}>Contract expired</text>
        <text x={nodes.scene7.x} y={nodes.scene7.y + H + 22} fontSize={13} style={{ fill: 'var(--color-on-band)', ...show(3) }}>Unpublished · cache purged</text>
      </svg>
    </figure>
  );
}
