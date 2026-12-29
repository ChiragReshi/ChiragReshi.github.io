import { GraduationCap } from 'lucide-react';
import { profile } from '../data/profile';
import { TiltCard } from './TiltCard';
import { HoverLetters } from './HoverLetters';
import { HoverWords } from './HoverWords';

interface EducationProps {
  motionEnabled: boolean;
}

export function Education({ motionEnabled }: EducationProps) {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mb-10">
        <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#7AA2F7]">
          <HoverWords text="05 / Education" />
        </p>
        <h2 id="education-heading" className="mt-2 text-3xl font-bold tracking-tight text-[#F1F3F8]">
          <HoverLetters text="Academic Background" />
        </h2>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {profile.education.map((item) => (
          <TiltCard key={item.degree} motionEnabled={motionEnabled} maxTilt={5} className="rounded-3xl p-6">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-[#10131C] text-[#BB9AF7]">
              <GraduationCap className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="text-lg font-semibold text-[#F1F3F8]">
              <HoverLetters text={item.degree} />
            </h3>
            <p className="mt-1 text-sm text-[#A0A8BB]">
              <HoverWords text={item.institution} />
            </p>
            <p className="font-mono-tech mt-4 text-xs text-[#7DCFFF]">
              <HoverWords text={item.period} />
            </p>
          </TiltCard>
        ))}
      </div>
    </section>
  );
}
