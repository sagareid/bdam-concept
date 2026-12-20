import { m, useScroll, useSpring } from 'framer-motion';
import { useMotionOK } from '@/hooks/useMotionOK';

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, { stiffness: 200, damping: 40, restDelta: 0.001 });
  const motionOK = useMotionOK();
  return (
    <m.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[310] h-[3px] origin-left bg-accent"
      style={{ scaleX: motionOK ? smooth : scrollYProgress }}
    />
  );
}
