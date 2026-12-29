import { type ReactNode, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';

interface CartoonBackgroundProps {
  motionEnabled: boolean;
}

type BurstMode = 'left' | 'right' | null;

interface CharacterProps {
  id: string;
  className: string;
  idleClass: string;
  style?: object;
  leftMsg: string;
  rightMsg: string;
  color: string;
  motionEnabled: boolean;
  children: ReactNode;
}

function InteractiveCartoon({
  id,
  className,
  idleClass,
  style,
  leftMsg,
  rightMsg,
  color,
  motionEnabled,
  children,
}: CharacterProps) {
  const [burst, setBurst] = useState<BurstMode>(null);
  const [bubble, setBubble] = useState<string | null>(null);
  const [tick, setTick] = useState(0);
  const burstTimeout = useRef<number | null>(null);
  const bubbleTimeout = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (burstTimeout.current !== null) window.clearTimeout(burstTimeout.current);
      if (bubbleTimeout.current !== null) window.clearTimeout(bubbleTimeout.current);
    },
    [],
  );

  const trigger = (mode: 'left' | 'right') => {
    if (burstTimeout.current !== null) window.clearTimeout(burstTimeout.current);
    if (bubbleTimeout.current !== null) window.clearTimeout(bubbleTimeout.current);
    setBurst(mode);
    setBubble(mode === 'left' ? leftMsg : rightMsg);
    setTick((n) => n + 1);
    burstTimeout.current = window.setTimeout(() => setBurst(null), 720);
    bubbleTimeout.current = window.setTimeout(() => setBubble(null), 1900);
  };

  return (
    <motion.div style={style} className={`pointer-events-auto absolute ${className}`}>
      <button
        type="button"
        aria-label={`Interactive cartoon ${id} with left or right click`}
        onClick={() => trigger('left')}
        onContextMenu={(event) => {
          event.preventDefault();
          event.stopPropagation();
          trigger('right');
        }}
        className="relative block cursor-pointer rounded-full bg-transparent p-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7AA2F7]"
      >
        <motion.div
          key={`${id}-${tick}`}
          animate={
            burst === 'left'
              ? { scale: [1, 1.36, 0.96, 1], rotate: [0, 360], filter: [`drop-shadow(0 0 0px ${color})`, `drop-shadow(0 0 22px ${color})`, `drop-shadow(0 0 0px ${color})`] }
              : burst === 'right'
                ? { scaleX: [1, 1.32, 0.85, 1.1, 1], scaleY: [1, 0.7, 1.18, 0.95, 1], rotate: [0, -18, 18, -8, 0], filter: ['drop-shadow(0 0 0px #F7768E)', 'drop-shadow(0 0 24px #F7768E)', 'drop-shadow(0 0 0px #F7768E)'] }
                : { scale: 1, rotate: 0 }
          }
          transition={{ duration: 0.62, ease: [0.34, 1.56, 0.64, 1] }}
        >
          <div className={motionEnabled ? idleClass : ''}>{children}</div>
        </motion.div>

        <AnimatePresence mode="wait">
          {bubble && (
            <motion.span
              key={`${id}-${tick}-${bubble}`}
              role="status"
              initial={{ opacity: 0, y: 12, scale: 0.65, rotate: -8 }}
              animate={{ opacity: 1, y: -10, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, y: -20, scale: 0.75, rotate: 6 }}
              transition={{ type: 'spring', stiffness: 440, damping: 22 }}
              className="font-mono-tech pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/20 bg-[#141824]/95 px-2.5 py-0.5 text-[10px] font-bold shadow-lg"
              style={{ color: burst === 'right' ? '#F7768E' : color }}
            >
              {bubble}
            </motion.span>
          )}
        </AnimatePresence>
      </button>
    </motion.div>
  );
}

