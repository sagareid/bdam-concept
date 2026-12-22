import { useRef, useState } from 'react';
import { useMotionValueEvent, useScroll } from 'framer-motion';
import { timeline, timelineTotals } from '@/content';
import { useMotionOK } from '@/hooks/useMotionOK';
import { cn } from '@/lib/utils';

const { total } = timelineTotals();

/** Scroll-linked timeline: each step activates as it reaches mid-screen; the clock and bar follow. */
export function Timeline() {
  const motionOK = useMotionOK();
  const ref = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.65', 'end 0.65'] });
  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    setActive(Math.min(timeline.length - 1, Math.max(0, Math.floor(p * timeline.length))));
  });

  const last = motionOK ? active : timeline.length - 1;
  const shown = timeline.slice(0, last + 1);
  const elapsed = shown.reduce((n, s) => n + s.minutes, 0);
  const lost = shown.reduce((n, s) => n + (s.lost ? s.minutes : 0), 0);

  return (
    <div className="mt-12 grid gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-16">
      {/* Clock: a slim sticky bar on small screens, a sticky side panel on large ones. */}
      <div className="sticky top-16 z-10 -mx-[var(--gutter)] border-b border-mist bg-paper/95 px-[var(--gutter)] py-3 backdrop-blur-sm lg:order-2 lg:top-28 lg:mx-0 lg:self-start lg:border lg:rounded-[var(--radius-card)] lg:bg-panel lg:p-8 lg:backdrop-blur-none">
        <div className="flex items-baseline justify-between gap-4 lg:block">
          <p className="label">Time on this request</p>
          <p className="num font-display text-3xl font-bold text-ink lg:mt-2 lg:text-7xl" aria-live="polite">
            {elapsed} min
          </p>
        </div>
        <div className="mt-2 flex h-2 w-full overflow-hidden rounded-full bg-mist lg:mt-6 lg:h-3" role="img" aria-label={`${elapsed} minutes so far, ${lost} lost`}>
          {shown.map((s) => (
            <span
              key={s.time}
              data-segment
              data-lost={s.lost}
              className={cn('h-full border-r border-panel', s.lost ? 'bg-blocked' : 'bg-ink')}
              style={{ width: `${(s.minutes / total) * 100}%` }}
            />
          ))}
        </div>
        <p className="mt-2 hidden text-sm text-ink-2 lg:block">
          <span className="mr-4 inline-flex items-center gap-2"><span className="inline-block size-2.5 bg-ink" />Work</span>
          <span className="inline-flex items-center gap-2"><span className="inline-block size-2.5 bg-blocked" />Time lost: {lost} min</span>
        </p>
      </div>

      <ol ref={ref} className="set lg:order-1">
        {timeline.map((s, i) => {
          const on = i <= last;
          return (
            <li
              key={s.time}
              aria-label={`${s.time}, ${s.minutes} minutes${s.lost ? ', lost' : ''}`}
              data-active={on}
              className={cn('grid grid-cols-[4.5rem_minmax(0,1fr)] gap-4 py-6 transition-opacity duration-300', on ? 'opacity-100' : 'opacity-40')}
            >
              <div>
                <p className="num font-display text-xl font-semibold text-ink">{s.time}</p>
                <p className={cn('label mt-1', s.lost && 'text-blocked')}>{s.minutes} min{s.lost ? ' lost' : ''}</p>
              </div>
              <p className="text-ink-2">{s.text}</p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
