import type { Stat } from './types';

export const stats: Stat[] = [
  { value: 13, suffix: ' days', label: 'a year lost per marketing staff member hunting for and filing assets', attribution: 'Canto, UK marketers', sourceId: 1 },
  { value: 60, suffix: '%', label: 'of marketers and creatives surveyed still use incorrect versions of their company logos', attribution: 'Brandfolder / Demand Metric, 300 respondents', sourceId: 2 },
  // Source reports this for all survey respondents, not only DAM users (see ledger ruling).
  { value: 76, suffix: '%', label: 'of respondents also rely on file-sharing tools like Dropbox or SharePoint', attribution: 'MediaValet DAM Trends Report', sourceId: 3 },
  { value: 48, suffix: '%', label: 'of 420 DAM users name creating channel and device variants as a top blocker', attribution: 'Cloudinary 2024', sourceId: 4 },
  { value: 30, suffix: '%', label: 'of organisations consistently enforce brand guidelines, though 85% have them', attribution: 'Lucidpress, cited by CreativeX', sourceId: 5 },
];

export const statsNote = "Most figures come from DAM vendors' own surveys. Treat them as direction, not precision.";
