import { useEffect, useRef, useState } from 'react';
import { animate, useInView } from 'framer-motion';
import { useMotionOK } from '@/hooks/useMotionOK';

interface Props { value: number; /** Where the count starts, e.g. 15 for a 15–20% range. */ from?: number; prefix?: string; suffix?: string; className?: string }

/** A number that counts up once when it scrolls into view. Screen readers get the final value. */
export function CountUp({ value, from = 0, prefix = '', suffix = '', className }: Props) {
  const motionOK = useMotionOK();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -15% 0px' });
  const [shown, setShown] = useState(motionOK ? from : value);

  useEffect(() => {
    if (!motionOK) { setShown(value); return; }
    if (!inView) return;
    const controls = animate(from, value, { duration: 1.1, ease: [0.16, 1, 0.3, 1], onUpdate: (v) => setShown(Math.round(v)) });
    return () => controls.stop();
  }, [inView, motionOK, value, from]);

  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{`${prefix}${value}${suffix}`}</span>
      <span aria-hidden="true" className="num">{`${prefix}${shown}${suffix}`}</span>
    </span>
  );
}
