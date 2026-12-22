import { Fragment, useState } from 'react';
import { sharepointFiles } from '@/demo/engine';
import { GarmentArt } from './GarmentArt';

/** "Brand assets found on SharePoint": federated copies flagged until moved into bDAM. */
export function SharePointView() {
  const [moved, setMoved] = useState<Set<string>>(new Set());
  const left = sharepointFiles.length - moved.size;
  return (
    <section aria-label="Brand assets found on SharePoint">
      <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-mist pb-4">
        <p><span data-testid="leakage" className="num font-display text-5xl font-bold text-ink">{left}</span> <span className="text-sm text-graphite">brand assets outside bDAM</span></p>
        <p className="text-sm text-graphite">Found through Content Federation Service. Copies stay flagged until moved.</p>
      </div>
      <ul className="mt-4 grid gap-3 md:grid-cols-2">
        {sharepointFiles.map((f, i) => {
          const done = moved.has(f.id);
          return (
            <li key={f.id} className="grid grid-cols-[4.5rem_minmax(0,1fr)] gap-4 rounded-[var(--radius-card)] border border-mist p-3">
              <div className="overflow-hidden rounded-[8px]"><GarmentArt asset={f} index={i} /></div>
              <div className="min-w-0 space-y-2">
                <p className="truncate font-semibold">{f.name}</p>
                <p className="text-xs text-graphite">SharePoint · {f.site}</p>
                {done ? (
                  <>
                    <span className="badge badge-cleared">Moved to bDAM</span>
                    <dl aria-label={`Metadata for ${f.name}`} className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-x-3 gap-y-1 text-xs">
                      {Object.entries(f.suggested).map(([k, v]) => (<Fragment key={k}><dt className="text-graphite">{k}</dt><dd>{v}</dd></Fragment>))}
                    </dl>
                  </>
                ) : (
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="badge badge-review">Not governed</span>
                    <button type="button" className="btn min-h-9 px-4 text-sm" onClick={() => setMoved((m) => new Set(m).add(f.id))}>
                      Move to bDAM<span className="sr-only">: {f.name}</span>
                    </button>
                  </div>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
