import type { Problem } from './types';

// Titles, descriptions and "who it hits" from the brief; "what it costs" restates the description as a cost (no new numbers).
export const problemsIntro = 'Open one to see who it hits and what it costs.';

export const problems: Problem[] = [
  { title: 'Rights don’t reach the channels.', description: 'Expiry is tracked in the DAM, but terms live in contracts and spreadsheets, and nothing tells Scene7 or the CDN to stop serving.', whoItHits: 'Legal, regional marketing', whatItCosts: 'Expired assets keep serving in Scene7 and on the CDN, and outsiders find them first.' },
  { title: 'Nobody can tell what’s final.', description: 'Status fields go stale; several folders claim to be final, so every request ends in a Slack thread.', whoItHits: 'Marketing, e-commerce', whatItCosts: 'Every request waits on a person to confirm the master.' },
  { title: 'The real work happens in SharePoint.', description: 'Agencies lack seats and uploads demand 15+ fields, so production runs through SharePoint, Box and WeTransfer, where assets can’t be governed or pulled back.', whoItHits: 'Creative, agencies', whatItCosts: 'The DAM stops being the record, so nothing in it can be fully trusted.' },
  { title: 'Metadata is missing in predictable ways:', description: 'consumer colorway names, style links, rights, expiry, market, channel readiness.', whoItHits: 'DAM librarian', whatItCosts: 'Search fails on exactly the fields people search by.' },
  { title: 'AI edits leave no trace.', description: 'Generative fill is routine, but nothing records what changed, whether the talent contract allows it, or whether a disclosure label is needed.', whoItHits: 'Legal, brand', whatItCosts: 'No answer when a regulator or a model asks which images were altered.' },
];
