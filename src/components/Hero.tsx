import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDownRight, Download, Github, Linkedin, MapPin } from 'lucide-react';
import { profile } from '../data/profile';
import { AutomationPipeline } from './AutomationPipeline';
import { MagneticButton } from './MagneticButton';
import { HoverLetters } from './HoverLetters';
import { HoverWords } from './HoverWords';

interface HeroProps {
  motionEnabled: boolean;
}

export function Hero({ motionEnabled }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const textY = useTransform(scrollYProgress, [0, 1], [0, -64]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.15]);
  const mediaY = useTransform(scrollYProgress, [0, 1], [0, -32]);
  const mediaScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);

  return (
    <section
      ref={sectionRef}
      id="home"
      aria-labelledby="hero-heading"
      className="relative mx-auto flex min-h-[calc(100vh-4rem)] max-w-6xl items-center px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="grid w-full items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <motion.div
          className="lg:col-span-6"
          style={motionEnabled ? { y: textY, opacity: textOpacity } : undefined}
        >
          <motion.p
            initial={motionEnabled ? { opacity: 0, y: 12 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="font-mono-tech mb-4 text-xs font-medium uppercase tracking-[0.22em] text-[#7DCFFF]"
          >
            <HoverWords text={profile.greeting} />
          </motion.p>

          <motion.h1
            id="hero-heading"
            initial={motionEnabled ? { opacity: 0, y: 18 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="text-4xl font-bold tracking-tight text-[#F1F3F8] sm:text-5xl lg:text-6xl"
          >
            <HoverLetters text={profile.name} />
          </motion.h1>

          <motion.p
            initial={motionEnabled ? { opacity: 0, y: 14 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="mt-3 text-xl font-semibold text-[#7AA2F7] sm:text-2xl"
          >
            <HoverLetters text={profile.roleHeadline} />
          </motion.p>

          <motion.p
            initial={motionEnabled ? { opacity: 0, y: 14 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-[#A0A8BB] sm:text-lg"
          >
            <HoverWords text={`“${profile.heroTagline}”`} />
          </motion.p>

          <motion.div
            initial={motionEnabled ? { opacity: 0, y: 12 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.32 }}
            className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#A0A8BB]"
          >
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#9ECE6A]" aria-hidden="true" />
              <HoverWords text="Software Test Engineer at" />
              <strong className="font-medium text-[#F1F3F8]">
                <HoverWords text={profile.company} />
              </strong>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#7AA2F7]" aria-hidden="true" />
              <HoverWords text={profile.location} />
            </span>
            {profile.showAvailability && (
              <span className="rounded-full border border-[#9ECE6A]/30 bg-[#9ECE6A]/10 px-2.5 py-0.5 text-[#9ECE6A]">
                {profile.availabilityLabel}
              </span>
            )}
          </motion.div>

          <motion.div
            initial={motionEnabled ? { opacity: 0, y: 14 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <MagneticButton
              href="#projects"
              motionEnabled={motionEnabled}
              className="inline-flex items-center gap-2 rounded-xl bg-[#7AA2F7] px-5 py-2.5 text-sm font-semibold text-[#090B10] transition hover:bg-[#91B4FF]"
            >
              Explore My Work
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </MagneticButton>

            {profile.hasResume && (
              <MagneticButton
                href={profile.resumePath}
                download
                motionEnabled={motionEnabled}
                className="inline-flex items-center gap-2 rounded-xl border border-white/[0.12] bg-[#141824] px-5 py-2.5 text-sm font-medium text-[#F1F3F8] transition hover:border-[#7AA2F7]/40"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download Resume
              </MagneticButton>
            )}

            <div className="flex items-center gap-2 pl-1">
              <MagneticButton
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                ariaLabel="Chirag Reshi on GitHub"
                motionEnabled={motionEnabled}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-[#141824] text-[#A0A8BB] transition hover:border-[#7AA2F7]/40 hover:text-[#F1F3F8]"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
              </MagneticButton>
              <MagneticButton
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                ariaLabel="Chirag Reshi on LinkedIn"
                motionEnabled={motionEnabled}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-[#141824] text-[#A0A8BB] transition hover:border-[#7AA2F7]/40 hover:text-[#F1F3F8]"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </MagneticButton>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="lg:col-span-6"
          style={motionEnabled ? { y: mediaY, scale: mediaScale } : undefined}
        >
          <AutomationPipeline motionEnabled={motionEnabled} />
        </motion.div>
      </div>
    </section>
  );
}
