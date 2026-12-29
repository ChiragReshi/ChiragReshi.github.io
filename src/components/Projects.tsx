import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, ExternalLink, Github, X } from 'lucide-react';
import { publishedProjects, type ProjectItem, type ProjectVisualType } from '../data/projects';
import { AnimatedBulletList } from './AnimatedBulletList';
import { TiltCard } from './TiltCard';
import { HoverLetters } from './HoverLetters';
import { HoverWords } from './HoverWords';

interface ProjectsProps {
  motionEnabled: boolean;
}

function ProjectVisual({
  type,
  motionEnabled,
}: {
  type: ProjectVisualType;
  motionEnabled: boolean;
}) {
  if (type === 'portfolio') {
    return (
      <svg viewBox="0 0 420 180" className="h-44 w-full rounded-xl border border-white/[0.08] bg-[#090B10]" aria-hidden="true">
        <rect width="420" height="180" rx="12" fill="#0C101A" />
        <path d="M 0 32 H 420" stroke="rgba(241,243,248,0.12)" />
        <circle cx="18" cy="16" r="4" fill="#F7768E" />
        <circle cx="32" cy="16" r="4" fill="#E0AF68" />
        <circle cx="46" cy="16" r="4" fill="#9ECE6A" />
        <rect x="22" y="52" width="116" height="112" rx="10" fill="#141824" stroke="rgba(122,162,247,0.4)" />
        <motion.g
          animate={motionEnabled ? { y: [0, -2, 0], rotate: [0, 1.5, 0] } : undefined}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
        >
          <path d="M 59 84 Q 58 66 80 66 Q 102 66 101 87 Q 91 77 84 77 Q 75 84 59 84 Z" fill="#E0AF68" />
          <circle cx="80" cy="91" r="20" fill="#F2C6A0" stroke="#7AA2F7" strokeWidth="2" />
          <g className={motionEnabled ? 'animate-blink' : undefined}>
            <circle cx="73" cy="91" r="2" fill="#141824" />
            <circle cx="87" cy="91" r="2" fill="#141824" />
          </g>
          <path d="M 75 100 Q 80 104 85 100" fill="none" stroke="#F7768E" strokeWidth="2" strokeLinecap="round" />
          <path d="M 49 146 Q 52 117 80 117 Q 108 117 111 146 Z" fill="#7AA2F7" stroke="#BB9AF7" strokeWidth="2" />
          <motion.g
            animate={motionEnabled ? { rotate: [0, -14, 0, -18, 0] } : undefined}
            transition={{ duration: 2.8, repeat: Infinity, repeatDelay: 1.2, ease: 'easeInOut' }}
            style={{ transformBox: 'fill-box', transformOrigin: 'left bottom' }}
          >
            <path d="M 101 126 Q 111 122 115 108" fill="none" stroke="#F2C6A0" strokeWidth="6" strokeLinecap="round" />
            <circle cx="116" cy="106" r="4" fill="#F2C6A0" />
          </motion.g>
        </motion.g>
        <rect x="160" y="55" width="106" height="12" rx="6" fill="#7DCFFF" fillOpacity="0.8" />
        <rect x="160" y="77" width="190" height="7" rx="3.5" fill="#A0A8BB" fillOpacity="0.55" />
        <rect x="160" y="92" width="160" height="7" rx="3.5" fill="#A0A8BB" fillOpacity="0.35" />
        <rect x="160" y="119" width="73" height="28" rx="8" fill="#7AA2F7" fillOpacity="0.85" />
        <rect x="241" y="119" width="88" height="28" rx="8" fill="#1E2438" stroke="rgba(187,154,247,0.5)" />
        <rect x="350" y="55" width="48" height="96" rx="8" fill="#141824" stroke="rgba(125,207,255,0.35)" />
        <circle cx="374" cy="77" r="8" fill="#9ECE6A" fillOpacity="0.8" />
        <rect x="360" y="94" width="28" height="5" rx="2.5" fill="#A0A8BB" fillOpacity="0.6" />
        <rect x="360" y="105" width="22" height="5" rx="2.5" fill="#A0A8BB" fillOpacity="0.35" />
      </svg>
    );
  }

  if (type === 'profile') {
    return (
      <svg viewBox="0 0 420 180" className="h-44 w-full rounded-xl border border-white/[0.08] bg-[#090B10]" aria-hidden="true">
        <rect width="420" height="180" rx="12" fill="#0C101A" />
        <rect x="20" y="18" width="380" height="144" rx="10" fill="#141824" stroke="rgba(187,154,247,0.32)" />
        <text x="38" y="43" fill="#BB9AF7" fontSize="12" fontFamily="monospace"># Chirag Reshi</text>
        <rect x="38" y="57" width="250" height="6" rx="3" fill="#7DCFFF" fillOpacity="0.7" />
        <rect x="38" y="70" width="272" height="5" rx="2.5" fill="#A0A8BB" fillOpacity="0.48" />
        <rect x="38" y="81" width="238" height="5" rx="2.5" fill="#A0A8BB" fillOpacity="0.3" />
        <motion.g
          animate={motionEnabled ? { y: [0, -3, 0], rotate: [0, 2, 0] } : undefined}
          transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
        >
          <path d="M 365 47 V 41" stroke="#7DCFFF" strokeWidth="2" strokeLinecap="round" />
          <circle cx="365" cy="39" r="3" fill="#F7768E" />
          <rect x="343" y="49" width="44" height="33" rx="10" fill="#1E2438" stroke="#BB9AF7" strokeWidth="2" />
          <g className={motionEnabled ? 'animate-blink' : undefined}>
            <circle cx="355" cy="63" r="3" fill="#9ECE6A" />
            <circle cx="375" cy="63" r="3" fill="#9ECE6A" />
          </g>
          <path d="M 357 72 Q 365 78 373 72" fill="none" stroke="#7DCFFF" strokeWidth="2" strokeLinecap="round" />
          <rect x="350" y="83" width="30" height="14" rx="6" fill="#7AA2F7" />
          <path d="M 350 88 L 344 93 M 380 88 L 386 93" stroke="#F2C6A0" strokeWidth="3" strokeLinecap="round" />
        </motion.g>
        <rect x="38" y="104" width="146" height="42" rx="7" fill="#10131C" stroke="rgba(122,162,247,0.36)" />
        <rect x="196" y="104" width="186" height="42" rx="7" fill="#10131C" stroke="rgba(158,206,106,0.32)" />
        <circle cx="54" cy="120" r="4" fill="#9ECE6A" />
        <rect x="65" y="117" width="94" height="5" rx="2.5" fill="#F1F3F8" fillOpacity="0.7" />
        <rect x="50" y="130" width="112" height="5" rx="2.5" fill="#A0A8BB" fillOpacity="0.4" />
        <circle cx="212" cy="120" r="4" fill="#7DCFFF" />
        <rect x="223" y="117" width="134" height="5" rx="2.5" fill="#F1F3F8" fillOpacity="0.7" />
        <rect x="208" y="130" width="154" height="5" rx="2.5" fill="#A0A8BB" fillOpacity="0.4" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 420 180"
      className="h-44 w-full rounded-xl border border-white/[0.08] bg-[#090B10]"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="movieGlow" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#7AA2F7" stopOpacity="0.22" />
          <stop offset="50%" stopColor="#BB9AF7" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#7DCFFF" stopOpacity="0.12" />
        </linearGradient>
      </defs>
      <rect width="420" height="180" fill="url(#movieGlow)" />
      {/* Floating cartoon film clapperboard */}
      <g transform="translate(36, 36)">
        <g className={motionEnabled ? 'animate-float-slow' : undefined}>
          <rect x="0" y="28" width="110" height="74" rx="12" fill="#141824" stroke="#7AA2F7" strokeWidth="1.5" />
          <rect x="0" y="10" width="110" height="22" rx="6" fill="#1E2438" stroke="#BB9AF7" strokeWidth="1.5" transform="rotate(-6 0 28)" />
          <g fill="#7DCFFF" opacity="0.85">
            <rect x="14" y="14" width="14" height="10" rx="2" transform="skewX(-20) rotate(-6 0 28)" />
            <rect x="44" y="14" width="14" height="10" rx="2" transform="skewX(-20) rotate(-6 0 28)" />
            <rect x="74" y="14" width="14" height="10" rx="2" transform="skewX(-20) rotate(-6 0 28)" />
          </g>
          {/* Cute cartoon face on clapperboard */}
          <g className={motionEnabled ? 'animate-blink' : undefined}>
            <circle cx="38" cy="60" r="4.5" fill="#F1F3F8" />
            <circle cx="39" cy="60" r="2" fill="#090B10" />
            <circle cx="72" cy="60" r="4.5" fill="#F1F3F8" />
            <circle cx="73" cy="60" r="2" fill="#090B10" />
          </g>
          <path d="M 44 74 Q 55 84 66 74" fill="none" stroke="#9ECE6A" strokeWidth="2.4" strokeLinecap="round" />
        </g>
      </g>

      {/* Recommended movie cards stack */}
      <g transform="translate(178, 34)">
        <rect x="0" y="0" width="206" height="32" rx="9" fill="#141824" stroke="rgba(122,162,247,0.45)" />
        <circle cx="18" cy="16" r="6" fill="#7AA2F7" />
        <rect x="34" y="11" width="112" height="10" rx="5" fill="#F1F3F8" fillOpacity="0.8" />
        <rect x="160" y="10" width="32" height="12" rx="6" fill="#9ECE6A" fillOpacity="0.25" />

        <rect x="12" y="42" width="194" height="32" rx="9" fill="#141824" stroke="rgba(187,154,247,0.4)" />
        <circle cx="30" cy="58" r="6" fill="#BB9AF7" />
        <rect x="46" y="53" width="96" height="10" rx="5" fill="#A0A8BB" fillOpacity="0.7" />
        <rect x="160" y="52" width="32" height="12" rx="6" fill="#7DCFFF" fillOpacity="0.25" />

        <rect x="24" y="84" width="182" height="32" rx="9" fill="#141824" stroke="rgba(125,207,255,0.35)" />
        <circle cx="42" cy="100" r="6" fill="#7DCFFF" />
        <rect x="58" y="95" width="84" height="10" rx="5" fill="#A0A8BB" fillOpacity="0.55" />
        <rect x="160" y="94" width="32" height="12" rx="6" fill="#BB9AF7" fillOpacity="0.25" />
      </g>
    </svg>
  );
}

export function Projects({ motionEnabled }: ProjectsProps) {
  const [selected, setSelected] = useState<ProjectItem | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!selected) return;
    closeButtonRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selected]);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mb-10">
        <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#7AA2F7]">
          <HoverWords text="04 / Projects" />
        </p>
        <h2 id="projects-heading" className="mt-2 text-3xl font-bold tracking-tight text-[#F1F3F8]">
          <HoverLetters text="Featured Work" />
        </h2>
      </div>

      <div className="grid gap-6">
        {publishedProjects.map((project, idx) => (
          <motion.article
            key={project.id}
            initial={motionEnabled ? { opacity: 0, y: 18 } : false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: idx * 0.08 }}
          >
            <TiltCard
              motionEnabled={motionEnabled}
              maxTilt={4}
              className="rounded-3xl p-6 sm:p-8"
            >
              <div className="grid items-center gap-8 md:grid-cols-12">
                <div className="md:col-span-6">
                  <motion.div
                    animate={motionEnabled ? { y: [0, -5, 0], rotate: [0, 0.25, 0] } : undefined}
                    transition={{
                      duration: 5,
                      repeat: Infinity,
                      ease: 'easeInOut',
                      delay: idx * 0.35,
                    }}
                    whileHover={motionEnabled ? { scale: 1.035, rotate: 0.4 } : undefined}
                    className="overflow-hidden rounded-xl"
                  >
                    <ProjectVisual type={project.visual} motionEnabled={motionEnabled} />
                  </motion.div>
                </div>

                <div className="flex flex-col md:col-span-6">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-2xl font-bold tracking-tight text-[#F1F3F8]">
                      <HoverLetters text={project.title} />
                    </h3>
                    <button
                      type="button"
                      onClick={() => setSelected(project)}
                      aria-label={`View details for ${project.title}`}
                      className="rounded-xl border border-white/[0.1] bg-[#10131C] p-2.5 text-[#A0A8BB] transition group-hover:border-[#7AA2F7]/60 group-hover:text-[#F1F3F8]"
                    >
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </button>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#A0A8BB] sm:text-base">
                    <HoverWords text={project.shortDescription} />
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono-tech rounded-lg border border-white/[0.08] bg-[#10131C] px-2.5 py-1 text-[11px] text-[#F1F3F8]"
                      >
                        <HoverWords text={tag} />
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => setSelected(project)}
                      className="text-sm font-medium text-[#7AA2F7] transition hover:text-[#91B4FF]"
                    >
                      View case study →
                    </button>
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-white/[0.12] bg-[#10131C] px-3.5 py-1.5 text-xs font-medium text-[#F1F3F8] transition hover:border-[#7AA2F7]/60"
                      >
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        View on GitHub
                        <ExternalLink className="h-3 w-3 text-[#A0A8BB]" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </TiltCard>
          </motion.article>
        ))}
      </div>

      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          onClick={() => setSelected(null)}
        >
          <div
            className="w-full max-w-lg rounded-3xl border border-white/[0.14] bg-[#141824] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-start justify-between gap-4">
              <h3 id="project-dialog-title" className="text-2xl font-bold text-[#F1F3F8]">
                {selected.title}
              </h3>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close project details"
                className="rounded-lg border border-white/[0.08] bg-[#10131C] p-2 text-[#A0A8BB] hover:text-[#F1F3F8]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <ProjectVisual type={selected.visual} motionEnabled={motionEnabled} />

            <AnimatedBulletList
              items={selected.details}
              motionEnabled={motionEnabled}
              className="mt-5 space-y-2.5 text-sm leading-relaxed text-[#A0A8BB]"
            />

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2">
                {selected.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono-tech rounded-md border border-white/[0.07] bg-[#10131C] px-2.5 py-1 text-[11px] text-[#F1F3F8]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              {selected.repoUrl && (
                <a
                  href={selected.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#7AA2F7] px-4 py-2 text-xs font-semibold text-[#090B10] transition hover:bg-[#91B4FF]"
                >
                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                  Open Repository
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
