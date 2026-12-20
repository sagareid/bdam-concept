import { describe, it, expect } from 'vitest';
import * as content from './index';
import { sources } from './sources';
import { stats } from './stats';
import { cases } from './cases';
import { timeline, timelineTotals } from './timeline';
import { headlines } from './headlines';
import { contact, DISCLAIMER } from './contact';

const sourceIds = new Set(sources.map((s) => s.id));

describe('content', () => {
  it('every stat and case resolves to a source with a url', () => {
    for (const item of [...stats, ...cases]) {
      expect(sourceIds.has(item.sourceId), JSON.stringify(item)).toBe(true);
    }
    for (const s of sources) {
      expect(s.url, s.label).toMatch(/^https:\/\//);
    }
  });

  it('lists the 11 spec sources in order, plus the Rainbow Shops update', () => {
    expect(sources.map((s) => s.id)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
  });

  it('the Rainbow Shops card cites a source that reports the brand position', () => {
    const rainbow = cases.find((c) => c.brand === 'Rainbow Shops')!;
    const cited = [rainbow.sourceId, ...(rainbow.also ?? [])].map((id) => sources.find((s) => s.id === id)!.label);
    expect(cited.some((l) => /Fashion Law/.test(l))).toBe(true);
    expect(rainbow.summary).not.toMatch(/case continues/);
  });

  it('timeline totals match spec', () => {
    expect(timeline).toHaveLength(6);
    expect(timelineTotals()).toEqual({ total: 150, lost: 80 });
  });

  it('every headline is a full sentence', () => {
    for (const [id, h] of Object.entries(headlines)) {
      expect(h, id).toMatch(/^[A-Z].*[.?]['"’]?$/);
    }
  });

  it('names no company: the page is a concept for a job application', () => {
    expect(JSON.stringify(content)).not.toMatch(/lulu/i);
    expect(DISCLAIMER).toBe('Independent concept by Sagar Eidnani, built for a job application. Not affiliated with or endorsed by any company. All personas and data are synthetic.');
  });

  it('no placeholders remain', () => {
    expect(JSON.stringify(content)).not.toMatch(/LINKEDIN_URL|"EMAIL"|mailto:EMAIL/);
    expect(contact.linkedin).toBe('https://www.linkedin.com/in/sagar-eidnani-008572121/');
    expect('email' in contact).toBe(false);
  });
});
