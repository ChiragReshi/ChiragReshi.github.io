import { useState } from 'react';
import { motion, type Variants } from 'motion/react';
import { Terminal } from 'lucide-react';
import { profile } from '../data/profile';
import { HoverLetters } from './HoverLetters';
import { HoverWords } from './HoverWords';

interface AboutProps {
  motionEnabled: boolean;
}

const terminalOutputs: Record<string, string> = {
  help: 'Available commands: help, about, skills, projects, experience, contact',
  about: 'Chirag Reshi — Software Test Engineer at Stryker with a Java microservices background.',
  skills: 'Selenium, Appium, Cucumber, BDD, Java, Python, C#, Spring Boot, JMeter, AWS, GCP, Git',
  projects: '1. Movies Recommendation System — content-based movie recommendations.',
  experience: 'Stryker (Jul 2024 – Present) · Quark Software Inc. (Apr 2022 – Nov 2022)',
  contact: `Email: ${profile.email} · GitHub: @${profile.githubUsername}`,
};

const codeCardVariants: Variants = {
  hidden: { opacity: 0, y: 18, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.48, when: 'beforeChildren', staggerChildren: 0.12 },
  },
};

const codeLineVariants: Variants = {
  hidden: { opacity: 0, x: -18, filter: 'blur(4px)' },
  visible: {
    opacity: 1,
    x: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.38, ease: 'easeOut' },
  },
};

const codeValueVariants: Variants = {
  hidden: { clipPath: 'inset(0 100% 0 0)' },
  visible: {
    clipPath: 'inset(0 0% 0 0)',
    transition: { duration: 0.72, ease: 'easeOut' },
  },
};

export function About({ motionEnabled }: AboutProps) {
  const [command, setCommand] = useState('');
  const [history, setHistory] = useState<Array<{ cmd: string; out: string }>>([
    { cmd: 'help', out: terminalOutputs.help },
  ]);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const cleaned = command.trim().toLowerCase();
    if (!cleaned) return;
    if (cleaned === 'clear') {
      setHistory([]);
      setCommand('');
      return;
    }
    const out =
      terminalOutputs[cleaned] ??
      `Unknown command: "${cleaned}". Type "help" to see available commands.`;
    setHistory((prev) => [...prev.slice(-4), { cmd: cleaned, out }]);
    setCommand('');
  };

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mb-10">
        <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#7AA2F7]">
          <HoverWords text="01 / About" />
        </p>
        <h2 id="about-heading" className="mt-2 text-3xl font-bold tracking-tight text-[#F1F3F8]">
          <HoverLetters text="Developer mindset, quality focus." />
        </h2>
      </div>

      <div className="grid gap-10 lg:grid-cols-12">
        <div className="space-y-4 text-base leading-relaxed text-[#A0A8BB] lg:col-span-6">
          {profile.summary.map((paragraph, index) => (
            <motion.p
              key={index}
              initial={motionEnabled ? { opacity: 0, y: 12 } : false}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
            >
              <HoverWords text={paragraph} />
            </motion.p>
          ))}
        </div>

        <div className="space-y-4 lg:col-span-6">
          {/* Code-inspired profile card */}
          <motion.div
            initial={motionEnabled ? 'hidden' : false}
            whileInView={motionEnabled ? 'visible' : undefined}
            viewport={{ once: true, amount: 0.4 }}
            variants={codeCardVariants}
            className="spotlight-card rounded-2xl p-5 font-mono-tech text-xs sm:text-sm"
          >
            <motion.div
              variants={codeLineVariants}
              className="mb-4 flex items-center justify-between border-b border-white/[0.07] pb-3 text-[10px] uppercase tracking-[0.16em] text-[#A0A8BB]"
            >
              <span>profile.ts</span>
              <span className="inline-flex items-center gap-1.5 text-[#9ECE6A]">
                <motion.span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[#9ECE6A]"
                  animate={motionEnabled ? { opacity: [1, 0.35, 1], scale: [1, 0.8, 1] } : undefined}
                  transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
                />
                LIVE OBJECT
              </span>
            </motion.div>
            <motion.div variants={codeLineVariants} className="mb-3 text-[#A0A8BB]">
              <span className="text-[#BB9AF7]">const</span>{' '}
              <span className="text-[#7DCFFF]">chirag</span> = {'{'}
            </motion.div>
            <div className="space-y-1.5 pl-4 sm:pl-6">
              {profile.codeCard.map((line) => (
                <motion.div
                  key={line.key}
                  variants={codeLineVariants}
                >
                  <span className="text-[#7AA2F7]">{line.key}</span>
                  <span className="text-[#A0A8BB]">: </span>
                  <motion.span variants={codeValueVariants} className="text-[#9ECE6A]">
                    {line.value}
                  </motion.span>
                  <span className="text-[#A0A8BB]">,</span>
                </motion.div>
              ))}
            </div>
            <motion.div variants={codeLineVariants} className="mt-3 text-[#A0A8BB]">
              {'};'}
              <motion.span
                aria-hidden="true"
                className="ml-1 inline-block h-3 w-1 align-middle bg-[#7DCFFF]"
                animate={motionEnabled ? { opacity: [1, 0, 1] } : { opacity: 1 }}
                transition={{ duration: 0.9, repeat: Infinity, ease: 'linear' }}
              />
            </motion.div>
          </motion.div>

          {/* Optional simulated terminal */}
          <div className="rounded-2xl border border-white/[0.08] bg-[#10131C] p-4 font-mono-tech text-xs">
            <div className="mb-2 flex items-center gap-2 text-[#A0A8BB]">
              <Terminal className="h-3.5 w-3.5 text-[#7DCFFF]" aria-hidden="true" />
              <span>Interactive console (simulated)</span>
            </div>
            <div className="max-h-36 space-y-2 overflow-y-auto pr-1 text-[11px] leading-relaxed">
              {history.map((item, i) => (
                <motion.div
                  key={`${item.cmd}-${i}`}
                  initial={motionEnabled ? { opacity: 0, y: 8 } : false}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: i === history.length - 1 ? 0.08 : 0 }}
                >
                  <div className="text-[#7AA2F7]">
                    <span className="text-[#9ECE6A]">chirag@portfolio</span>:$ {item.cmd}
                  </div>
                  <div className="whitespace-pre-line text-[#A0A8BB]">{item.out}</div>
                </motion.div>
              ))}
            </div>
            <form onSubmit={handleSubmit} className="mt-3 flex items-center gap-2 border-t border-white/[0.06] pt-2.5">
              <label htmlFor="terminal-input" className="sr-only">
                Type a predefined terminal command
              </label>
              <span className="text-[#9ECE6A]" aria-hidden="true">
                $
              </span>
              <motion.span
                aria-hidden="true"
                className="h-3 w-1 shrink-0 bg-[#7DCFFF]"
                animate={motionEnabled ? { opacity: [1, 0, 1] } : { opacity: 1 }}
                transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
              />
              <input
                id="terminal-input"
                type="text"
                value={command}
                onChange={(e) => setCommand(e.target.value)}
                placeholder="help, about, skills, projects..."
                className="w-full bg-transparent text-[#F1F3F8] placeholder-[#A0A8BB]/50 focus:outline-none"
                autoComplete="off"
              />
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
