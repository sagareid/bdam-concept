import type { DemoAsset } from '@/demo/engine';

// Abstract garment silhouettes on a colour field. No photography.
const shapes: Record<DemoAsset['garment'], string> = {
  legging: 'M38 14 H62 L66 40 L60 92 H52 L50 44 L48 92 H40 L34 40 Z',
  jacket: 'M36 18 L44 14 H56 L64 18 L78 34 L70 42 L64 36 V86 H36 V36 L30 42 L22 34 Z',
  bra: 'M30 30 Q40 22 50 34 Q60 22 70 30 L72 50 Q50 60 28 50 Z',
  short: 'M32 30 H68 L72 64 H54 L50 46 L46 64 H28 Z',
  tee: 'M36 18 L44 14 H56 L64 18 L76 30 L68 38 L64 34 V82 H36 V34 L32 38 L24 30 Z',
  hoodie: 'M38 20 Q50 6 62 20 L76 34 L68 42 L64 38 V84 H36 V38 L32 42 L24 34 Z',
};

const fields = ['var(--garment-field-1)', 'var(--garment-field-2)', 'var(--garment-field-3)'];

export function GarmentArt({ asset, index = 0 }: { asset: Pick<DemoAsset, 'garment' | 'colour'>; index?: number }) {
  const fill = asset.colour === 'black' ? 'var(--garment-black)' : asset.colour === 'light' ? 'var(--garment-light)' : 'var(--garment-mid)';
  return (
    <svg viewBox="0 0 100 100" className="block aspect-[4/5] h-auto w-full" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <rect width="100" height="100" style={{ fill: fields[index % fields.length] }} />
      <circle cx={index % 2 ? 78 : 22} cy="22" r="10" style={{ fill: 'var(--garment-glow)', opacity: 0.6 }} />
      <path d={shapes[asset.garment]} style={{ fill, stroke: 'var(--garment-line)', strokeWidth: 0.6 }} />
    </svg>
  );
}
