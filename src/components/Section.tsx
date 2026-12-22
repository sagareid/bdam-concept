import type { ReactNode } from 'react';
import { m } from 'framer-motion';
import { useMotionOK } from '@/hooks/useMotionOK';
import { cn } from '@/lib/utils';

export type Band = 'paper' | 'stone' | 'ink';

interface Props {
  id: string;
  band: Band;
  headline?: string;
  intro?: ReactNode;
  children?: ReactNode;
  className?: string;
  /** Headline and intro in a sticky left column, children on the right (large screens). */
  split?: boolean;
}

/** A full-bleed band with a sentence headline. Content fades up 24px once on entry. */
export function Section({ id, band, headline, intro, children, className, split }: Props) {
  const motionOK = useMotionOK();
  return (
    <section id={id} aria-labelledby={headline ? `${id}-h` : undefined} className={cn('band', `band-${band}`, className)}>
      <m.div
        className="container-page"
        initial={motionOK ? { opacity: 0, y: 24 } : false}
        whileInView={motionOK ? { opacity: 1, y: 0 } : undefined}
        viewport={{ once: true, margin: '0px 0px -10% 0px' }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        {split ? (
          <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
            <div className="lg:sticky lg:top-28 lg:self-start">
              {headline && <h2 id={`${id}-h`} className="h-section">{headline}</h2>}
              {intro && <div className="lead mt-6">{intro}</div>}
            </div>
            <div>{children}</div>
          </div>
        ) : (
          <>
            {headline && <h2 id={`${id}-h`} className="h-section">{headline}</h2>}
            {intro && <div className="lead mt-6">{intro}</div>}
            {children}
          </>
        )}
      </m.div>
    </section>
  );
}
