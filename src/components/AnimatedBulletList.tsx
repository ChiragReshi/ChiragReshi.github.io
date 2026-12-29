import { motion, type Variants } from 'motion/react';
import { HoverWords } from './HoverWords';

interface AnimatedBulletListProps {
  items: string[];
  motionEnabled: boolean;
  accentColor?: string;
  className?: string;
}

const listVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.04 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, x: -12 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.32, ease: 'easeOut' },
  },
};

const dotVariants: Variants = {
  hidden: { opacity: 0, scale: 0 },
  visible: {
    opacity: 1,
    scale: [0, 1.35, 1],
    transition: { duration: 0.38, ease: 'easeOut' },
  },
};

export function AnimatedBulletList({
  items,
  motionEnabled,
  accentColor = '#7AA2F7',
  className = '',
}: AnimatedBulletListProps) {
  return (
    <motion.ul
      initial={motionEnabled ? 'hidden' : false}
      animate={motionEnabled ? 'visible' : undefined}
      variants={listVariants}
      className={className}
    >
      {items.map((item) => (
        <motion.li key={item} variants={itemVariants} className="flex gap-2.5">
          <motion.span
            aria-hidden="true"
            variants={dotVariants}
            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
            style={{ backgroundColor: accentColor }}
          />
          <span>
            <HoverWords text={item} />
          </span>
        </motion.li>
      ))}
    </motion.ul>
  );
}
