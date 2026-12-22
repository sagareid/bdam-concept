import type { Contract, DemoAsset } from './engine';

// Synthetic demo data. Generic product names only; talent are labelled by code, not by name.
const all = { markets: ['EMEA', 'APAC', 'NA'], channels: ['Instagram', 'Paid social', 'Web'], expires: '2027-03-31', aiEditsAllowed: true };
export const k = (over: Partial<Contract> = {}): Contract => ({ ...all, ...over });
export const checks = (ai: 'ok' | 'missing' | 'none', score: number) => [
  { label: 'Logo placement', pass: true },
  { label: 'Palette', pass: score >= 70 },
  { label: 'Colorway name matches product feed', pass: score >= 60 },
  { label: 'AI disclosure', pass: ai !== 'missing', note: ai === 'none' ? 'No AI edit' : undefined },
  { label: 'Movement reads as real effort', pass: score >= 80, note: 'Judgment check, written reason for human review' },
];
export const perf = (emea: number, apac: number, na: number) => [
  { market: 'EMEA', value: emea }, { market: 'APAC', value: apac }, { market: 'NA', value: na },
];

export const assets: DemoAsset[] = [
  // Chip 1: black high-rise legging, Germany, Instagram, next month
  { id: 'L1', title: 'High-rise yoga legging, black, studio front', garment: 'legging', colour: 'black', scene: 'studio', chips: ['legging-de'], talent: { name: 'Talent A', contract: k() }, source: 'Shoot SS27-02', aiEdit: null, brandScore: 91, checks: checks('none', 91), performance: perf(78, 64, 71), fit: 88, perf: 80 },
  { id: 'L2', title: 'High-rise yoga legging, black, city stride', garment: 'legging', colour: 'black', scene: 'city, evening', chips: ['legging-de'], talent: { name: 'Talent B', contract: k({ expires: '2027-06-30' }) }, source: 'Shoot SS27-02', aiEdit: null, brandScore: 84, checks: checks('none', 84), performance: perf(66, 70, 58), fit: 80, perf: 62 },
  { id: 'L3', title: 'High-rise yoga legging, black, mat flow', garment: 'legging', colour: 'black', scene: 'studio', chips: ['legging-de'], talent: { name: 'Talent C', contract: k({ expires: '2026-12-14' }) }, source: 'Shoot FW26-07', aiEdit: null, brandScore: 89, checks: checks('none', 89), performance: perf(84, 52, 80), fit: 86, perf: 90 },
  { id: 'L4', title: 'High-rise yoga legging, black, side detail', garment: 'legging', colour: 'black', scene: 'studio', chips: ['legging-de'], talent: { name: 'Talent D', contract: k({ markets: ['NA', 'APAC'] }) }, source: 'Shoot FW26-03', aiEdit: null, brandScore: 77, checks: checks('none', 77), performance: perf(0, 61, 73), fit: 72, perf: 55 },
  { id: 'L5', title: 'High-rise yoga legging, black, sunrise run', garment: 'legging', colour: 'black', scene: 'outdoor, morning', chips: ['legging-de', 'genai'], talent: { name: 'Talent A', contract: k() }, source: 'Shoot SS27-02', aiEdit: { change: 'Generative fill: sky replaced', disclosed: false }, brandScore: 82, checks: checks('missing', 82), performance: perf(70, 66, 62), fit: 66, perf: 74 },
  { id: 'L6', title: 'High-rise yoga legging, black, extended crop', garment: 'legging', colour: 'black', scene: 'city', chips: ['legging-de', 'genai'], talent: { name: 'Talent E', contract: k({ aiEditsAllowed: false }) }, source: 'Shoot FW26-07', aiEdit: { change: 'Generative fill: frame extended to 16:9', disclosed: true }, brandScore: 79, checks: checks('ok', 79), performance: perf(72, 60, 68), fit: 70, perf: 71 },
  { id: 'L7', title: 'High-rise yoga legging, black, flat lay', garment: 'legging', colour: 'black', scene: 'flat lay', chips: ['legging-de'], talent: null, source: 'Still life SS27-01', aiEdit: null, brandScore: 74, checks: checks('none', 74), performance: perf(48, 44, 51), fit: 74, perf: 30 },

  { id: 'R5', title: 'Run short, track at dusk', garment: 'short', colour: 'black', scene: 'outdoor, track', chips: ['genai'], talent: { name: 'Talent F', contract: k() }, source: 'Shoot SS27-05', aiEdit: { change: 'Generative fill: crowd removed', disclosed: false }, brandScore: 73, checks: checks('missing', 73), performance: perf(50, 63, 49), fit: 42, perf: 40 },

  // Chip 3: assets edited with generative AI
  { id: 'G1', title: 'Training bra, studio, background extended', garment: 'bra', colour: 'mid', scene: 'studio', chips: ['genai'], talent: { name: 'Talent B', contract: k({ expires: '2027-06-30' }) }, source: 'Shoot SS27-02', aiEdit: { change: 'Generative fill: background extended', disclosed: true }, brandScore: 87, checks: checks('ok', 87), performance: perf(69, 58, 72), fit: 85, perf: 66 },
  { id: 'G2', title: 'Hoodie, park bench, weather changed', garment: 'hoodie', colour: 'light', scene: 'outdoor, park', chips: ['genai'], talent: { name: 'Talent E', contract: k({ aiEditsAllowed: false }) }, source: 'Shoot FW26-07', aiEdit: { change: 'Generative fill: overcast sky made sunny', disclosed: true }, brandScore: 72, checks: checks('ok', 72), performance: perf(57, 49, 61), fit: 55, perf: 58 },
  { id: 'G3', title: 'Lightweight run jacket, colour variant', garment: 'jacket', colour: 'light', scene: 'studio', chips: ['genai'], talent: null, source: 'Still life SS27-01', aiEdit: { change: 'Generative recolour: new colorway', disclosed: false }, brandScore: 64, checks: checks('missing', 64), performance: perf(38, 41, 35), fit: 35, perf: 62 },
];
