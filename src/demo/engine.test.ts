import { describe, it, expect } from 'vitest';
import { evaluateRights, searchAssets, chips, requestChips, expiryAssets, expiryPolicy, sharepointFiles, type DemoAsset } from './engine';
import { assets } from './assets';

const ctx = { market: 'EMEA', channel: 'Instagram', date: '2027-01-20' };

function asset(over: Partial<DemoAsset> = {}): DemoAsset {
  return {
    id: 'x', title: 'High-rise yoga legging', garment: 'legging', colour: 'black', scene: 'studio', chips: [],
    talent: { name: 'Talent T1', contract: { markets: ['EMEA', 'APAC', 'NA'], channels: ['Instagram', 'Paid social', 'Web'], expires: '2027-03-31', aiEditsAllowed: true } },
    source: 'Shoot FW26-04', aiEdit: null, brandScore: 86, checks: [], performance: [], fit: 50, perf: 50,
    ...over,
  };
}

describe('evaluateRights', () => {
  it('an expired contract is blocked with the expiry date', () => {
    const a = asset({ talent: { name: 'T', contract: { ...asset().talent!.contract, expires: '2026-12-14' } } });
    expect(evaluateRights(a, ctx)).toEqual({ status: 'blocked', reason: 'Contract expired 14 Dec' });
  });

  it('a market outside the contract is blocked', () => {
    const a = asset({ talent: { name: 'T', contract: { ...asset().talent!.contract, markets: ['NA', 'APAC'] } } });
    expect(evaluateRights(a, ctx)).toEqual({ status: 'blocked', reason: 'Not cleared for EMEA' });
  });

  it('a channel outside the contract is blocked', () => {
    const a = asset({ talent: { name: 'T', contract: { ...asset().talent!.contract, channels: ['Web'] } } });
    expect(evaluateRights(a, ctx)).toEqual({ status: 'blocked', reason: 'Not cleared for Instagram' });
  });

  it('an AI edit the talent contract does not permit is blocked', () => {
    const a = asset({
      talent: { name: 'T', contract: { ...asset().talent!.contract, aiEditsAllowed: false } },
      aiEdit: { change: 'Generative fill: extended background', disclosed: true },
    });
    expect(evaluateRights(a, ctx)).toEqual({ status: 'blocked', reason: 'AI edit not permitted by talent contract' });
  });

  it('an AI edit without disclosure needs review', () => {
    const a = asset({ aiEdit: { change: 'Generative fill: sky replaced', disclosed: false } });
    expect(evaluateRights(a, ctx)).toEqual({ status: 'review', reason: 'AI-edited, disclosure missing' });
  });

  it('a compliant asset is cleared', () => {
    expect(evaluateRights(asset(), ctx)).toEqual({ status: 'cleared' });
  });

  it('expiry is checked before market (first failure wins)', () => {
    const a = asset({ talent: { name: 'T', contract: { ...asset().talent!.contract, expires: '2026-12-14', markets: ['NA'] } } });
    expect(evaluateRights(a, ctx).reason).toBe('Contract expired 14 Dec');
  });

  it('an asset with no talent has no contract limits', () => {
    expect(evaluateRights(asset({ talent: null }), ctx)).toEqual({ status: 'cleared' });
  });
});

describe('searchAssets', () => {
  it('excludes blocked assets unless plain search is on', () => {
    for (const chip of chips) {
      const smart = searchAssets(chip.id, { plain: false });
      const plain = searchAssets(chip.id, { plain: true });
      expect(smart.some((r) => r.status === 'blocked')).toBe(false);
      expect(plain.length).toBeGreaterThan(smart.length);
      expect(plain.some((r) => r.status === 'blocked')).toBe(true);
    }
  });

  it('each chip returns 6–8 assets in a plain search', () => {
    for (const chip of chips) {
      const n = searchAssets(chip.id, { plain: true }).length;
      expect(n, chip.id).toBeGreaterThanOrEqual(6);
      expect(n, chip.id).toBeLessThanOrEqual(8);
    }
  });

  it('every status and every spec reason appears across the chips', () => {
    const all = chips.flatMap((c) => searchAssets(c.id, { plain: true }));
    const reasons = new Set(all.map((r) => r.reason));
    for (const r of ['Contract expired 14 Dec', 'Not cleared for EMEA', 'AI edit not permitted by talent contract', 'AI-edited, disclosure missing']) {
      expect(reasons.has(r), r).toBe(true);
    }
    expect(new Set(all.map((r) => r.status))).toEqual(new Set(['cleared', 'blocked', 'review']));
  });

  it('the four request chips use the brief labels; two of them are searches', () => {
    expect(requestChips.map((c) => c.label)).toEqual([
      'Black high-rise legging, Germany, Instagram, next month',
      'Assets edited with generative AI',
      'Contract expires tomorrow',
      'Brand assets found on SharePoint',
    ]);
    expect(chips.map((c) => c.id)).toEqual(['legging-de', 'genai']);
  });

  it('the generative AI chip returns only assets with an AI edit', () => {
    expect(searchAssets('genai', { plain: true }).every((r) => r.aiEdit !== null)).toBe(true);
  });

  it('a contract expiring tomorrow affects three assets, one with an ambiguous term for review', () => {
    expect(expiryAssets).toHaveLength(3);
    expect(expiryAssets.filter((a) => a.status === 'review')).toHaveLength(1);
    expect(expiryAssets.every((a) => a.talent?.name === 'Talent J')).toBe(true);
    expect(expiryPolicy).toBe('Hard expiry, pre-approved by Legal');
  });

  it('five SharePoint files are not governed, each with pre-filled metadata', () => {
    expect(sharepointFiles).toHaveLength(5);
    for (const f of sharepointFiles) expect(Object.keys(f.suggested)).toEqual(['Product', 'Colorway', 'Campaign', 'Talent', 'Rights']);
  });

  it('about 20 synthetic items in all', () => {
    const n = assets.length + expiryAssets.length + sharepointFiles.length;
    expect(n).toBeGreaterThanOrEqual(18);
    expect(n).toBeLessThanOrEqual(22);
  });
});

