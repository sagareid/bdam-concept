import { advice, explainRights, quadrant, quadrantInfo, type Result, type SearchContext } from '@/demo/engine';
import { cn } from '@/lib/utils';
import { GarmentArt } from './GarmentArt';
import { StatusBadge } from './StatusBadge';

/** Everything about the selected asset, shown beside the matrix. */
export function AssetDetails({ result: r, context, hidden }: { result: Result; context: SearchContext; hidden: boolean }) {
  const q = quadrantInfo[quadrant(r)];
  const checks = explainRights(r, context);
  return (
    <section aria-label="Asset details" aria-live="polite" className="flex flex-col gap-5">
      <div className="grid grid-cols-[5rem_minmax(0,1fr)] gap-4">
        <div className="overflow-hidden rounded-[3px] border border-rule"><GarmentArt asset={r} /></div>
        <div className="space-y-2">
          <StatusBadge status={r.status} />
          <h3 className="h-title font-display">{r.title}</h3>
          <p className="text-xs text-muted">{r.talent ? r.talent.name : 'No person in the image'}, from {r.source}</p>
          {hidden && <p className="text-xs text-muted">Hidden from the rights-aware results.</p>}
        </div>
      </div>

      <p className="border-l-2 border-accent pl-4 text-ink">{advice(r, context)}</p>

      <div className="grid grid-cols-3 gap-3 border-y border-rule py-3 text-sm">
        <div><p className="label">Quadrant</p><p className="mt-0.5 font-medium text-ink">{q.label}</p></div>
        <p className="text-ink-2"><span className="label block">Fit</span><span className="num text-ink">Brand fit {r.fit}</span></p>
        <p className="text-ink-2"><span className="label block">Results</span><span className="num text-ink">Performance {r.perf}</span></p>
      </div>

      <div>
        <h4 className="font-medium text-ink">Rights checks for {context.market} on {context.channel}</h4>
        <ol aria-label="Checks" className="set mt-2">
          {checks.map((c) => (
            <li key={c.rule} className="grid grid-cols-[3.25rem_minmax(0,1fr)] gap-3 py-2 text-sm">
              <span className={cn('font-medium', c.pass ? 'text-cleared' : c.onFail === 'review' ? 'text-ink' : 'text-blocked')}>
                {c.pass ? 'Pass' : c.onFail === 'review' ? 'Check' : 'Fail'}
              </span>
              <span><span className="block font-medium text-ink">{c.rule}</span><span className="text-ink-2">{c.detail}</span></span>
            </li>
          ))}
        </ol>
      </div>

      <div>
        <h4 className="font-medium text-ink">Brand score <span className="num">{r.brandScore}/100 against guideline v3</span></h4>
        <ul className="mt-2 grid gap-1 text-sm sm:grid-cols-2">
          {r.checks.map((c) => (
            <li key={c.label} className="flex gap-2">
              <span className={c.pass ? 'text-cleared' : 'text-blocked'}>{c.pass ? 'Pass' : 'Fail'}</span>
              <span className="text-ink-2">{c.label}</span>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h4 className="font-medium text-ink">Performance by market <span className="label">(synthetic index)</span></h4>
        <ul className="mt-2 space-y-1.5">
          {r.performance.map((p) => (
            <li key={p.market} className="grid grid-cols-[3rem_minmax(0,1fr)_2.5rem] items-center gap-2 text-sm">
              <span className="text-ink-2">{p.market}</span>
              <span className="h-2 bg-paper-3"><span className="block h-full bg-ink" style={{ width: `${p.value}%` }} /></span>
              <span className="num text-right text-ink-2">{p.value || 'n/a'}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
