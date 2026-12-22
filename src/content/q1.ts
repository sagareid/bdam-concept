// Section 6b: what Q1 looks like. Six building blocks; the end-to-end expiry loop comes after them.

export interface Q1Card { title: string; body: string }

export const q1Cards: Q1Card[] = [
  { title: 'Baseline', body: 'Measure where every benefit metric starts today, before anything ships, so the pilot can show what changed.' },
  { title: 'Understand the tech stack and build the apparel ontology', body: 'Map the systems bDAM depends on and how they connect. Then define a first ontology with the librarians: contract, asset, rendition, market, channel and AI edit.' },
  { title: 'Rights and validity as structured feeds', body: 'Talent, markets, channels, validity dates and AI-edit type arrive as structured data from contracts, not free text, and are required before an asset is approved.' },
  { title: 'SharePoint connectors', body: 'Bring files and contracts held in SharePoint to the policy and approval layers, so their terms count. They stay marked unverified until Legal confirms.' },
  { title: 'Simpler uploads for librarians', body: '3 required fields at upload, AI-suggested tags the librarian confirms, and an agency delivery route.' },
  { title: 'Faster search, with metrics', body: 'Facets for final, market, channel and AI-edited, duplicate “Final” folders cleaned up, and time to find an asset tracked against the baseline.' },
];

/** The end-to-end loop the Q1 blocks feed. `from` lists the Q1 card numbers each step relies on. */
export const expiryLoop = {
  title: 'Building blocks for the expiry loop',
  body: 'Each Q1 piece becomes a component of the end-to-end rights-expiry loop. The full loop is not a Q1 promise: it is ambitious, and the ontology has to be built first. It ships once its parts are proven.',
  steps: [
    { text: 'Contract terms as structured feeds', from: [3, 4] },
    { text: 'Apparel ontology links contract, asset and market', from: [2] },
    { text: 'Policy and approval decide what happens at expiry', from: [3, 4] },
    { text: 'At expiry: CDN unpublish and purge, owners told', from: [2, 3] },
    { text: 'Measured against the baseline', from: [1, 6] },
  ],
};

export const roadmap: { release: string; when: string; items: string }[] = [
  { release: 'R1', when: 'Q1', items: 'Baselines, apparel ontology v1, rights and validity feeds, SharePoint connectors, simpler upload, faster search.' },
  { release: 'R2', when: 'Next', items: 'The end-to-end rights-expiry loop, then discovery and ingestion agents and the SharePoint-to-bDAM workflow.' },
  { release: 'R3', when: 'Later', items: 'Brand check and distribution agents; performance insight offered to marketing analytics.' },
];

export const notDo = [
  'No new platform alongside Nuxeo.',
  'No automated publishing without human approval.',
  'Creative intelligence handed to marketing analytics as a recommendation, not built by bDAM.',
  'No extracting legacy contracts before Legal agrees the field model.',
];

/** Legend under the not-do list: what "creative intelligence" means there. */
export const creativeIntelligence = {
  term: 'Creative intelligence',
  definition: 'Knowing how each creative asset performs once it’s live: engagement, conversion and sales by market and channel, traced back to the image or video that drove them. It tells teams which creative to make more of and which to retire.',
  why: 'Marketing analytics already owns campaign performance, so bDAM supplies clean asset IDs and metadata rather than building a second analytics tool.',
};

export const risks: { risk: string; mitigation: string }[] = [
  { risk: 'Contract extraction accuracy', mitigation: 'Legal review; start with new contracts.' },
  { risk: 'Ontology ownership', mitigation: 'A librarian-run change process.' },
  { risk: 'Federation becoming permanent shadow storage', mitigation: 'A leakage metric.' },
  { risk: 'Platform maturity', mitigation: 'ECE GA since June 2026; pilot first, keep ontology definitions exportable.' },
];
