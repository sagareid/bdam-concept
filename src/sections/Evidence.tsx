import { Section } from '@/components/Section';
import { CountUp } from '@/components/CountUp';
import { SourceRef } from '@/components/SourceRef';
import { aiAct, cases, casesLabel, evidenceSubhead, headlines, stats, statsNote } from '@/content';

export function Evidence() {
  return (
    <>
      <Section id="evidence" band="paper" headline={headlines.evidence}>
        <ul className="set mt-12 grid sm:grid-cols-2 lg:grid-cols-5">
          {stats.map((s) => (
            <li key={s.sourceId} className="flex flex-col gap-3 py-6 lg:border-r lg:px-5 lg:first:pl-0 lg:last:border-r-0">
              <CountUp value={s.value} suffix={s.suffix} className="font-display text-5xl text-ink" />
              <p className="text-sm text-ink-2">{s.label}</p>
              <p className="mt-auto"><SourceRef id={s.sourceId} text={s.attribution} /></p>
            </li>
          ))}
        </ul>
        <p className="label mt-4">{statsNote}</p>

        <h3 className="h-title mt-20 max-w-[32ch]">{evidenceSubhead}</h3>
        <p className="label mt-2">{casesLabel}</p>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {cases.map((c) => (
            <li key={c.brand} className="card flex flex-col gap-3 p-6">
              <p className="font-display text-xl text-ink">
                {c.brand}
                {c.when && <span className="label ml-2 font-sans">{c.when}</span>}
              </p>
              <p className="text-ink-2">{c.summary}</p>
              <p className="mt-auto flex flex-col gap-1">
                <SourceRef id={c.sourceId} />
                {c.also?.map((id) => <SourceRef key={id} id={id} />)}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <section aria-labelledby="ai-act-h" className="band band-ink">
        <div className="container-page grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:items-end">
          <div>
            <h2 id="ai-act-h" className="font-display text-[clamp(3rem,7vw,6rem)] leading-none">{aiAct.date}</h2>
            <span aria-hidden="true" className="mt-4 block h-px w-full max-w-[12ch] bg-accent" />
          </div>
          <div>
            <p className="lead !text-[var(--color-on-band)]">{aiAct.body}</p>
            <p className="mt-4"><a href={`#source-${aiAct.sourceId}`} className="text-sm text-[var(--color-on-band-muted)] underline underline-offset-4 hover:decoration-accent">CMS Law, EU AI Act Article 50<sup aria-hidden="true" className="ml-0.5">{aiAct.sourceId}</sup><span className="sr-only">, source {aiAct.sourceId}</span></a></p>
          </div>
        </div>
      </section>
    </>
  );
}
