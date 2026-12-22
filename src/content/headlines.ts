import type { SectionId } from './types';

export const headlines: Record<SectionId, string> = {
  hero: 'Find the right asset. Know you’re allowed to use it.',
  day: 'A routine image request takes 2.5 hours instead of 10 minutes.',
  problems: 'Five problems, and every one is a missing link between systems.',
  evidence: 'It isn’t one company’s problem. The industry data points the same way.',
  law: '2 August 2026.',
  gap: 'Good tools exist, but each one sees only its own system.',
  layer: 'The North Star: an agentic layer where people ask and agents do the work, with approval where it matters.',
  q1: 'What I’d ship in my first quarter, on Nuxeo as it is today.',
  try: 'Try it: ask the DAM.',
  benefits: 'Benefits, measured on the metrics the role already owns.',
  why: 'Why I’m the right person to build this.',
  talk: 'Let’s talk about bDAM.',
};

export const evidenceSubhead = 'Rights failures are being caught by outsiders, and AI is making them worse.';

export const hero = {
  context: 'A product concept for the Senior Product Manager, Brand DAM role',
  subhead: 'An agentic layer on the brand DAM, built on the Hyland platform bDAM already runs on. It links every image to its product, talent contract, markets, channels and AI edits, so search returns only cleared assets, and expired ones come down everywhere, on time.',
  primary: { label: 'See the problem', href: '#day' },
  secondary: { label: 'Explore the layers', href: '#layer' },
  tags: ['Rights and AI provenance', 'Findability', 'Agentic workflows', 'Human approval where it matters'],
};

export const nav: { id: SectionId; label: string }[] = [
  { id: 'day', label: 'The problem' },
  { id: 'evidence', label: 'Evidence' },
  { id: 'gap', label: 'The gap' },
  { id: 'layer', label: 'The layer' },
  { id: 'q1', label: 'Q1 plan' },
  { id: 'try', label: 'Try it' },
  { id: 'why', label: 'Why me' },
];

export const navName = 'Sagar Eidnani · bDAM concept';
