import { type ReactNode, useRef } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'motion/react';

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  motionEnabled?: boolean;
  maxTilt?: number;
  cursorLabel?: string;
}

export function TiltCard({
  children,
  className = '',
  motionEnabled = true,
  maxTilt = 6,
  cursorLabel,
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const gx = useMotionValue(50);
  const gy = useMotionValue(50);

  const rotateX = useSpring(rx, { stiffness: 220, damping: 24, mass: 0.5 });
  const rotateY = useSpring(ry, { stiffness: 220, damping: 24, mass: 0.5 });
  const glareX = useSpring(gx, { stiffness: 220, damping: 28 });
  const glareY = useSpring(gy, { stiffness: 220, damping: 28 });

  const glareBg = useMotionTemplate`radial-gradient(420px circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.12), rgba(122,162,247,0.10) 35%, transparent 65%)`;

  const handleMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!motionEnabled || event.pointerType !== 'mouse' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    ry.set((px - 0.5) * maxTilt * 2);
    rx.set(-(py - 0.5) * maxTilt * 2);
    gx.set(px * 100);
    gy.set(py * 100);
  };

  const handleLeave = () => {
    rx.set(0);
    ry.set(0);
    gx.set(50);
    gy.set(50);
  };

  return (
    <motion.div
      ref={ref}
      data-cursor={cursorLabel}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      whileHover={motionEnabled ? { y: -6, scale: 1.012 } : undefined}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      style={{
        rotateX: motionEnabled ? rotateX : 0,
        rotateY: motionEnabled ? rotateY : 0,
        transformPerspective: 1000,
        transformStyle: 'preserve-3d',
      }}
      className={`apple-3d-card group relative ${className}`}
    >
      {motionEnabled && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: glareBg }}
        />
      )}
      <div className="relative z-20 h-full">{children}</div>
    </motion.div>
  );
}
