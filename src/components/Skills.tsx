import { useState } from 'react';
import { motion } from 'motion/react';
import { Cloud, Code2, FlaskConical, Server } from 'lucide-react';
import { skillCategories } from '../data/skills';
import { HoverLetters } from './HoverLetters';
import { HoverWords } from './HoverWords';

interface SkillsProps {
  motionEnabled: boolean;
}

const categoryIcons: Record<string, typeof FlaskConical> = {
  automation: FlaskConical,
  programming: Code2,
  backend: Server,
  'cloud-delivery': Cloud,
};

export function Skills({ motionEnabled }: SkillsProps) {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [focusedSkill, setFocusedSkill] = useState<string | null>(null);

  const visible =
    activeCategory === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === activeCategory);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#7AA2F7]">
            <HoverWords text="03 / Skills" />
          </p>
          <h2 id="skills-heading" className="mt-2 text-3xl font-bold tracking-tight text-[#F1F3F8]">
            <HoverLetters text="Technical Capabilities" />
          </h2>
        </div>

        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter skills by category">
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === 'all'}
            onClick={() => setActiveCategory('all')}
            className={`skill-bubble font-mono-tech rounded-lg border px-3 py-1.5 text-xs ${
              activeCategory === 'all'
                ? 'border-[#7AA2F7]/50 bg-[#7AA2F7]/15 text-[#F1F3F8]'
                : 'border-white/[0.08] bg-[#141824] text-[#A0A8BB] hover:text-[#F1F3F8]'
            }`}
          >
            All
          </button>
          {skillCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`skill-bubble font-mono-tech rounded-lg border px-3 py-1.5 text-xs ${
                activeCategory === cat.id
                  ? 'border-[#7AA2F7]/50 bg-[#7AA2F7]/15 text-[#F1F3F8]'
                  : 'border-white/[0.08] bg-[#141824] text-[#A0A8BB] hover:text-[#F1F3F8]'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {visible.map((category, idx) => {
          const Icon = categoryIcons[category.id] ?? Code2;
          return (
            <motion.div
              key={category.id}
              initial={motionEnabled ? { opacity: 0, y: 12 } : false}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="spotlight-card rounded-2xl p-6"
            >
              <div className="mb-3 flex items-center gap-3">
                <span
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.08] bg-[#10131C]"
                  style={{ color: category.accent }}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-[#F1F3F8]">
                    <HoverLetters text={category.title} />
                  </h3>
                </div>
              </div>
              <p className="mb-5 text-sm text-[#A0A8BB]">
                <HoverWords text={category.summary} />
              </p>

              <div className="flex flex-wrap gap-2">
                {category.items.map((skill) => {
                  const key = `${category.id}-${skill.name}`;
                  const isFocused = focusedSkill === key;
                  return (
                    <button
                      key={skill.name}
                      type="button"
                      onMouseEnter={() => setFocusedSkill(key)}
                      onMouseLeave={() => setFocusedSkill(null)}
                      onFocus={() => setFocusedSkill(key)}
                      onBlur={() => setFocusedSkill(null)}
                      className={`skill-chip-fx font-mono-tech rounded-lg border px-3 py-1.5 text-xs ${
                        skill.primary
                          ? 'border-white/[0.14] bg-[#10131C] text-[#F1F3F8]'
                          : 'border-white/[0.07] bg-[#090B10] text-[#A0A8BB]'
                      } ${isFocused ? 'ring-1 ring-[#7AA2F7]/50' : ''}`}
                    >
                      {skill.name}
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 min-h-[1.25rem] text-xs text-[#A0A8BB]">
                {category.items.find((s) => `${category.id}-${s.name}` === focusedSkill)
                  ?.description ?? 'Hover or focus a skill for context.'}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
