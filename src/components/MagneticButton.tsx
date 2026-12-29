import { type HTMLAttributeAnchorTarget, type ReactNode, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  href?: string;
  onClick?: () => void;
  download?: boolean;
  ariaLabel?: string;
  target?: HTMLAttributeAnchorTarget;
  rel?: string;
  motionEnabled?: boolean;
}

export function MagneticButton({
  children,
  className = '',
  href,
  onClick,
  download,
  ariaLabel,
  target,
  rel,
  motionEnabled = true,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 260, damping: 18, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 260, damping: 18, mass: 0.4 });

  const handleMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!motionEnabled || event.pointerType !== 'mouse' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = event.clientX - (rect.left + rect.width / 2);
    const dy = event.clientY - (rect.top + rect.height / 2);
    rawX.set(dx * 0.18);
    rawY.set(dy * 0.18);
  };

  const handleLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className="inline-block"
    >
      {href ? (
        <a
          href={href}
          download={download}
          aria-label={ariaLabel}
          target={target}
          rel={rel}
          onClick={onClick}
          className={className}
        >
          {children}
        </a>
      ) : (
        <button type="button" aria-label={ariaLabel} onClick={onClick} className={className}>
          {children}
        </button>
      )}
    </motion.div>
  );
}
