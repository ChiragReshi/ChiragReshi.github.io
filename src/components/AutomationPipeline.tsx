import { motion, useMotionValue, useSpring } from 'motion/react';
import { CheckCircle2, Code2, FlaskConical, Rocket, ShieldCheck } from 'lucide-react';
import { useRef } from 'react';
import { HoverWords } from './HoverWords';

interface AutomationPipelineProps {
  motionEnabled: boolean;
}

const stages = [
  { id: 'code', label: 'Code', detail: 'Java · Spring', icon: Code2, color: '#7AA2F7' },
  { id: 'test', label: 'Test', detail: 'Selenium · Appium', icon: FlaskConical, color: '#BB9AF7' },
  { id: 'validate', label: 'Validate', detail: 'BDD · Cucumber', icon: ShieldCheck, color: '#7DCFFF' },
  { id: 'release', label: 'Release', detail: 'Reliable build', icon: Rocket, color: '#9ECE6A' },
];

const checkResults = ['Web tests passed', 'Mobile tests passed', 'Framework ready'];

export function AutomationPipeline({ motionEnabled }: AutomationPipelineProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rotateX = useSpring(rawY, { stiffness: 180, damping: 24 });
  const rotateY = useSpring(rawX, { stiffness: 180, damping: 24 });

  const handleMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!motionEnabled || event.pointerType !== 'mouse' || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    rawX.set(nx * 6);
    rawY.set(-ny * 6);
  };

  const handleLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.div
      ref={containerRef}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{
        rotateX: motionEnabled ? rotateX : 0,
        rotateY: motionEnabled ? rotateY : 0,
        transformPerspective: 900,
      }}
      initial={motionEnabled ? { opacity: 0, y: 18 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="spotlight-card rounded-2xl p-5 sm:p-6"
    >
      <div className="mb-5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#F7768E]/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#E0AF68]/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#9ECE6A]/80" />
        </div>
        <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[#A0A8BB]">
          <HoverWords text="Automation Pipeline · Demo" />
        </span>
      </div>

      {/* Connected node row */}
      <div className="relative grid grid-cols-2 gap-3 sm:grid-cols-4">
        <svg
          aria-hidden="true"
          viewBox="0 0 400 2"
          className="pointer-events-none absolute left-0 right-0 top-[26px] hidden h-0.5 w-full sm:block"
          preserveAspectRatio="none"
        >
          <motion.line
            x1="40"
            y1="1"
            x2="360"
            y2="1"
            stroke="rgba(122,162,247,0.35)"
            strokeWidth="2"
            initial={motionEnabled ? { pathLength: 0 } : false}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.9, delay: 0.5 }}
          />
          <motion.line
            x1="40"
            y1="1"
            x2="360"
            y2="1"
            stroke="rgba(125,207,255,0.9)"
            strokeWidth="2"
            strokeDasharray="2 18"
            strokeLinecap="round"
            initial={motionEnabled ? { pathLength: 0, opacity: 0 } : false}
            animate={motionEnabled ? { pathLength: 1, opacity: [0.2, 0.9, 0.2], strokeDashoffset: [0, -40] } : undefined}
            transition={{
              pathLength: { duration: 0.9, delay: 0.5 },
              opacity: { duration: 2, repeat: Infinity, ease: 'easeInOut' },
              strokeDashoffset: { duration: 1.8, repeat: Infinity, ease: 'linear' },
            }}
          />
        </svg>

        {stages.map((stage, idx) => {
          const Icon = stage.icon;
          return (
            <motion.div
              key={stage.id}
              initial={motionEnabled ? { opacity: 0, y: 10 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.45 + idx * 0.1 }}
              whileHover={motionEnabled ? { y: -4, scale: 1.025, borderColor: stage.color } : undefined}
              className="relative z-10 flex flex-col items-center rounded-xl border border-white/[0.06] bg-[#10131C]/90 p-3 text-center"
            >
              <motion.span
                className="mb-2 flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-[#141824]"
                style={{ color: stage.color }}
                animate={
                  motionEnabled
                    ? {
                        scale: [1, 1.08, 1],
                        boxShadow: [
                          '0 0 0 0 transparent',
                          `0 0 18px ${stage.color}70`,
                          '0 0 0 0 transparent',
                        ],
                      }
                    : undefined
                }
                transition={{ duration: 2.4, repeat: Infinity, delay: idx * 0.45, ease: 'easeInOut' }}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
              </motion.span>
              <span className="text-xs font-semibold text-[#F1F3F8]">
                <HoverWords text={stage.label} />
              </span>
              <span className="font-mono-tech mt-0.5 text-[10px] text-[#A0A8BB]">
                <HoverWords text={stage.detail} />
              </span>
            </motion.div>
          );
        })}
      </div>

      {/* Decorative terminal result panel */}
      <div className="font-mono-tech mt-5 rounded-xl border border-white/[0.06] bg-[#090B10] p-4 text-xs leading-relaxed">
        <div className="mb-2 text-[#A0A8BB]">
          <span className="text-[#7AA2F7]">$</span>{' '}
          <HoverWords text='mvn verify -Dcucumber.filter.tags="@smoke"' />
          <motion.span
            aria-hidden="true"
            className="ml-1 inline-block h-3 w-1 bg-[#7DCFFF] align-middle"
            animate={motionEnabled ? { opacity: [1, 0, 1] } : { opacity: 1 }}
            transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
          />
        </div>
        <div className="space-y-1 text-[#9ECE6A]">
          {checkResults.map((result, index) => (
            <motion.p
              key={result}
              initial={motionEnabled ? { opacity: 0, x: -8 } : false}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.35, delay: 1.1 + index * 0.25 }}
              className="flex items-center gap-2"
            >
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <HoverWords text={result} />
            </motion.p>
          ))}
        </div>
        <p className="mt-2.5 text-[10px] text-[#A0A8BB]/70">
          <HoverWords text="Illustrative example output for visual representation." />
        </p>
      </div>
    </motion.div>
  );
}
