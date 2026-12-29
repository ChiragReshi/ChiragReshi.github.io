import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { useIsFinePointer, usePrefersReducedMotion } from '../hooks/useMediaPreferences';

interface CursorFollowerProps {
  motionEnabled: boolean;
}

export function CursorFollower({ motionEnabled }: CursorFollowerProps) {
  const isFinePointer = useIsFinePointer();
  const prefersReduced = usePrefersReducedMotion();
  const enabled = motionEnabled && isFinePointer && !prefersReduced;

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const x = useSpring(rawX, { stiffness: 320, damping: 32, mass: 0.5 });
  const y = useSpring(rawY, { stiffness: 320, damping: 32, mass: 0.5 });

  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [label, setLabel] = useState<string | null>(null);

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (event: PointerEvent) => {
      rawX.set(event.clientX);
      rawY.set(event.clientY);
      if (!visible) setVisible(true);

      const target = event.target as HTMLElement | null;
      const cursorEl = target?.closest<HTMLElement>('[data-cursor]');
      const interactive = target?.closest<HTMLElement>('a, button, [role="button"], input');
      setLabel(cursorEl?.dataset.cursor ?? null);
      setHovered(Boolean(cursorEl || interactive));
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('pointerleave', handleLeave);

    return () => {
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('pointerleave', handleLeave);
    };
  }, [enabled, rawX, rawY, visible]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-50 hidden items-center justify-center rounded-full border border-[#7AA2F7]/50 bg-[#7AA2F7]/10 text-[10px] font-medium tracking-wide text-[#F1F3F8] md:flex"
      style={{
        x,
        y,
        translateX: '-50%',
        translateY: '-50%',
        boxShadow: '0 0 24px rgba(122, 162, 247, 0.22)',
      }}
      animate={{
        opacity: visible ? 1 : 0,
        width: label ? 58 : hovered ? 38 : 20,
        height: label ? 58 : hovered ? 38 : 20,
        scale: visible ? 1 : 0.6,
      }}
      transition={{ duration: 0.18, ease: 'easeOut' }}
    >
      {label ? <span className="font-mono-tech uppercase">{label}</span> : null}
    </motion.div>
  );
}
