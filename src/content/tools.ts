import type { Tool } from './types';

export const tools: Tool[] = [
  { name: 'Hyland ECE and Agent Mesh', note: 'Generally available since June 2026', strongAt: 'Knowledge graphs, enrichment and agent orchestration, native to Nuxeo.', fallsShort: 'Industry ontologies cover regulated sectors, not apparel, so the apparel model has to be built.', sourceId: 11 },
  { name: 'Adobe AEM Assets', strongAt: 'Intent-based agentic search.', fallsShort: 'Strongest inside Adobe; federated search still in development.', sourceId: 14 },
  { name: 'Bynder · Aprimo', strongAt: 'Multimodal search, governance agents, MCP.', fallsShort: 'Rights and performance still come from outside systems.', sourceId: 14 },
  { name: 'Snowflake Cortex', strongAt: 'Multimodal AI and a managed MCP server.', fallsShort: 'Building blocks, with no model of what an asset is allowed to do.', sourceId: 13 },
  { name: 'DocuSign Agreement Manager', strongAt: 'AI extraction of contract terms, MCP server.', fallsShort: 'Knows contracts, not which assets they govern.', sourceId: 12 },
  { name: 'CreativeX · Vidmob', strongAt: 'Brand and creative scoring.', fallsShort: 'Score finished ads, not the asset of record; ignore rights and AI provenance.', sourceId: 14 },
];

export const gapCallout = 'The gap: an apparel ontology that connects contract, asset, rendition, market, channel and AI edit, and acts on it at the CDN. The pieces exist. Nobody has joined them.';

export type Criterion = 'Value' | 'Feasibility' | 'Effort' | 'Risk';

/** Scored on the posting's own criteria. Ratings are qualitative judgments, not measurements. */
export const buildVsBuy = {
  title: 'Build or buy',
  criteria: ['Value', 'Feasibility', 'Effort', 'Risk'] as Criterion[],
  recommended: {
    label: 'Recommended',
    title: 'Extend Nuxeo with Hyland ECE (apparel ontology) and orchestrate with Agent Mesh or in-house.',
    body: 'Zero-copy, keeps Nuxeo permissions, builds on what bDAM already runs.',
    ratings: { Value: 'High', Feasibility: 'High', Effort: 'Lower', Risk: 'Lower' } as Record<Criterion, string>,
  },
  notRecommended: {
    label: 'Not recommended',
    title: 'A separate knowledge-graph platform.',
    body: 'Duplicates the system of record, adds a vendor, slower to ship.',
    ratings: { Value: 'Similar', Feasibility: 'Lower', Effort: 'Higher', Risk: 'Higher' } as Record<Criterion, string>,
  },
  openDecision: { label: 'Open decision for Day 60 feasibility', body: 'Agent Mesh vs an in-house orchestrator, decided with Technology once I know the team’s stack.' },
};
