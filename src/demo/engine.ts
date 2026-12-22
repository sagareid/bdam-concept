import { assets } from './assets';

export type Status = 'cleared' | 'blocked' | 'review';
/** Requests that run a rights-aware search. */
export type ChipId = 'legging-de' | 'genai';
/** Every request chip in the demo: two searches and two workflows. */
export type RequestId = ChipId | 'expire' | 'sharepoint';
export type Garment = 'legging' | 'jacket' | 'bra' | 'short' | 'tee' | 'hoodie';

export interface Contract { markets: string[]; channels: string[]; expires: string; aiEditsAllowed: boolean }
export interface DemoAsset {
  id: string;
  title: string;
  garment: Garment;
  colour: 'black' | 'light' | 'mid';
  scene: string;
  chips: ChipId[];
  talent: { name: string; contract: Contract } | null;
  source: string;
  aiEdit: { change: string; disclosed: boolean } | null;
  brandScore: number;
  checks: { label: string; pass: boolean; note?: string }[];
  performance: { market: string; value: number }[];
  /** Brand fit and performance, 0–100, for the 2×2. */
  fit: number;
  perf: number;
}
export interface SearchContext { market: string; channel: string; date: string }
export interface Verdict { status: Status; reason?: string }
export type Result = DemoAsset & Verdict;

export interface Chip { id: ChipId; label: string; context: SearchContext; reads: { label: 'Product' | 'Market' | 'Channel' | 'Use date'; value: string }[] }

export const chips: Chip[] = [
  {
    id: 'legging-de', label: 'Black high-rise legging, Germany, Instagram, next month',
    context: { market: 'EMEA', channel: 'Instagram', date: '2027-01-20' },
    reads: [
      { label: 'Product', value: 'Black high-rise legging' },
      { label: 'Market', value: 'Germany, in the EMEA region' },
      { label: 'Channel', value: 'Instagram' },
      { label: 'Use date', value: '20 Jan 2027, next month' },
    ],
  },
  {
    id: 'genai', label: 'Assets edited with generative AI',
    context: { market: 'EMEA', channel: 'Web', date: '2026-12-20' },
    reads: [
      { label: 'Product', value: 'Any asset with a generative AI edit' },
      { label: 'Market', value: 'EMEA, your default' },
      { label: 'Channel', value: 'Web, your default' },
      { label: 'Use date', value: '20 Dec 2026, today' },
    ],
  },
];

export const requestChips: { id: RequestId; label: string }[] = [
  { id: 'legging-de', label: chips[0].label },
  { id: 'genai', label: chips[1].label },
  { id: 'expire', label: 'Contract expires tomorrow' },
  { id: 'sharepoint', label: 'Brand assets found on SharePoint' },
];

export { expiryAssets, expiryPolicy, expiryTalent, sharepointFiles, type SharePointFile } from './workflows';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export function shortDate(iso: string): string {
  const [, m, d] = iso.split('-').map(Number);
  return `${d} ${MONTHS[m - 1]}`;
}

export function longDate(iso: string): string {
  return `${shortDate(iso)} ${iso.slice(0, 4)}`;
}

export interface RuleCheck { rule: string; pass: boolean; detail: string; onFail: 'blocked' | 'review' }

/** Every rule the search applies to one asset, in order, in plain words. */
export function explainRights(asset: DemoAsset, ctx: SearchContext): RuleCheck[] {
  const out: RuleCheck[] = [];
  const t = asset.talent;
  const use = longDate(ctx.date);
  if (t) {
    const c = t.contract;
    out.push(c.expires >= ctx.date
      ? { rule: 'Contract in date', pass: true, detail: `${t.name}'s contract runs to ${longDate(c.expires)}, after the ${use} use date.`, onFail: 'blocked' }
      : { rule: 'Contract in date', pass: false, detail: `${t.name}'s contract ended ${longDate(c.expires)}, before the ${use} use date.`, onFail: 'blocked' });
    out.push({ rule: 'Market covered', pass: c.markets.includes(ctx.market), detail: `The contract covers ${c.markets.join(', ')}; this request needs ${ctx.market}.`, onFail: 'blocked' });
    out.push({ rule: 'Channel covered', pass: c.channels.includes(ctx.channel), detail: `The contract covers ${c.channels.join(', ')}; this request needs ${ctx.channel}.`, onFail: 'blocked' });
    if (asset.aiEdit) out.push(c.aiEditsAllowed
      ? { rule: 'AI edits allowed', pass: true, detail: 'The contract allows AI edits to this image.', onFail: 'blocked' }
      : { rule: 'AI edits allowed', pass: false, detail: 'The contract does not allow AI edits, and this image has one.', onFail: 'blocked' });
  } else {
    out.push({ rule: 'Talent rights', pass: true, detail: 'No person appears, so no talent contract applies.', onFail: 'blocked' });
  }
  out.push(!asset.aiEdit
    ? { rule: 'AI edit disclosed', pass: true, detail: 'No AI edit, so nothing to disclose.', onFail: 'review' }
    : asset.aiEdit.disclosed
      ? { rule: 'AI edit disclosed', pass: true, detail: `The edit is labelled: ${asset.aiEdit.change.toLowerCase()}.`, onFail: 'review' }
      : { rule: 'AI edit disclosed', pass: false, detail: `The edit is not labelled: ${asset.aiEdit.change.toLowerCase()}. A person checks it before it runs.`, onFail: 'review' });
  return out;
}

