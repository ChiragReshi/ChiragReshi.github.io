import { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { experience } from '../data/experience';
import { AnimatedBulletList } from './AnimatedBulletList';
import { HoverLetters } from './HoverLetters';
import { HoverWords } from './HoverWords';

interface ExperienceProps {
  motionEnabled: boolean;
}

export function Experience({ motionEnabled }: ExperienceProps) {
  const [expanded, setExpanded] = useState<string>('Stryker-Software Test Engineer');

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mb-12">
        <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#7AA2F7]">
          <HoverWords text="02 / Experience" />
        </p>
        <h2 id="experience-heading" className="mt-2 text-3xl font-bold tracking-tight text-[#F1F3F8]">
          <HoverLetters text="Work Timeline" />
        </h2>
      </div>

      <div className="space-y-12">
        {experience.map((group) => {
          const accent = group.accent === 'blue' ? '#7AA2F7' : '#BB9AF7';
          return (
            <div key={group.company} className="relative pl-6 sm:pl-8">
              <div
                aria-hidden="true"
                className="absolute bottom-2 left-2 top-2 w-px bg-gradient-to-b from-white/20 via-white/10 to-transparent"
              />
              <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h3 className="text-xl font-semibold text-[#F1F3F8]">
                    <HoverLetters text={group.company} />
                  </h3>
                  <p className="text-sm text-[#A0A8BB]">
                    <HoverWords text={group.location} />
                  </p>
                </div>
                <span className="font-mono-tech text-xs text-[#A0A8BB]">
                  <HoverWords text={group.tenure} />
                </span>
              </div>

              <div className="space-y-4">
                {group.roles.map((role, idx) => {
                  const roleKey = `${group.company}-${role.title}`;
                  const isOpen = expanded === roleKey;
                  return (
                    <motion.div
                      key={roleKey}
                      initial={motionEnabled ? { opacity: 0, y: 12 } : false}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{ duration: 0.4, delay: idx * 0.06 }}
                      className="spotlight-card relative rounded-2xl"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute -left-[21px] top-6 h-3 w-3 rounded-full border-2 border-[#090B10] sm:-left-[29px]"
                        style={{ backgroundColor: accent }}
                      />
                      <button
                        type="button"
                        onClick={() => setExpanded(isOpen ? '' : roleKey)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-4 p-5 text-left"
                      >
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h4 className="text-base font-semibold text-[#F1F3F8]">
                              <HoverLetters text={role.title} />
                            </h4>
                            <span className="skill-chip-fx font-mono-tech rounded-full border border-white/[0.08] bg-[#10131C] px-2 py-0.5 text-[10px] text-[#A0A8BB]">
                              {role.type}
                            </span>
                          </div>
                          <p className="font-mono-tech mt-1 text-xs text-[#A0A8BB]">
                            <HoverWords text={role.period} />
                          </p>
                        </div>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-[#A0A8BB] transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-[#7AA2F7]' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      {isOpen && (
                        <div className="border-t border-white/[0.06] px-5 pb-5 pt-4">
                          <AnimatedBulletList
                            items={role.highlights}
                            motionEnabled={motionEnabled}
                            accentColor={accent}
                            className="space-y-2 text-sm text-[#A0A8BB]"
                          />
                          <div className="mt-4 flex flex-wrap gap-2">
                            {role.tags.map((tag) => (
                              <span
                                key={tag}
                                className="skill-chip-fx font-mono-tech rounded-md border border-white/[0.07] bg-[#10131C] px-2.5 py-1 text-[11px] text-[#F1F3F8]"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </motion.div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
