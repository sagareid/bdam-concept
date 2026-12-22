// Section 6b: what ships in the first quarter. Copy is the brief's.

export interface Q1Card { title: string; body: string; flow?: string[] }

export const q1Cards: Q1Card[] = [
  { title: 'Rights as required, structured fields', body: 'In Nuxeo: talent, markets, channels, expiry and AI-edit type, mandatory before “approved”. Consumer colorway names mapped to factory codes.' },
  {
    title: 'The rights-expiry loop, end to end',
    flow: ['Contract terms from DocuSign', 'Minimal ECE ontology', 'Nuxeo assets', 'At expiry: Scene7 unpublish and CDN purge'],
    body: 'Under a Legal-approved policy; owners alerted 30, 14 and 7 days ahead. Extends the existing expiry workflow.',
  },
  { title: 'A lighter upload', body: '3 required fields at upload, AI-suggested tags confirmed by the librarian, and an agency delivery route into bDAM.' },
  { title: 'Search that shows status', body: 'Facets for final, market, channel and AI-edited; duplicate “Final” folders cleaned up.' },
  { title: 'Baselines for every metric', body: 'Every benefit metric below gets a measured starting point before anything ships.' },
];

export const contractRules = {
  title: 'Contract rules',
  body: 'Signed DocuSign version is the record. SharePoint-only contracts are extracted but marked unverified until Legal confirms. Only usage terms are extracted; fees and personal details stay in the source. An ambiguous term means “needs review”, and the asset isn’t cleared for paid or external use.',
};

export const roadmap: { release: string; when: string; items: string }[] = [
  { release: 'R1', when: 'Q1', items: 'Rights-expiry loop, lighter upload, status search.' },
  { release: 'R2', when: 'Next', items: 'Discovery and ingestion agents, SharePoint-to-bDAM workflow.' },
  { release: 'R3', when: 'Later', items: 'Brand check and distribution agents; performance insight offered to marketing analytics.' },
];

export const notDo = [
  'No new platform alongside Nuxeo.',
  'No automated publishing without human approval.',
  'Creative intelligence handed to marketing analytics as a recommendation, not built by bDAM.',
  'No extracting legacy contracts before Legal agrees the field model.',
];

export const risks: { risk: string; mitigation: string }[] = [
  { risk: 'Contract extraction accuracy', mitigation: 'Legal review; start with new contracts.' },
  { risk: 'Ontology ownership', mitigation: 'A librarian-run change process.' },
  { risk: 'Federation becoming permanent shadow storage', mitigation: 'A leakage metric.' },
  { risk: 'Platform maturity', mitigation: 'ECE GA since June 2026; pilot first, keep ontology definitions exportable.' },
];
