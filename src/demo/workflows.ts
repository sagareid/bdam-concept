import type { DemoAsset, Result } from './engine';
import { checks, k, perf } from './assets';

// Synthetic data for the two workflow chips. Demo "today" is 20 Dec 2026, so tomorrow is 21 Dec.

export const expiryTalent = 'Talent J';
export const expiryPolicy = 'Hard expiry, pre-approved by Legal';

const j = (over: Partial<DemoAsset> & Pick<DemoAsset, 'id' | 'title' | 'garment' | 'colour'>): DemoAsset => ({
  scene: 'outdoor, city', chips: [], source: 'Shoot FW26-05', aiEdit: null, brandScore: 82, checks: checks('none', 82),
  performance: perf(71, 63, 68), fit: 76, perf: 70,
  talent: { name: expiryTalent, contract: k({ expires: '2026-12-21' }) },
  ...over,
});

export const expiryAssets: Result[] = [
  { ...j({ id: 'X1', title: 'Run jacket, EU homepage banner', garment: 'jacket', colour: 'black' }), status: 'blocked', reason: 'Contract ends at midnight' },
  { ...j({ id: 'X2', title: 'Run short, product page hero', garment: 'short', colour: 'mid', scene: 'studio' }), status: 'blocked', reason: 'Contract ends at midnight' },
  { ...j({ id: 'X3', title: 'Run tee, track warm-up', garment: 'tee', colour: 'light', scene: 'outdoor, track' }), status: 'review', reason: 'Ambiguous term: “digital use” doesn’t name paid social' },
];

export interface SharePointFile {
  id: string;
  name: string;
  site: string;
  garment: DemoAsset['garment'];
  colour: DemoAsset['colour'];
  suggested: { Product: string; Colorway: string; Campaign: string; Talent: string; Rights: string };
}

export const sharepointFiles: SharePointFile[] = [
  { id: 'S1', name: 'FINAL_v3_legging_hero.tif', site: 'Studio / SS27 shoots', garment: 'legging', colour: 'black', suggested: { Product: 'High-rise yoga legging', Colorway: 'Black', Campaign: 'SS27 Studio', Talent: 'Talent A', Rights: 'From contract: EMEA, APAC, NA to 31 Mar 2027' } },
  { id: 'S2', name: 'agency_delivery_jacket_02.jpg', site: 'Agency drop / Run', garment: 'jacket', colour: 'mid', suggested: { Product: 'Lightweight run jacket', Colorway: 'Slate', Campaign: 'SS27 Run', Talent: 'Talent F', Rights: 'From contract: all markets to 31 Mar 2027' } },
  { id: 'S3', name: 'bra_bg_extended_AI.png', site: 'Retouch / Working files', garment: 'bra', colour: 'mid', suggested: { Product: 'Training bra', Colorway: 'Slate', Campaign: 'SS27 Train', Talent: 'Talent B', Rights: 'From contract: AI edits allowed; disclosure label needed' } },
  { id: 'S4', name: 'hoodie_park_selects.psd', site: 'Studio / FW26 shoots', garment: 'hoodie', colour: 'light', suggested: { Product: 'Hoodie', Colorway: 'Bone', Campaign: 'FW26 Everyday', Talent: 'Talent E', Rights: 'From contract: no AI edits' } },
  { id: 'S5', name: 'flatlay_legging_crop_16x9.jpg', site: 'E-commerce / Uploads', garment: 'legging', colour: 'black', suggested: { Product: 'High-rise yoga legging', Colorway: 'Black', Campaign: 'SS27 Studio', Talent: 'None', Rights: 'No talent; brand use' } },
];
