import { useMemo, useState } from 'react';
import { Section } from '@/components/Section';
import { Switch } from '@/components/ui/switch';
import { chips, quadrant, searchAssets, summarise, type ChipId } from '@/demo/engine';
import { headlines } from '@/content';
import { AssetTile } from './AssetTile';
import { AssetMatrix } from './AssetMatrix';
import { AssetDetails } from './AssetDetails';
import { StatusBadge } from './StatusBadge';

const legend = [
  { status: 'cleared', text: 'Contract and AI rules pass. Ready to use.' },
  { status: 'review', text: "Rights pass, but an AI edit isn’t labelled, so a person checks it first." },
  { status: 'blocked', text: 'Using it would break a contract, so the rights-aware search hides it.' },
] as const;

export function TryIt() {
  const [chipId, setChipId] = useState<ChipId>('legging-de');
  const [plain, setPlain] = useState(false);
  const [picked, setPicked] = useState<string | null>(null);
  const chip = chips.find((c) => c.id === chipId)!;
  const results = useMemo(() => searchAssets(chipId, { plain }), [chipId, plain]);
  const everything = useMemo(() => searchAssets(chipId, { plain: true }), [chipId]);
  const sum = useMemo(() => summarise(chipId), [chipId]);
  const selected = everything.find((r) => r.id === picked) ?? results[0];
  const isBest = (r: (typeof results)[number]) => r.status === 'cleared' && quadrant(r) === 'scale';

  return (
    <Section
      id="try"
      band="ink"
      headline={headlines.try}
      intro="Pick a request. The search reads it, finds matching assets, then checks each one against its talent contract and AI-edit rules before showing you anything."
    >
      <p className="tag mt-6">Synthetic demo data</p>

      <div className="sheet crop mt-8 text-ink">
        <div className="flex items-center justify-between border-b border-rule px-5 py-3">
          <p className="font-medium">bDAM search</p>
          <p className="label">Rights-aware</p>
        </div>
        <div className="space-y-6 p-5">
          <div className="space-y-3">
            <div className="flex min-h-12 items-center gap-3 rounded-[3px] border border-muted bg-paper px-4">
              <span className="label">Request</span>
              <span className="truncate text-ink">{chip.label}</span>
            </div>
            <div className="flex flex-wrap gap-2" aria-label="Suggested requests" role="group">
              {chips.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  aria-pressed={c.id === chipId}
                  onClick={() => { setChipId(c.id); setPicked(null); }}
                  className="btn min-h-10 whitespace-normal border-ink text-left text-sm text-ink aria-pressed:bg-ink aria-pressed:text-paper"
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          <ol aria-label="How the search worked" className="grid gap-px overflow-hidden rounded-[3px] border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-4">
            <li className="bg-paper p-4">
              <p className="label">Step 1</p>
              <p className="mt-1 font-medium">Read your request</p>
              <dl className="mt-2 space-y-1 text-sm">
                {chip.reads.map((r) => (
                  <div key={r.label} className="grid grid-cols-[4.75rem_minmax(0,1fr)] gap-2">
                    <dt className="text-muted">{r.label}</dt><dd className="text-ink">{r.value}</dd>
                  </div>
                ))}
              </dl>
            </li>
            <li className="bg-paper p-4">
              <p className="label">Step 2</p>
              <p className="mt-1 font-medium">Found {sum.matched} matching assets</p>
              <p className="mt-2 text-sm text-ink-2">Matched on product, colour and scene tags, the way any DAM search does.</p>
            </li>
            <li className="bg-paper p-4">
              <p className="label">Step 3</p>
              <p className="mt-1 font-medium">Checked the rights on each</p>
              <p className="mt-2 text-sm text-ink-2">Talent contract dates, markets and channels, then the AI-edit rules.</p>
              <p className="num mt-2 text-sm text-ink">{sum.cleared} cleared, {sum.review} need review, {sum.blocked} blocked</p>
            </li>
            <li className="bg-paper p-4">
              <p className="label">Step 4</p>
              {plain ? (
                <>
                  <p className="mt-1 font-medium">Showed all {sum.matched}, as a plain search would</p>
                  <p className="mt-2 text-sm text-ink-2">Blocked assets are mixed in. Without the rights layer, nothing would tell you which ones you can’t use.</p>
                </>
              ) : (
                <>
                  <p className="mt-1 font-medium">Showed you {results.length}</p>
                  <p className="mt-2 text-sm text-ink-2">Cleared first, then those a person must check.{sum.blockedReasons.length ? ' Hidden, and why:' : ' Nothing was hidden.'}</p>
                  {sum.blockedReasons.length > 0 && (
                    <ul className="mt-1 space-y-0.5 text-sm text-ink">
                      {sum.blockedReasons.map((b) => <li key={b.reason}>{b.reason}{b.count > 1 ? `, ${b.count} assets` : ''}</li>)}
                    </ul>
                  )}
                </>
              )}
            </li>
          </ol>



          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-rule pt-4">
            <label className="flex items-center gap-3 text-sm text-ink">
              <Switch checked={plain} onCheckedChange={setPlain} aria-label="Compare with a plain search" />
              Compare with a plain search
            </label>
            <p className="text-sm text-ink-2" aria-live="polite">
              {results.length} results. Select one to see it on the matrix.
            </p>
          </div>

          <ul aria-label="Results" className="grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-7">
            {results.map((r, i) => (
              <li key={r.id}>
                <AssetTile result={r} index={i} selected={r.id === selected?.id} best={isBest(r)} onSelect={() => setPicked(r.id)} />
              </li>
            ))}
          </ul>

          <div className="grid gap-10 border-t border-rule pt-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
            <figure>
              <figcaption>
                <p className="h-title font-display">Brand fit against performance</p>
                <p className="mt-1 text-sm text-ink-2">Every asset that matched, blocked ones included, coloured by rights status. Top right and green is a best pick.</p>
              </figcaption>
              <ul aria-label="What the statuses mean" className="mt-4 grid gap-3 text-sm sm:grid-cols-3">
            {legend.map((l) => (
              <li key={l.status} className="flex flex-col items-start gap-1.5">
                <StatusBadge status={l.status} />
                <span className="text-ink-2">{l.text}</span>
              </li>
            ))}
          </ul>
              <div className="mt-6">
                <AssetMatrix points={everything} selected={selected?.id ?? null} onSelect={setPicked} />
              </div>
            </figure>
            {selected && <AssetDetails result={selected} context={chip.context} hidden={!plain && selected.status === 'blocked'} />}
          </div>
        </div>
      </div>
    </Section>
  );
}