export function CartoonBackground({ motionEnabled }: CartoonBackgroundProps) {
  const { scrollY, scrollYProgress } = useScroll();
  const gridOffset = useTransform(scrollY, (value) => `${value * 0.3}px`);

  const ninjaY = useTransform(scrollYProgress, [0, 1], [0, -240]);
  const ninjaRotate = useTransform(scrollYProgress, [0, 1], [0, 28]);

  const mugY = useTransform(scrollYProgress, [0, 1], [0, 220]);
  const mugRotate = useTransform(scrollYProgress, [0, 1], [-8, 16]);

  const botY = useTransform(scrollYProgress, [0, 1], [0, -190]);
  const botX = useTransform(scrollYProgress, [0, 1], [0, -45]);

  const bugY = useTransform(scrollYProgress, [0, 1], [0, -260]);
  const bugX = useTransform(scrollYProgress, [0, 1], [0, 70]);

  const rocketY = useTransform(scrollYProgress, [0, 1], [0, 280]);
  const rocketX = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const rocketRotate = useTransform(scrollYProgress, [0, 1], [12, 42]);

  const cloudX = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const monitorY = useTransform(scrollYProgress, [0, 1], [0, -170]);
  const shurikenRotate = useTransform(scrollYProgress, [0, 1], [0, 540]);
  const shurikenRotateRev = useTransform(scrollYProgress, [0, 1], [0, -540]);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[5] overflow-hidden select-none"
    >
      <motion.div
        aria-hidden="true"
        className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-70"
        style={{ backgroundPositionY: gridOffset }}
      />

      {/* Colorful soft cartoon backdrop glows */}
      <motion.div
        aria-hidden="true"
        className="absolute -left-24 top-[10%] h-96 w-96 rounded-full opacity-25 blur-3xl"
        style={{ background: 'radial-gradient(circle, #7AA2F7 0%, transparent 70%)' }}
        animate={motionEnabled ? { x: [0, 28, -10, 0], y: [0, -18, 12, 0], scale: [1, 1.12, 0.94, 1] } : undefined}
        transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        aria-hidden="true"
        className="absolute -right-20 top-[35%] h-[28rem] w-[28rem] rounded-full opacity-25 blur-3xl"
        style={{ background: 'radial-gradient(circle, #BB9AF7 0%, transparent 70%)' }}
        animate={motionEnabled ? { x: [0, -22, 12, 0], y: [0, 16, -14, 0], scale: [1, 0.92, 1.1, 1] } : undefined}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
      />
      <motion.div
        aria-hidden="true"
        className="absolute bottom-[5%] left-[25%] h-80 w-80 rounded-full opacity-20 blur-3xl"
        style={{ background: 'radial-gradient(circle, #7DCFFF 0%, transparent 70%)' }}
        animate={motionEnabled ? { x: [0, 18, -16, 0], y: [0, -12, 16, 0], scale: [1, 1.1, 0.95, 1] } : undefined}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut', delay: 3 }}
      />

      {/* 1. Cartoon Ninja */}
      <InteractiveCartoon
        id="ninja"
        className="right-[4%] top-[12%]"
        idleClass="animate-cartoon-drift-1"
        style={motionEnabled ? { y: ninjaY, rotate: ninjaRotate } : undefined}
        leftMsg="Hiya! 🥷"
        rightMsg="Shadow mode!"
        color="#7AA2F7"
        motionEnabled={motionEnabled}
      >
        <svg viewBox="0 0 120 120" className="h-28 w-28 opacity-75 transition-opacity hover:opacity-100 sm:h-36 sm:w-36">
          <path d="M 80 46 Q 108 36 114 52 Q 96 57 80 54 Z" fill="#7AA2F7" />
          <circle cx="58" cy="58" r="30" fill="#1C2338" stroke="#7AA2F7" strokeWidth="3" />
          <rect x="34" y="48" width="48" height="16" rx="8" fill="#F5D0A9" />
          <path d="M 28 42 Q 58 33 88 42 L 86 50 Q 58 43 30 50 Z" fill="#7AA2F7" />
          <rect x="47" y="38" width="22" height="11" rx="2" fill="#E6EDF3" />
          <g className={motionEnabled ? 'animate-blink' : ''}>
            <circle cx="46" cy="56" r="3.4" fill="#090B10" />
            <circle cx="70" cy="56" r="3.4" fill="#090B10" />
          </g>
        </svg>
      </InteractiveCartoon>

      {/* 2. Happy Steaming Coffee Mug */}
      <InteractiveCartoon
        id="coffee"
        className="left-[32%] top-[25%]"
        idleClass="animate-cartoon-drift-2"
        style={motionEnabled ? { y: mugY, rotate: mugRotate } : undefined}
        leftMsg="Java fuel! ☕"
        rightMsg="Too hot!"
        color="#E0AF68"
        motionEnabled={motionEnabled}
      >
        <svg viewBox="0 0 100 100" className="h-24 w-24 opacity-70 transition-opacity hover:opacity-100 sm:h-28 sm:w-28">
          <path d="M 38 22 Q 42 14 38 8" fill="none" stroke="#E0AF68" strokeWidth="3" strokeLinecap="round" />
          <path d="M 50 20 Q 54 12 50 6" fill="none" stroke="#E0AF68" strokeWidth="3" strokeLinecap="round" />
          <path d="M 70 40 C 84 40 84 62 70 62" fill="none" stroke="#E0AF68" strokeWidth="4.5" strokeLinecap="round" />
          <rect x="24" y="30" width="46" height="44" rx="11" fill="#1E2438" stroke="#E0AF68" strokeWidth="3" />
          <circle cx="38" cy="49" r="3.5" fill="#F1F3F8" />
          <circle cx="56" cy="49" r="3.5" fill="#F1F3F8" />
          <path d="M 39 59 Q 47 67 55 59" fill="none" stroke="#E0AF68" strokeWidth="3" strokeLinecap="round" />
        </svg>
      </InteractiveCartoon>

      {/* 3. Friendly QA Robot */}
      <InteractiveCartoon
        id="robot"
        className="right-[5%] top-[56%]"
        idleClass="animate-cartoon-drift-3"
        style={motionEnabled ? { y: botY, x: botX } : undefined}
        leftMsg="Tests pass!"
        rightMsg="Beep boop!"
        color="#BB9AF7"
        motionEnabled={motionEnabled}
      >
        <svg viewBox="0 0 110 110" className="h-24 w-24 opacity-70 transition-opacity hover:opacity-100 sm:h-32 sm:w-32">
          <line x1="55" y1="14" x2="55" y2="28" stroke="#BB9AF7" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="55" cy="11" r="6" fill="#7DCFFF" />
          <rect x="22" y="28" width="66" height="52" rx="18" fill="#1B2135" stroke="#BB9AF7" strokeWidth="3" />
          <circle cx="42" cy="52" r="5.5" fill="#7DCFFF" />
          <circle cx="68" cy="52" r="5.5" fill="#7DCFFF" />
          <path d="M 41 66 Q 55 76 69 66" fill="none" stroke="#9ECE6A" strokeWidth="3.2" strokeLinecap="round" />
        </svg>
      </InteractiveCartoon>

      {/* 4. Playful Cartoon Bug */}
      <InteractiveCartoon
        id="bug"
        className="bottom-[14%] left-[5%]"
        idleClass="animate-cartoon-drift-1"
        style={motionEnabled ? { y: bugY, x: bugX } : undefined}
        leftMsg="Squashed!"
        rightMsg="Catch me!"
        color="#9ECE6A"
        motionEnabled={motionEnabled}
      >
        <svg viewBox="0 0 90 90" className="h-20 w-20 opacity-75 transition-opacity hover:opacity-100 sm:h-24 sm:w-24">
          <rect x="22" y="30" width="46" height="32" rx="12" fill="#1B2135" stroke="#9ECE6A" strokeWidth="3" />
          <line x1="14" y1="38" x2="22" y2="42" stroke="#9ECE6A" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="14" y1="54" x2="22" y2="50" stroke="#9ECE6A" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="68" y1="42" x2="76" y2="38" stroke="#9ECE6A" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="68" y1="50" x2="76" y2="54" stroke="#9ECE6A" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="36" cy="46" r="4" fill="#F1F3F8" />
          <circle cx="54" cy="46" r="4" fill="#F1F3F8" />
          <path d="M 40 54 Q 45 59 50 54" fill="none" stroke="#9ECE6A" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      </InteractiveCartoon>

      {/* 5. Cartoon Rocket Ship */}
      <InteractiveCartoon
        id="rocket"
        className="left-[10%] top-[12%]"
        idleClass="animate-cartoon-drift-3"
        style={motionEnabled ? { y: rocketY, x: rocketX, rotate: rocketRotate } : undefined}
        leftMsg="Ship it!"
        rightMsg="Warp speed!"
        color="#7DCFFF"
        motionEnabled={motionEnabled}
      >
        <svg viewBox="0 0 90 90" className="h-20 w-20 opacity-70 transition-opacity hover:opacity-100 sm:h-24 sm:w-24">
          <path d="M 45 10 C 60 28 60 52 55 64 H 35 C 30 52 30 28 45 10 Z" fill="#1B2135" stroke="#7DCFFF" strokeWidth="2.8" />
          <circle cx="45" cy="36" r="7" fill="#7AA2F7" stroke="#F1F3F8" strokeWidth="2" />
          <path d="M 32 54 L 20 66 L 34 62 Z" fill="#BB9AF7" />
          <path d="M 58 54 L 70 66 L 56 62 Z" fill="#BB9AF7" />
          <path d="M 39 64 Q 45 82 51 64 Z" fill="#E0AF68" />
        </svg>
      </InteractiveCartoon>

      {/* 6. Cute Cartoon Cloud */}
      <InteractiveCartoon
        id="cloud"
        className="bottom-[10%] right-[12%]"
        idleClass="animate-cartoon-drift-2"
        style={motionEnabled ? { x: cloudX } : undefined}
        leftMsg="Cloud ready!"
        rightMsg="Boing!"
        color="#7AA2F7"
        motionEnabled={motionEnabled}
      >
        <svg viewBox="0 0 120 70" className="h-16 w-28 opacity-70 transition-opacity hover:opacity-100 sm:h-20 sm:w-32">
          <circle cx="38" cy="40" r="18" fill="#1B2135" stroke="#7AA2F7" strokeWidth="2.5" />
          <circle cx="60" cy="28" r="22" fill="#1B2135" stroke="#7AA2F7" strokeWidth="2.5" />
          <circle cx="84" cy="40" r="18" fill="#1B2135" stroke="#7AA2F7" strokeWidth="2.5" />
          <rect x="38" y="34" width="46" height="24" fill="#1B2135" />
          <circle cx="51" cy="40" r="2.6" fill="#F1F3F8" />
          <circle cx="71" cy="40" r="2.6" fill="#F1F3F8" />
          <path d="M 55 47 Q 61 52 67 47" fill="none" stroke="#7DCFFF" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      </InteractiveCartoon>

      {/* 7. Spinning Cartoon Shurikens */}
      <InteractiveCartoon
        id="shuriken-1"
        className="left-[22%] top-[28%]"
        idleClass="animate-spin-very-slow"
        style={motionEnabled ? { rotate: shurikenRotate } : undefined}
        leftMsg="Swish!"
        rightMsg="Zing!"
        color="#7DCFFF"
        motionEnabled={motionEnabled}
      >
        <svg viewBox="0 0 64 64" className="h-10 w-10 opacity-65 transition-opacity hover:opacity-100">
          <path d="M 32 4 L 38 24 L 60 32 L 38 40 L 32 60 L 26 40 L 4 32 L 26 24 Z" fill="#7DCFFF" />
          <circle cx="32" cy="32" r="6" fill="#090B10" />
        </svg>
      </InteractiveCartoon>
      <InteractiveCartoon
        id="shuriken-2"
        className="bottom-[28%] right-[22%]"
        idleClass="animate-spin-very-slow"
        style={motionEnabled ? { rotate: shurikenRotateRev } : undefined}
        leftMsg="Whoosh!"
        rightMsg="Zap!"
        color="#BB9AF7"
        motionEnabled={motionEnabled}
      >
        <svg viewBox="0 0 64 64" className="h-12 w-12 opacity-65 transition-opacity hover:opacity-100">
          <path d="M 32 4 L 38 24 L 60 32 L 38 40 L 32 60 L 26 40 L 4 32 L 26 24 Z" fill="#BB9AF7" />
          <circle cx="32" cy="32" r="6" fill="#090B10" />
        </svg>
      </InteractiveCartoon>

      {/* 8. Playful test monitor */}
      <InteractiveCartoon
        id="monitor"
        className="left-[38%] top-[72%]"
        idleClass="animate-cartoon-drift-2"
        style={motionEnabled ? { y: monitorY } : undefined}
        leftMsg="Green build!"
        rightMsg="Deploying!"
        color="#9ECE6A"
        motionEnabled={motionEnabled}
      >
        <svg viewBox="0 0 90 90" className="h-16 w-16 opacity-70 transition-opacity hover:opacity-100 sm:h-20 sm:w-20">
          <rect x="12" y="12" width="66" height="48" rx="10" fill="#141824" stroke="#9ECE6A" strokeWidth="3" />
          <circle cx="32" cy="33" r="4" fill="#F1F3F8" />
          <circle cx="58" cy="33" r="4" fill="#F1F3F8" />
          <path d="M 33 45 Q 45 55 57 45" fill="none" stroke="#9ECE6A" strokeWidth="3" strokeLinecap="round" />
          <path d="M 45 60 V 72 M 32 76 H 58" stroke="#7DCFFF" strokeWidth="3" strokeLinecap="round" />
        </svg>
      </InteractiveCartoon>

      {/* 9. Tiny debugging star */}
      <InteractiveCartoon
        id="star"
        className="right-[34%] top-[18%]"
        idleClass="animate-cartoon-drift-3"
        leftMsg="Nice catch!"
        rightMsg="Bug found!"
        color="#E0AF68"
        motionEnabled={motionEnabled}
      >
        <svg viewBox="0 0 72 72" className="h-12 w-12 opacity-70 transition-opacity hover:opacity-100 sm:h-14 sm:w-14">
          <path d="M 36 5 L 43 27 L 66 27 L 47 41 L 54 64 L 36 50 L 18 64 L 25 41 L 6 27 L 29 27 Z" fill="#E0AF68" stroke="#F1F3F8" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="30" cy="34" r="2" fill="#090B10" />
          <circle cx="42" cy="34" r="2" fill="#090B10" />
          <path d="M 31 42 Q 36 47 41 42" fill="none" stroke="#090B10" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </InteractiveCartoon>
    </div>
  );
}
