import type { Problem } from './types';

// "Who it hits" comes from the spec; "What it costs" restates the spec's description as a cost (no new numbers).
export const problems: Problem[] = [
  { title: "Rights don't travel with the asset.", description: 'Terms live in spreadsheets or free text; nothing stops an expired or wrong-market asset being published.', whoItHits: 'Legal, regional marketing', whatItCosts: 'Expired or wrong-market assets go live, and outsiders find them first.' },
  { title: "Nobody can tell what's final.", description: 'Status fields go stale; several folders claim to be final, so every request ends in a Slack thread.', whoItHits: 'Marketing, e-commerce', whatItCosts: 'Every request waits on a person to confirm the master.' },
  { title: 'The real work happens outside the DAM.', description: 'Agencies lack seats and uploads demand 15+ fields, so production runs through SharePoint, Box and WeTransfer.', whoItHits: 'Creative, agencies', whatItCosts: 'The DAM stops being the record, so nothing in it can be trusted.' },
  { title: 'Metadata is missing in predictable ways.', description: 'Consumer colorway names, style links, rights, expiry, market, channel readiness.', whoItHits: 'DAM librarian', whatItCosts: 'Search fails on exactly the fields people search by.' },
  { title: 'AI edits leave no trace.', description: 'Generative fill is routine, but nothing records what changed or whether the talent contract allows it.', whoItHits: 'Legal, brand', whatItCosts: 'No answer when a regulator or a model asks which images were altered.' },
];
