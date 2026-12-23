// Section 6, the North Star layer stack. Copy is the brief's.

export interface Layer {
  id: number;
  title: string;
  /** One line shown beside the slab. */
  short: string;
  does?: string;
  components: string[];
  actions: string[];
  owner: string;
  release: string;
  rule?: string;
}

export const layers: Layer[] = [
  {
    id: 1, title: 'Human experience layer', short: 'Triggers agentic workflows.', does: 'Triggers agentic workflows.',
    components: ['Search and ask', 'Librarian quality view', 'Legal audit and approval inbox', 'Marketer insights', 'Upload and “move to bDAM”'],
    actions: ['Ask “Approved black legging shots for Germany on Instagram next month”', 'Approve a proposed swap', 'Accept AI-suggested metadata'],
    owner: 'bDAM product', release: 'R1 onward',
  },
  {
    id: 2, title: 'Agent orchestration', short: 'Routes requests and events to the right agent.', does: 'Routes requests and events to the right agent; manages state, retries and cost limits.',
    components: ['Hyland Enterprise Agent Mesh or an in-house orchestrator (decision at Day 60; see the legend in The gap)', 'Events from the source systems'],
    actions: ['Start the rights-expiry workflow when a contract ends', 'Send a search to the discovery agent'],
    owner: 'bDAM with Technology', release: 'R2, with the end-to-end expiry loop in R3',
  },
  {
    id: 3, title: 'Specialist agents', short: 'Rights expiry, ingestion, discovery, brand, performance, distribution.', does: 'Specialist agents, each with one job.',
    components: ['Discovery (R2)', 'Ingestion and curation (R2)', 'Decision guardians (R2)', 'Rights expiry (R3)', 'Brand check (R3)', 'Distribution (R3)', 'Performance insight (R3)'],
    actions: ['Propose metadata for a new upload', 'Find cleared assets', 'Guard that each step follows internal protocols and processes', 'Flag top performers whose rights expire soon'],
    owner: 'bDAM; performance insight offered to marketing analytics', release: 'R2–R3',
    rule: 'Guardians check that the process is followed; layer 4 still makes the final rights and approval decision.',
  },
  {
    id: 4, title: 'Policy and approval', short: 'Deterministic rules outside the AI.', does: 'Deterministic rules outside the AI: rights, AI disclosure, per-user permissions.',
    components: ['Rights rules', 'AI disclosure rules', 'Per-user permissions', 'Risk-based human approval', 'Full audit log'],
    actions: ['Publishing is always approved by a person', 'Unpublishing at hard expiry runs on a Legal-approved policy, with owners notified and a one-click restore', 'Anything ambiguous goes to review'],
    owner: 'bDAM with Legal', release: 'R1',
  },
  {
    id: 5, title: 'Context: Hyland ECE ontology', short: 'The apparel ontology, enriched from contracts.', does: 'The apparel ontology, enriched by IDP extraction of contract terms.',
    components: ['Product', 'Colorway', 'Asset', 'Rendition', 'Talent', 'Contract', 'Market', 'Channel', 'AI edit', 'Placement'],
    actions: ['Trace why an asset is blocked', 'Link a SharePoint file to its product and campaign'],
    owner: 'bDAM product and DAM librarian (model), Hyland (engine)', release: 'R1 minimal model, extended later',
  },
  {
    id: 6, title: 'Access: MCP and APIs', short: 'One governed way in to every system.', does: 'One governed way in to every system, through the team’s API layer.',
    components: ['ECE via MCP or API', 'Snowflake managed MCP (semantic views)', 'DocuSign Agreement Manager API for repeatable sync and DocuSign MCP for agent questions', 'The CDN and Figma via REST and events'],
    actions: ['Sync contract terms on a schedule through the API', 'Let an agent ask DocuSign about a term through MCP'],
    owner: 'Technology', release: 'R1',
    rule: 'APIs for anything that must be predictable. MCP for agent reasoning.',
  },
  {
    id: 7, title: 'Systems of record', short: 'Nuxeo bDAM, DocuSign, SharePoint, Snowflake, the CDN.',
    components: ['Nuxeo bDAM', 'DocuSign (signed contracts)', 'SharePoint via Hyland Content Federation Service', 'Snowflake', 'The CDNs', 'Figma', 'Web and commerce platforms (placements)'],
    actions: ['Stay the record; the layer reads from and writes back to them'],
    owner: 'Each platform team', release: 'Existing',
  },
];

