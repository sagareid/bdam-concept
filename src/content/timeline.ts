import type { TimelineStep } from './types';

export const dayIntro = 'Morning of an e-commerce content specialist preparing hero and product-page imagery for a new seasonal legging colorway for APAC and EMEA.';

export const timeline: TimelineStep[] = [
  { time: '9:00', minutes: 15, lost: false, text: 'Searches the DAM by style code and colour. 50+ files, three folders all called "Final", none with the 16:9 crop.' },
  { time: '9:15', minutes: 60, lost: true, text: 'Messages the studio producer on Slack and waits for confirmation of the approved master.' },
  { time: '10:15', minutes: 10, lost: false, text: 'Gets a SharePoint link and downloads the real master from outside the DAM.' },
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
  title: 'Three weeks later.',
  body: "A campaign banner featuring a run ambassador is still live on the EU homepage and in paid social, three weeks after the talent contract ended. The DAM had no expiry alert, and the CDN kept serving the cached file. The ambassador's agency spots it first. The team does an emergency swap and cache purge across regions.",
};

export const personaCaption = 'Composite synthetic persona from simulated interviews, checked against published research.';
