import { describe, it, expect } from 'vitest';
import * as content from './index';
import { sources } from './sources';
import { stats } from './stats';
import { cases } from './cases';
import { timeline, timelineTotals } from './timeline';
import { headlines, nav } from './headlines';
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

  it("lists the brief's 14 sources, numbered 1 to 14", () => {
    expect(sources.map((s) => s.id)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]);
    expect(sources[0].label).toMatch(/^Canto/);
    expect(sources[13].label).toMatch(/^Vendor product pages/);
  });

  it('the Rainbow Shops source also links the brand position', () => {
    const s8 = sources.find((s) => s.id === 8)!;
    expect(s8.also?.some((a) => /Fashion Law/.test(a.label))).toBe(true);
  });

  it('nav matches the brief', () => {
    expect(nav.map((n) => n.label)).toEqual(['The Problem', 'Evidence', 'The Gap', 'The Layer', 'Q1 Plan', 'Try It', 'Why Me?']);
    expect(nav.map((n) => n.id)).toEqual(['day', 'evidence', 'gap', 'layer', 'q1', 'try', 'why']);
  });

  it('timeline totals match spec', () => {
    expect(timeline).toHaveLength(6);
    expect(timelineTotals()).toEqual({ total: 150, lost: 80 });
  });

  it('every headline is a full sentence', () => {
    for (const [id, h] of Object.entries(headlines)) {
      expect(h, id).toMatch(/^[A-Z0-9].*[.?]['"’]?$/);
    }
  });

  it('names no company: the page is a concept for a job application', () => {
    expect(JSON.stringify(content)).not.toMatch(/lulu/i);
    expect(DISCLAIMER).toBe('Independent concept by Sagar Eidnani. Not affiliated with or endorsed by any company. Personas and demo data are synthetic. Platform capabilities are based on public vendor information; integration details are design assumptions to validate with Technology.');
  });

  it('no placeholders remain', () => {
    expect(JSON.stringify(content)).not.toMatch(/LINKEDIN_URL|"EMAIL"|mailto:EMAIL/);
    expect(contact.linkedin).toBe('https://www.linkedin.com/in/sagar-eidnani-008572121/');
    expect('email' in contact).toBe(false);
  });
});