import { explainRights, summarise, longDate, evaluateRights as ev, chips as allChips } from './engine';
import { assets as pool } from './assets';

describe('explaining a verdict', () => {
  const de = allChips.find((c) => c.id === 'legging-de')!.context;
  const byId = (id: string) => pool.find((a) => a.id === id)!;

  it('formats dates in full', () => {
    expect(longDate('2027-03-31')).toBe('31 Mar 2027');
  });

  it('an expired contract fails the first check and says both dates', () => {
    const checks = explainRights(byId('L3'), de);
    expect(checks[0]).toMatchObject({ rule: 'Contract in date', pass: false, onFail: 'blocked' });
    expect(checks[0].detail).toMatch(/14 Dec 2026/);
    expect(checks[0].detail).toMatch(/20 Jan 2027/);
  });

  it('an image with no person says no talent contract applies', () => {
    const checks = explainRights(byId('L7'), de);
    expect(checks[0]).toMatchObject({ rule: 'Talent rights', pass: true });
    expect(checks.some((c) => c.rule === 'Contract in date')).toBe(false);
  });

  it('every verdict agrees with its checks, for every asset and request', () => {
    for (const chip of allChips) for (const a of pool.filter((x) => x.chips.includes(chip.id))) {
      const checks = explainRights(a, chip.context);
      const expected = checks.some((c) => !c.pass && c.onFail === 'blocked') ? 'blocked'
        : checks.some((c) => !c.pass && c.onFail === 'review') ? 'review' : 'cleared';
      expect(ev(a, chip.context).status, `${chip.id} ${a.id}`).toBe(expected);
    }
  });

  it('summarises a request: matched, each status, and why assets were hidden', () => {
    const s = summarise('legging-de');
    expect(s).toMatchObject({ matched: 7, blocked: 3 });
    expect(s.cleared + s.review + s.blocked).toBe(7);
    expect(s.blockedReasons.map((r) => r.reason)).toEqual(expect.arrayContaining(['Contract expired 14 Dec', 'Not cleared for EMEA']));
  });

  it('each request says how it was read', () => {
    for (const c of allChips) expect(c.reads.map((r) => r.label)).toEqual(['Product', 'Market', 'Channel', 'Use date']);
  });
});

import { quadrant, advice } from './engine';

describe('the brand fit × performance matrix', () => {
  const de = allChips.find((c) => c.id === 'legging-de')!.context;
  const get = (id: string) => pool.find((a) => a.id === id)!;
  const res = (id: string) => ({ ...get(id), ...ev(get(id), de) });

  it('places each asset in a quadrant at the 50 line', () => {
    expect(quadrant(get('L1'))).toBe('scale');
    expect(quadrant(get('L7'))).toBe('rework');
    expect(quadrant(get('G3'))).toBe('investigate');
    expect(quadrant(get('R5'))).toBe('retire');
  });

  it('advice puts rights before performance', () => {
    expect(advice(res('L3'), de)).toMatch(/can’t be used/);
    expect(advice(res('L1'), de)).toMatch(/^Best pick/);
    expect(advice(res('L5'), de)).toMatch(/disclosure/i);
  });

  it('lists the best picks first', () => {
    const r = searchAssets('legging-de', { plain: false });
    expect(r[0].status).toBe('cleared');
    expect(quadrant(r[0])).toBe('scale');
    expect(r[0].fit + r[0].perf).toBeGreaterThanOrEqual(r[1].status === 'cleared' ? r[1].fit + r[1].perf : 0);
  });
});
