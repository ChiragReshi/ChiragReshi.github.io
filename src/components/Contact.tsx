import { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Copy, Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '../data/profile';
import { MagneticButton } from './MagneticButton';
import { HoverLetters } from './HoverLetters';
import { HoverWords } from './HoverWords';

interface ContactProps {
  motionEnabled: boolean;
}

const contactActionsVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, staggerChildren: 0.1 },
  },
};

const contactActionVariants = {
  hidden: { opacity: 0, y: 12, scale: 0.96 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.35 } },
};

export function Contact({ motionEnabled }: ContactProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:px-8"
    >
      <p className="font-mono-tech mb-4 text-left text-xs uppercase tracking-[0.22em] text-[#7DCFFF]">
        <HoverWords text="07 / Contact" />
      </p>
      <div className="spotlight-card relative overflow-hidden rounded-3xl px-6 py-10 text-left sm:px-12 sm:py-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full bg-[#7AA2F7]/10 blur-3xl"
        />
        <div className="relative z-10">
          <h2
            id="contact-heading"
            className="max-w-3xl text-3xl font-bold tracking-tight text-[#F1F3F8] sm:text-4xl"
          >
            <HoverLetters text="Let's build something reliable." />
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-[#A0A8BB]">
            <HoverWords text="I'm open to conversations about QA automation, SDET opportunities, and developer collaboration." />
          </p>

          <motion.div
            initial={motionEnabled ? 'hidden' : false}
            whileInView={motionEnabled ? 'visible' : undefined}
            viewport={{ once: true, amount: 0.4 }}
            variants={contactActionsVariants}
            className="mt-8 flex flex-wrap items-center justify-start gap-3"
          >
            <motion.div variants={contactActionVariants}>
              <MagneticButton
                href={`mailto:${profile.email}`}
                motionEnabled={motionEnabled}
                className="inline-flex items-center gap-2 rounded-xl bg-[#7AA2F7] px-5 py-2.5 text-sm font-semibold text-[#090B10] transition hover:bg-[#91B4FF]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Email me
              </MagneticButton>
            </motion.div>

            <motion.div variants={contactActionVariants}>
            <MagneticButton
              onClick={handleCopyEmail}
              ariaLabel="Copy email address"
              motionEnabled={motionEnabled}
              className="inline-flex items-center gap-2 rounded-xl border border-white/[0.12] bg-[#10131C] px-5 py-2.5 text-sm font-medium text-[#F1F3F8] transition hover:border-[#7AA2F7]/40"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-[#9ECE6A]" aria-hidden="true" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-[#A0A8BB]" aria-hidden="true" />
                  Copy email
                </>
              )}
            </MagneticButton>
            </motion.div>

            <motion.div variants={contactActionVariants}>
              <MagneticButton
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                motionEnabled={motionEnabled}
                className="inline-flex items-center gap-2 rounded-xl border border-white/[0.12] bg-[#10131C] px-4 py-2.5 text-sm text-[#F1F3F8] transition hover:border-[#7AA2F7]/40"
              >
                <Linkedin className="h-4 w-4 text-[#7AA2F7]" aria-hidden="true" />
                LinkedIn
              </MagneticButton>
            </motion.div>

            <motion.div variants={contactActionVariants}>
              <MagneticButton
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                motionEnabled={motionEnabled}
                className="inline-flex items-center gap-2 rounded-xl border border-white/[0.12] bg-[#10131C] px-4 py-2.5 text-sm text-[#F1F3F8] transition hover:border-[#7AA2F7]/40"
              >
                <Github className="h-4 w-4 text-[#BB9AF7]" aria-hidden="true" />
                GitHub
              </MagneticButton>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