export const observability = 'Observability: Hyland Control Tower. Every agent run, tool call and approval is logged.';

export const layerCaption = 'Hyland’s industry ontologies don’t cover retail, so the apparel model is ours to define. Hyland runs it, bDAM owns it.';

export type TraceId = 'expire' | 'search' | 'upload' | 'sharepoint';
export interface Trace { id: TraceId; label: string; steps: { layer: number; text: string }[] }

export const traces: Trace[] = [
  {
    id: 'expire', label: 'A contract expires',
    steps: [
      { layer: 7, text: 'DocuSign term' },
      { layer: 5, text: 'ECE links it to 14 assets' },
      { layer: 3, text: 'Rights-expiry agent' },
      { layer: 4, text: 'Policy: hard expiry, pre-approved' },
      { layer: 6, text: 'CDN unpublish and cache purge' },
      { layer: 1, text: 'Owners notified, restore available' },
    ],
  },
  {
    id: 'search', label: 'A marketer searches',
    steps: [
      { layer: 1, text: 'Question in the experience layer' },
      { layer: 3, text: 'Discovery agent' },
      { layer: 5, text: 'ECE plus Nuxeo search' },
      { layer: 4, text: 'Policy filters out blocked assets' },
      { layer: 1, text: 'Results with “why” paths' },
    ],
  },
  {
    id: 'upload', label: 'An agency uploads',
    steps: [
      { layer: 1, text: 'Upload with 3 fields' },
      { layer: 3, text: 'Ingestion agent suggests SKU, colorway, talent and AI-edit flag' },
      { layer: 1, text: 'Librarian accepts' },
      { layer: 7, text: 'Asset governed in Nuxeo' },
    ],
  },
  {
    id: 'sharepoint', label: 'Brand assets found on SharePoint',
    steps: [
      { layer: 7, text: 'CFS federation' },
      { layer: 5, text: 'ECE classifies files as brand assets' },
      { layer: 1, text: 'Owner gets “move to bDAM” with pre-filled metadata' },
      { layer: 4, text: 'Copy flagged “not governed” until moved' },
    ],
  },
];

export const ontologyHeading = 'Inside layer 5: everything an asset is linked to.';

/** Legend for layer 2: the two ways to run the agents, decided at Day 60. Hyland facts from source 11. */
export const orchestrationLegend = {
  title: 'Legend: who runs the agents',
  intro: 'Orchestration is the traffic control for agents: it decides which agent handles a request or event, passes context between them, retries what fails and keeps each one inside its limits. In the agentic layer, that job (layer 2, agent orchestration) can be done two ways.',
  options: [
    {
      name: 'Hyland Enterprise Agent Mesh',
      note: 'Generally available since June 2026',
      what: 'Hyland’s managed layer for running AI agents. It routes work between agents and gives each one a registered identity, capabilities and guardrails, with oversight in one place.',
      fits: 'Native to Nuxeo and the Enterprise Context Engine, so agents work with Nuxeo permissions and the ontology without copying content out.',
      tradeoff: 'Ties orchestration to one vendor’s roadmap and pricing, and the product is new, so it is piloted before anything depends on it.',
    },
    {
      name: 'In-house orchestrator',
      note: 'Built and run by the team',
      what: 'An orchestration service the team builds, calling Hyland, DocuSign, Snowflake and the CDN through their APIs and MCP servers.',
      fits: 'Full control over workflows, models and cost, and it treats systems outside Hyland on equal terms.',
      tradeoff: 'The team owns routing, retries, state, audit and agent governance itself, which is more to build and maintain.',
    },
  ],
  decision: 'Decided at Day 60 feasibility with engineering and data science. Either way, the policy layer and the ontology stay the same, so the choice can change later without redoing them.',
  sourceId: 11,
};
