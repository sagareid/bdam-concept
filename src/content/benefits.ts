import type { Benefit } from './types';

// The seven metrics the posting names. No invented numbers: "today" is a description, the proof is a method.
export const benefits: Benefit[] = [
  { metric: 'Adoption', today: 'Production lives in SharePoint and WeTransfer.', proof: 'Share of agency deliveries landing in bDAM first.' },
  { metric: 'Search success', today: 'Code-based search fails people who think in scenes.', proof: 'Share of searches ending in a download without a Slack follow-up.' },
  { metric: 'Time to find an asset', today: 'Hours to confirm the final file and its rights.', proof: 'Timed task studies on common requests, before and after.' },
  { metric: 'Reuse', today: 'Teams reshoot assets that already exist.', proof: 'Briefs cancelled because a cleared match was found.' },
  { metric: 'Metadata quality', today: 'Rights, expiry, colorway and channel fields often blank.', proof: 'Weekly completeness of required fields.' },
  { metric: 'Workflow completion', today: 'Expiry flags stop at the DAM; nothing reaches Scene7 or the CDN.', proof: 'Share of expiry workflows that finish end to end, unpublish and purge included, on time.' },
  { metric: 'Platform reliability', today: 'Not measured across the DAM, Scene7 and the CDN as one flow.', proof: 'Agent run success rate, uptime and time to recover a failed run, from the observability log.' },
];

export const guardrailMetrics: { metric: string; what: string; target: string }[] = [
  { metric: 'Wrong-clear rate', what: 'An asset shown as cleared that wasn’t. Legal risk.', target: 'Target zero' },
  { metric: 'Wrong-block rate', what: 'An asset blocked that was usable. The cost of unnecessary reshoots.', target: 'Kept low' },
  { metric: 'SharePoint leakage', what: 'Share of brand assets found outside bDAM.', target: 'Trending down' },
];
