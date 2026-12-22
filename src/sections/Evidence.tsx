import { Section } from '@/components/Section';
import { CountUp } from '@/components/CountUp';
import { SourceRef } from '@/components/SourceRef';
import { evidenceSubhead, headlines, stats, statsNote } from '@/content';
import { CaseCards } from './CaseCards';

export function Evidence() {
  const [lead, ...rest] = stats;
  return (
    <Section id="evidence" band="paper" headline={headlines.evidence}>
      {/* The lead figure spans two rows; the other four sit in a 2×2 block beside it. */}
      <ul aria-label="Industry figures" className="mt-12 grid border-t border-ink sm:grid-cols-2 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,1fr)]">
        <li className="flex flex-col gap-3 border-b border-mist py-8 sm:col-span-2 lg:col-span-1 lg:row-span-2 lg:border-b-0 lg:border-r lg:pr-10">
          <CountUp value={lead.value} suffix={lead.suffix} className="stat-num text-[clamp(4rem,8vw,7rem)]" />
          <p className="text-lg text-ink">{lead.label}</p>
          <p className="mt-auto"><SourceRef id={lead.sourceId} text={lead.attribution} /></p>
        </li>
        {rest.map((s) => (
          <li key={s.sourceId} className="flex flex-col gap-2 border-b border-mist py-6 sm:odd:pl-6 sm:even:pr-6 lg:px-6">
            <CountUp value={s.value} suffix={s.suffix} className="font-display text-5xl font-bold text-ink" />
            <p className="text-ink">{s.label}</p>
            <p className="mt-auto"><SourceRef id={s.sourceId} text={s.attribution} /></p>
          </li>
        ))}
      </ul>
      <p className="label mt-4">{statsNote}</p>

      <h3 className="h-title mt-20 max-w-[32ch]">{evidenceSubhead}</h3>
      <CaseCards />
    </Section>
  );
}
