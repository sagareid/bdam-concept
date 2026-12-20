import type { ReactNode } from 'react';
import { m } from 'framer-motion';
import { useMotionOK } from '@/hooks/useMotionOK';
import { cn } from '@/lib/utils';

export type Band = 'paper' | 'paper-2' | 'ink';

interface Props {
  id: string;
  band: Band;
  headline?: string;
  intro?: ReactNode;
  children?: ReactNode;
  className?: string;
}

/** A full-bleed band with a sentence headline. Content fades up 24px once on entry. */
export function Section({ id, band, headline, intro, children, className }: Props) {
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
        {headline && <h2 id={`${id}-h`} className="h-section">{headline}</h2>}
        {intro && <div className="lead mt-6">{intro}</div>}
        {children}
      </m.div>
    </section>
  );
}
