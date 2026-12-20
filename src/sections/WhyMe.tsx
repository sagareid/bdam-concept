import { useState } from 'react';
import { m } from 'framer-motion';
import { Section } from '@/components/Section';
import { blend, headlines, needs, pillars, plan90, plan90Caption, whyLede, whyStats, whyStatsCaption } from '@/content';
import { CountUp } from '@/components/CountUp';
import { useMotionOK } from '@/hooks/useMotionOK';
import { cn } from '@/lib/utils';

export function WhyMe() {
  const motionOK = useMotionOK();
  const [open, setOpen] = useState(0);
  return (
    <Section id="why" band="paper-2" headline={headlines.why} intro={whyLede}>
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
            <p className="text-sm font-medium text-ink-2">{p.role}</p>
            <ul className="mt-1 space-y-2.5 text-sm text-ink-2">
              {p.points.map((pt) => (
                <li key={pt} className="grid grid-cols-[0.75rem_minmax(0,1fr)] gap-2">
                  <span aria-hidden="true" className="mt-[0.6em] h-px w-2 bg-accent" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </m.li>
        ))}
      </ul>

      <ul aria-label="Results" className="mt-10 grid gap-px overflow-hidden rounded-[3px] border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-4">
        {whyStats.map((st) => (
          <li key={st.label} className="flex flex-col gap-2 bg-paper-hi p-5">
            <CountUp value={st.value} prefix={st.prefix} suffix={st.suffix} className="font-display text-[clamp(2rem,2vw+1.25rem,2.75rem)] leading-none text-ink" />
            <span className="text-sm text-ink-2">{st.label}</span>
          </li>
        ))}
      </ul>
      <p className="label mt-3">{whyStatsCaption}</p>

      <aside aria-label="The blend" className="sheet crop mt-12 p-6 md:p-10">
        <p className="max-w-[48ch] font-display text-[clamp(1.375rem,1.2vw+1rem,2rem)] leading-snug text-ink">
          <strong className="font-normal underline decoration-accent decoration-2 underline-offset-[6px]">{blend.lead}</strong> {blend.body}
        </p>
      </aside>

      <div className="mt-16 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
        <h3 className="h-title">What the role needs, and my evidence</h3>
        <ul className="set">
          {needs.map((n, i) => (
            <li key={n.need}>
              <button
                type="button"
                aria-expanded={open === i}
                aria-controls={`need-${i}`}
                onClick={() => setOpen(open === i ? -1 : i)}
                className="flex min-h-12 w-full items-center justify-between gap-4 py-3 text-left font-medium text-ink"
              >
                {n.need}
                <span aria-hidden="true" className={cn('label transition-transform', open === i && 'rotate-45')}>+</span>
              </button>
              <p id={`need-${i}`} hidden={open !== i} className="pb-4 text-ink-2">{n.evidence}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-20">
        <h3 className="h-title">My first 90 days</h3>
        <div className="relative mt-8">
          <span aria-hidden="true" className="absolute inset-x-0 top-0 hidden h-px bg-rule md:block" />
          <m.span
            aria-hidden="true"
            className="absolute inset-x-0 top-0 hidden h-[2px] origin-left bg-accent md:block"
            initial={motionOK ? { scaleX: 0 } : false}
            whileInView={motionOK ? { scaleX: 1 } : undefined}
            viewport={{ once: true, margin: '0px 0px -20% 0px' }}
            transition={{ duration: 1.2, ease: [0.65, 0, 0.35, 1] }}
          />
          <ol aria-label="My first 90 days" className="grid gap-8 md:grid-cols-3">
            {plan90.map((p) => (
              <li key={p.day} className="border-t-2 border-ink pt-5 md:border-t-0 md:pt-6">
                <h3 className="flex flex-col gap-1">
                  <span className="font-display text-3xl text-ink">Day {p.day}</span>
                  <span className="font-sans text-base font-medium text-ink">{p.title}</span>
                </h3>
                <p className="mt-3 text-sm text-ink-2">{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
        <p className="label mt-6">{plan90Caption}</p>
      </div>
    </Section>
  );
}
