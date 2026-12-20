import type { Case } from './types';

export const casesLabel = 'Allegations as reported';

export const cases: Case[] = [
  { brand: 'Jockey', summary: 'A model alleged his image was used long after a one-year contract ended.', sourceId: 6 },
  { brand: 'Clairol', summary: 'A model alleged her photo stayed on packaging for years after her contract expired.', sourceId: 7 },
  // Updated from the spec: the case was refiled after the private-settlement talk; source 12 reports the brand's position.
  { brand: 'Rainbow Shops', when: 'May 2026', summary: 'A model alleged AI-altered images of her were used after her contract expired. The brand says its model release covers the edits.', sourceId: 8, also: [12] },
  { brand: 'RomperJack', when: 'Nov 2026', summary: 'A model alleged an apparel brand turned 2021 shoot photos into AI-generated ads.', sourceId: 9 },
];

export const aiAct = {
  date: '2 August 2026.',
  body: 'EU AI Act Article 50 transparency rules now cover AI-generated or AI-manipulated marketing visuals, with fines up to €15 million or 3% of worldwide turnover. Can your DAM tell you which assets were AI-altered?',
  sourceId: 10,
};
