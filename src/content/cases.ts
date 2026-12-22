import type { Case } from './types';

export const casesLabel = 'Allegations as reported';

// Wording checked against sources 6–9 (cleared/index.html, 2026-12-20).
export const cases: Case[] = [
  { brand: 'Jockey', summary: 'A model alleged an image of them was used long after a one-year contract ended.', sourceId: 6 },
  { brand: 'Clairol', summary: 'A model alleged her photo stayed on packaging for years after her contract expired.', sourceId: 7 },
  { brand: 'Rainbow Shops', when: 'May 2026', summary: 'A model alleged AI-altered images of her were used after her contract expired. The brand says its model release covers the edits.', sourceId: 8 },
  { brand: 'RomperJack', when: 'Nov 2026', summary: 'A model alleged photos from a 2021 shoot were turned into AI-generated ads.', sourceId: 9 },
];

export const aiAct = {
  date: '2 August 2026.',
  body: 'EU AI Act Article 50 now requires AI “deep fakes”, realistic content that resembles real people, places or objects and could pass as authentic, to be disclosed. Standard assistive edits are exempt. To know which assets need a label, a brand has to record which were AI-altered, and how.',
  sourceLabel: 'European Commission, AI Act Article 50',
  sourceId: 10,
};
