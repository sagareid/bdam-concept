import type { SectionId } from './types';

export const headlines: Record<SectionId, string> = {
  hero: "Find the right asset. Know you're allowed to use it.",
  day: 'A routine image request takes 2.5 hours instead of 10 minutes.',
  problems: 'Five problems, and every one is a missing link between systems.',
  evidence: "It isn't one company's problem. The industry data points the same way.",
  gap: 'Good tools exist, but each one sees only its own system.',
  solution: "An ontology that makes the DAM answer 'Can I use this?'",
  try: 'Try it: ask the DAM.',
  benefits: 'Benefits, measured on the metrics the role already owns.',
  why: "Why I'm the right person to build this.",
  cta: "Let's talk about bDAM.",
};

export const evidenceSubhead = 'Rights failures are being caught by outsiders, and AI is making them worse.';

export const hero = {
  subhead: 'An ontology layer for the brand DAM that links every image to its product, talent contract, markets, channels, AI edits, brand fit and performance, so search returns only assets that are approved and cleared, and shows why.',
  context: 'A product concept for the Senior Product Manager, Brand DAM role',
  tags: ['Rights and AI provenance', 'Findability', 'Brand score', 'Creative intelligence'],
};

export const nav = [
  { id: 'problems', label: 'The problem' },
  { id: 'evidence', label: 'Evidence' },
  { id: 'gap', label: 'The gap' },
  { id: 'solution', label: 'Solution' },
  { id: 'try', label: 'Try it' },
  { id: 'why', label: 'Why me' },
] as const;
