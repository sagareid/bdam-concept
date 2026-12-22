import { useEffect, useRef, useState } from 'react';
import { m, useInView } from 'framer-motion';
import { plan90, plan90Caption } from '@/content';
import { useMotionOK } from '@/hooks/useMotionOK';

function Column({ p, onSeen }: { p: (typeof plan90)[number]; onSeen: () => void }) {
  const ref = useRef<HTMLLIElement>(null);
  const seen = useInView(ref, { once: true, margin: '0px 0px -20% 0px' });
  useEffect(() => { if (seen) onSeen(); }, [seen, onSeen]);
  return (
    <li ref={ref} className="relative pt-8">
      <span aria-hidden="true" className="absolute left-0 top-[-7px] hidden size-3.5 rounded-full border-2 border-ink bg-paper md:block" />
      <h3 className="flex flex-col gap-1">
        <span className="font-display text-3xl font-bold text-ink">Day {p.day}</span>
        <span className="font-sans text-base font-semibold text-ink">{p.title}</span>
      </h3>
      <ul className="mt-4 space-y-2 text-sm text-ink">
        {p.points.map((pt) => (
          <li key={pt} className="grid grid-cols-[0.75rem_minmax(0,1fr)] gap-2">
            <span aria-hidden="true" className="mt-[0.65em] h-px w-2 bg-ink" />
            <span>{pt}</span>
          </li>
        ))}
      </ul>
    </li>
  );
}

/** Day 30, 60 and 90 on a line that fills as each column scrolls into view. Full at once under reduced motion. */
export function NinetyDays() {
  const motionOK = useMotionOK();
  const [seen, setSeen] = useState(0);
  const marks = useRef(new Set<number>());
  const progress = motionOK ? seen / plan90.length : 1;
  return (
    <div className="mt-20">
      <h3 className="h-title">My first 90 days</h3>
      <div className="relative mt-8">
        <span aria-hidden="true" className="absolute inset-x-0 top-0 hidden h-px bg-mist md:block" />
        <m.span
          aria-hidden="true"
          data-progress={String(Math.round(progress * 100) / 100)}
          className="absolute inset-x-0 top-0 hidden h-[2px] origin-left bg-ink md:block"
          initial={false}
          animate={{ scaleX: progress }}
          transition={{ duration: motionOK ? 0.8 : 0, ease: [0.65, 0, 0.35, 1] }}
        />
        <ol aria-label="My first 90 days" className="grid gap-8 md:grid-cols-3">
          {plan90.map((p, i) => (
            <Column key={p.day} p={p} onSeen={() => { if (!marks.current.has(i)) { marks.current.add(i); setSeen(marks.current.size); } }} />
          ))}
        </ol>
      </div>
      <p className="label mt-6">{plan90Caption}</p>
    </div>
  );
}
