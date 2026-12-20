import type { Tool } from './types';

export const tools: Tool[] = [
  { name: 'Hyland Nuxeo', strongAt: 'Enrichment, RAG search, planned vertical ontologies.', fallsShort: 'Generic and repository-bound, not apparel rights across Scene7 and Snowflake.' },
  { name: 'Adobe AEM Assets', strongAt: 'Intent-based agentic search, governance agents.', fallsShort: 'Strongest inside Adobe; federated search still in development.' },
  { name: 'Bynder', strongAt: 'Multimodal search and AI agents.', fallsShort: 'No link to contracts or placements elsewhere.' },
  { name: 'Aprimo', strongAt: 'Agentic content ops, MCP server.', fallsShort: 'Rights and performance still come from outside.' },
  { name: 'Snowflake Cortex', strongAt: 'Multimodal AI in SQL.', fallsShort: 'Building blocks, with no model of what an asset is allowed to do.' },
  { name: 'CreativeX and Vidmob', strongAt: 'Brand and creative scoring linked to performance.', fallsShort: 'Score finished ads, not the asset of record, and ignore rights and AI provenance.' },
];

export const gapCallout = 'The gap: one apparel-specific model at the system of record that links product, asset, talent, contract, market, channel, AI edit, brand evaluation and performance. A top-performing, on-brand image is still unusable if the contract has expired.';
