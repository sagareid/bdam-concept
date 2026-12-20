import { m } from 'framer-motion';
import type { SVGProps } from 'react';
import { useMotionOK } from '@/hooks/useMotionOK';

type Props = Omit<SVGProps<SVGPathElement>, 'ref' | 'onAnimationStart' | 'onDrag' | 'onDragEnd' | 'onDragStart'> & {
  d: string;
  delay?: number;
  duration?: number;
  /** Animate when it enters the viewport (default) or when `play` turns true. */
  play?: boolean;
};

/** An SVG path that draws in along its length once (stroke-dashoffset via pathLength). */
export function DrawPath({ d, delay = 0, duration = 0.8, play, ...rest }: Props) {
  const motionOK = useMotionOK();
  if (!motionOK) return <path d={d} {...rest} />;
  const target = { pathLength: 1, opacity: 1 };
  return (
    <m.path
      d={d}
      {...(rest as object)}
      initial={{ pathLength: 0, opacity: 0 }}
      {...(play === undefined
        ? { whileInView: target, viewport: { once: true, margin: '0px 0px -10% 0px' } }
        : { animate: play ? target : undefined })}
      transition={{ pathLength: { delay, duration, ease: [0.65, 0, 0.35, 1] }, opacity: { delay, duration: 0.01 } }}
    />
  );
}
