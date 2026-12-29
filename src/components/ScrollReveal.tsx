import { type ReactNode, useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

interface ScrollRevealProps {
  children: ReactNode;
  motionEnabled: boolean;
}

export function ScrollReveal({ children, motionEnabled }: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 92%', 'start 45%'],
  });

  const opacity = useTransform(scrollYProgress, [0, 1], [0.2, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [36, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.96, 1]);

  if (!motionEnabled) {
    return <div>{children}</div>;
  }

  return (
    <div ref={ref}>
      <motion.div style={{ opacity, y, scale }}>{children}</motion.div>
    </div>
  );
}
