import type { TimelineStep } from './types';

export const dayIntro = 'Morning of an e-commerce content specialist preparing hero and product-page imagery for a new seasonal legging colorway for APAC and EMEA.';

export const timeline: TimelineStep[] = [
  { time: '9:00', minutes: 15, lost: false, text: 'Searches the DAM by style code and colour. 50+ files, three folders called “Final”, none with the 16:9 crop.' },
  { time: '9:15', minutes: 60, lost: true, text: 'Messages the studio producer on Slack; waits for confirmation of the approved master.' },
  { time: '10:15', minutes: 10, lost: false, text: 'Gets a SharePoint link; downloads the real master from outside the DAM.' },
  { time: '10:25', minutes: 20, lost: true, text: 'Checks a separate spreadsheet: is the shoot cleared for EMEA and APAC, and for paid social?' },
  { time: '10:45', minutes: 35, lost: false, text: 'Crops and compresses desktop and mobile versions by hand.' },
  { time: '11:20', minutes: 10, lost: false, text: 'Uploads to the CDN with no link back to the DAM record or its rights.' },
];

export const idealMinutes = 10;

export function timelineTotals(steps: TimelineStep[] = timeline) {
  return {
    total: steps.reduce((n, s) => n + s.minutes, 0),
    lost: steps.reduce((n, s) => n + (s.lost ? s.minutes : 0), 0),
  };
}

export const threeWeeksLater = {
  title: 'Three weeks later',
  body: 'The DAM’s expiry workflow flagged that a run ambassador’s contract had ended. But nothing reached Scene7 or the CDN, so the campaign banner kept serving on the EU homepage and in paid social for three more weeks. The ambassador’s agency spotted it first. The team did an emergency swap and cache purge across regions.',
};

export const personaCaption = 'Composite persona built from published industry research and practitioner accounts.';
