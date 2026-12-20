import type { OntologyNode, OntologyEdge, OntologyBranch, Capability } from './types';

export const solutionIntro = 'Nuxeo stays the system of record. A knowledge graph sits beside it, fed by the surrounding systems. Every search, score and recommendation is computed from the links in that graph.';

// Coordinates are in a 1000 x 660 viewBox; Asset sits at the centre and each branch radiates from it.
export const ontologyNodes: OntologyNode[] = [
  { id: 'asset', label: 'Asset', centre: true, x: 500, y: 330, definition: 'The approved image or video of record in the DAM.' },
  { id: 'talent', label: 'Talent', x: 640, y: 165, definition: 'The person pictured in the asset.' },
  { id: 'contract', label: 'Contract', x: 845, y: 95, definition: 'The talent agreement and the use it permits.' },
  { id: 'market', label: 'Market and channel', x: 880, y: 255, definition: 'Where and how a contract lets the asset run, and until when.' },
  { id: 'colorway', label: 'Colorway', x: 345, y: 170, definition: 'The consumer colour name and code of that style.' },
  { id: 'product', label: 'Product', x: 140, y: 95, definition: 'The style the asset shows, from the product feed.' },
  { id: 'rendition', label: 'Rendition', x: 120, y: 330, definition: 'A crop or size made for one channel or device.' },
  { id: 'guideline', label: 'Brand guideline v3', x: 185, y: 560, definition: 'The versioned brand rules an asset is scored against.' },
  { id: 'source', label: 'Source and AI edit', x: 500, y: 590, definition: 'The original shoot and any generative edit made from it.' },
  { id: 'placement', label: 'Placement', x: 700, y: 470, definition: 'One use of the asset: a page, an ad, a market, a date.' },
  { id: 'performance', label: 'Performance', x: 870, y: 590, definition: 'Results for one placement, from Snowflake.' },
];

// The order the animation plays them in; each chain starts at Asset.
export const ontologyBranches: OntologyBranch[] = [
  { id: 'rights', title: 'Talent and rights', nodes: ['talent', 'contract', 'market'], body: 'The asset features a person, and their contract says where, on which channels and until when it may run. The rights-aware search checks this branch before it returns anything.' },
  { id: 'product', title: 'Product', nodes: ['colorway', 'product'], body: 'The asset depicts a colorway of a style in the product feed, so a search for a black high-rise legging finds it by what it shows, not by its file name.' },
  { id: 'source', title: 'Source and AI edit', nodes: ['source'], body: 'Every asset traces back to its original shoot and to any generative edit made from it, so an AI change is never invisible.' },
  { id: 'placement', title: 'Placement and performance', nodes: ['placement', 'performance'], body: 'Each use of the asset is a placement with its own results from Snowflake. Performance belongs to the placement, because one image performs differently in each market.' },
  { id: 'guideline', title: 'Brand guideline', nodes: ['guideline'], body: 'The asset is scored against a versioned guideline, so every score says which rules it was measured by.' },
  { id: 'rendition', title: 'Renditions', nodes: ['rendition'], body: 'Crops and sizes made for each channel stay linked to the master, so rights and changes reach every copy.' },
];

export const ontologyEdges: OntologyEdge[] = [
  { from: 'product', to: 'colorway', label: 'has' },
  { from: 'asset', to: 'colorway', label: 'depicts' },
  { from: 'asset', to: 'rendition', label: 'has rendition' },
  { from: 'asset', to: 'talent', label: 'features' },
  { from: 'talent', to: 'contract', label: 'bound by' },
  { from: 'contract', to: 'market', label: 'allows until expiry' },
  { from: 'asset', to: 'source', label: 'derived from' },
  { from: 'asset', to: 'placement', label: 'used in' },
  { from: 'placement', to: 'performance', label: 'has result' },
  { from: 'asset', to: 'guideline', label: 'evaluated against' },
];

export const ontologyCaption = "Performance and brand scores hang off placements and guideline versions, not off the asset, because an image doesn't have one performance or one score.";

export const capabilities: Capability[] = [
  { release: 'R1', title: 'Rights and AI provenance', body: "Hard rules. An asset that fails isn't returned for that market. Legal gets an audit view and expiry alerts." },
  { release: 'R1', title: 'Findability', body: 'Search the way people think ("woman running, city, evening, black leggings") as well as by codes; results show final status and why. A metadata quality view for librarians.' },
  { release: 'R2', title: 'Brand score', body: 'A checklist against a versioned brand guideline, with hard checks (logo, palette, colorway, AI disclosure) and judgment checks with written reasons for human review.' },
  { release: 'R3', title: 'Creative intelligence', body: 'Performance from Snowflake attached to placements; learnings transfer by visual attribute; a learning from one market becomes a recommended test in another.' },
];

export const guardrails = ['Performance never overrides rights.', 'The brand score is never trained on performance.', 'Room is kept for untested creative.'];

// Bottom (Sources) to top (Orchestration). `does` is the one line shown beside each layer.
export const architecture: { layer: string; detail: string; does: string; assumption?: boolean }[] = [
  { layer: 'Sources', detail: 'Figma, Nuxeo bDAM, Scene7, product feed, contracts, Snowflake', does: 'Feeds the graph from the systems teams already use; Nuxeo stays the system of record.' },
  { layer: 'Knowledge graph', detail: '', does: 'Links every asset to its product, talent, contract, market, placement and guideline.' },
  { layer: 'Enrichment', detail: '', does: 'AI reads each image and fills the gaps: tags, colorway, scene and a confidence for each.' },
  { layer: 'Rules', detail: '', does: 'Applies rights, AI-disclosure and brand rules, so a failing asset is never returned for that market.' },
  { layer: 'Interfaces', detail: 'Search, librarian view, legal audit, API and MCP for agents', does: 'Puts the answers where work happens: search, the librarian view, legal audit, and an API and MCP for agents.' },
  { layer: 'Orchestration layer', detail: 'Design assumption', does: 'Coordinates agents and workflows across the layers, such as routing an expiring asset to legal before it runs.', assumption: true },
];
