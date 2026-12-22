import { useState } from 'react';
import { m } from 'framer-motion';
import { Section } from '@/components/Section';
import { Plus } from 'lucide-react';
import { blend, headlines, needs, needsIntro, pillars, whyLede, whyStats, whyStatsCaption } from '@/content';
import { NinetyDays } from './NinetyDays';
import { CountUp } from '@/components/CountUp';
import { useMotionOK } from '@/hooks/useMotionOK';
import { cn } from '@/lib/utils';

export function WhyMe() {
  const motionOK = useMotionOK();
  const [open, setOpen] = useState(0);
  return (
    <Section id="why" band="stone" headline={headlines.why} intro={whyLede}>
      <ul aria-label="Four pillars" className="mt-12 grid gap-4 sm:grid-cols-2">
        {pillars.map((p, i) => (
          <m.li
            key={p.title}
            className="card flex flex-col gap-3 p-6 md:p-8"
            initial={motionOK ? { opacity: 0, y: 16 } : false}
            whileInView={motionOK ? { opacity: 1, y: 0 } : undefined}
            viewport={{ once: true, margin: '0px 0px -10% 0px' }}
            transition={{ delay: i * 0.12, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <h3 className="h-title">{p.title}</h3>
            <p className="text-sm font-medium text-graphite">{p.role}</p>
            <ul className="mt-1 space-y-2.5 text-sm text-ink">
              {p.points.map((pt) => (
                <li key={pt} className="grid grid-cols-[0.75rem_minmax(0,1fr)] gap-2">
                  <span aria-hidden="true" className="mt-[0.6em] h-px w-2 bg-ink" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </m.li>
        ))}
      </ul>

      <ul aria-label="Results" className="mt-10 grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-mist bg-mist sm:grid-cols-2 lg:grid-cols-4">
        {whyStats.map((st) => (
          <li key={st.label} className="flex flex-col gap-2 bg-stone p-5">
            <CountUp value={st.value} from={st.from} prefix={st.prefix} suffix={st.suffix} className="stat-num text-[clamp(2rem,2vw+1.25rem,2.75rem)]" />
            <span className="text-sm text-ink">{st.label}</span>
          </li>
        ))}
      </ul>
      <p className="label mt-3">{whyStatsCaption}</p>

      <aside aria-label="The blend" className="sheet mt-12 p-6 md:p-10">
        <p className="max-w-[48ch] font-display text-[clamp(1.375rem,1.2vw+1rem,2rem)] font-medium leading-snug text-ink">
          <strong className="font-bold">{blend.lead}</strong> {blend.body}
        </p>
      </aside>

      <div className="mt-16 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
        <div>
          <h3 className="h-title">What the role needs, and my evidence</h3>
          <p className="label mt-2">{needsIntro}</p>
        </div>
        <ul aria-label="What the role needs" className="set">
          {needs.map((n, i) => (
            <li key={n.need}>
              <button
                type="button"
                aria-expanded={open === i}
                aria-controls={`need-${i}`}
                onClick={() => setOpen(open === i ? -1 : i)}
                className="group flex min-h-12 w-full items-center justify-between gap-4 py-3 text-left font-semibold text-ink"
              >
                {n.need}
                <Plus aria-hidden="true" className={cn('size-5 shrink-0 transition-transform', open === i && 'rotate-45')} strokeWidth={1.5} />
              </button>
              <div id={`need-${i}`} hidden={open !== i} className="grid gap-4 pb-5 text-sm md:grid-cols-3">
                <div><p className="label">The skill</p><p className="mt-1 text-ink">{n.skill}</p></div>
                <div><p className="label">Where I’ve shown it</p><ul className="mt-1 space-y-1 text-ink">{n.shown.map((x) => <li key={x}>{x}</li>)}</ul></div>
                <div><p className="label">What it means for bDAM</p><p className="mt-1 text-ink">{n.forBdam}</p></div>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <NinetyDays />
    </Section>
  );
}