/** Rights rules, checked in order; the first failure wins. */
export function evaluateRights(asset: DemoAsset, ctx: SearchContext): Verdict {
  const c = asset.talent?.contract;
  if (c) {
    if (c.expires < ctx.date) return { status: 'blocked', reason: `Contract expired ${shortDate(c.expires)}` };
    if (!c.markets.includes(ctx.market)) return { status: 'blocked', reason: `Not cleared for ${ctx.market}` };
    if (!c.channels.includes(ctx.channel)) return { status: 'blocked', reason: `Not cleared for ${ctx.channel}` };
    if (asset.aiEdit && !c.aiEditsAllowed) return { status: 'blocked', reason: 'AI edit not permitted by talent contract' };
  }
  if (asset.aiEdit && !asset.aiEdit.disclosed) return { status: 'review', reason: 'AI-edited, disclosure missing' };
  return { status: 'cleared' };
}

const order: Record<Status, number> = { cleared: 0, review: 1, blocked: 2 };

/** A chip's results. The rights-aware search drops blocked assets; a plain search keeps them. */
export function searchAssets(chipId: ChipId, opts: { plain: boolean }, pool: DemoAsset[] = assets): Result[] {
  const chip = chips.find((c) => c.id === chipId)!;
  return pool
    .filter((a) => a.chips.includes(chipId))
    .map((a) => ({ ...a, ...evaluateRights(a, chip.context) }))
    .filter((r) => opts.plain || r.status !== 'blocked')
    .sort((a, b) => order[a.status] - order[b.status] || b.fit + b.perf - (a.fit + a.perf));
}

/** What the search did for one request: how many matched, their verdicts, and why blocked ones were hidden. */
export function summarise(chipId: ChipId, pool: DemoAsset[] = assets) {
  const all = searchAssets(chipId, { plain: true }, pool);
  const count = (st: Status) => all.filter((r) => r.status === st).length;
  const reasons = new Map<string, number>();
  for (const r of all) if (r.status === 'blocked') reasons.set(r.reason!, (reasons.get(r.reason!) ?? 0) + 1);
  return {
    matched: all.length, cleared: count('cleared'), review: count('review'), blocked: count('blocked'),
    blockedReasons: [...reasons].map(([reason, n]) => ({ reason, count: n })),
  };
}

export type Quadrant = 'scale' | 'rework' | 'investigate' | 'retire';

/** Where an asset sits on the brand fit (x) × performance (y) matrix, split at 50. */
export function quadrant(a: Pick<DemoAsset, 'fit' | 'perf'>): Quadrant {
  if (a.fit >= 50) return a.perf >= 50 ? 'scale' : 'rework';
  return a.perf >= 50 ? 'investigate' : 'retire';
}

export const quadrantInfo: Record<Quadrant, { label: string; action: string }> = {
  scale: { label: 'Scale', action: 'On brand and performing. Use it, and use it more.' },
  rework: { label: 'Rework', action: 'On brand but underperforming. Try a new crop, placement or market.' },
  investigate: { label: 'Investigate: should guidelines change?', action: 'Performing but off brand. Worth asking whether the guideline is right.' },
  retire: { label: 'Retire', action: 'Off brand and underperforming. Retire it.' },
};

/** What to do with this asset for this request. Rights always come before performance. */
export function advice(r: Result, ctx: SearchContext): string {
  const q = quadrant(r);
  if (r.status === 'blocked') return `This asset can’t be used for ${ctx.market} on ${ctx.channel}, however well it scores. ${r.reason}.`;
  if (r.status === 'review') return `Add the AI disclosure first, then: ${quadrantInfo[q].action.charAt(0).toLowerCase()}${quadrantInfo[q].action.slice(1)}`;
  if (q === 'scale') return `Best pick for this request. ${quadrantInfo.scale.action}`;
  return `Cleared to use. ${quadrantInfo[q].action}`;
}
