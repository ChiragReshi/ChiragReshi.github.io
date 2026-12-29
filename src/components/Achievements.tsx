import { Award, BadgeCheck, ExternalLink } from 'lucide-react';
import { profile } from '../data/profile';
import { TiltCard } from './TiltCard';
import { HoverLetters } from './HoverLetters';
import { HoverWords } from './HoverWords';

interface AchievementsProps {
  motionEnabled: boolean;
}

export function Achievements({ motionEnabled }: AchievementsProps) {
  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mb-10">
        <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#7AA2F7]">
          <HoverWords text="06 / Recognition" />
        </p>
        <h2
          id="achievements-heading"
          className="mt-2 text-3xl font-bold tracking-tight text-[#F1F3F8]"
        >
          <HoverLetters text="Achievements & Certifications" />
        </h2>
      </div>

      <TiltCard motionEnabled={motionEnabled} maxTilt={3} className="mb-6 rounded-3xl p-6">
        <a
          href={profile.achievement.url}
          target="_blank"
          rel="noreferrer"
          className="flex flex-col gap-4 sm:flex-row sm:items-start"
        >
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#9ECE6A]/35 bg-[#9ECE6A]/10 text-[#9ECE6A]">
            <Award className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="flex-1">
            <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[#9ECE6A]">
              <HoverWords text={`Team Achievement · ${profile.achievement.organization}`} />
            </p>
            <h3 className="mt-1 inline-flex items-center gap-2 text-lg font-semibold text-[#F1F3F8] transition group-hover:text-[#9ECE6A]">
              <HoverLetters text={profile.achievement.title} />
              <ExternalLink className="h-4 w-4 shrink-0 text-[#A0A8BB] transition group-hover:text-[#9ECE6A]" aria-hidden="true" />
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#A0A8BB]">
              <HoverWords text={profile.achievement.description} />
            </p>
          </div>
        </a>
      </TiltCard>

      <div className="grid gap-4 sm:grid-cols-2">
        {profile.certifications.map((cert) => {
          const hasUrl = 'url' in cert && Boolean(cert.url);
          return (
            <TiltCard key={cert.name} motionEnabled={motionEnabled} maxTilt={5} className="rounded-2xl p-5">
              {hasUrl ? (
                <a
                  href={(cert as { url: string }).url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-full items-start gap-3"
                >
                  <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#7DCFFF]" aria-hidden="true" />
                  <div className="flex-1">
                    <h3 className="inline-flex items-start gap-1.5 text-sm font-semibold text-[#F1F3F8] transition group-hover:text-[#7DCFFF]">
                      <HoverWords text={cert.name} />
                      <ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#A0A8BB]" aria-hidden="true" />
                    </h3>
                    <p className="font-mono-tech mt-1 text-xs text-[#A0A8BB]">
                      <HoverWords text={`${cert.issuer} · View Credly badge`} />
                    </p>
                  </div>
                </a>
              ) : (
                <div className="flex items-start gap-3">
                  <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#7DCFFF]" aria-hidden="true" />
                  <div>
                    <h3 className="text-sm font-semibold text-[#F1F3F8]">
                      <HoverWords text={cert.name} />
                    </h3>
                    <p className="font-mono-tech mt-1 text-xs text-[#A0A8BB]">
                      <HoverWords text={cert.issuer} />
                    </p>
                  </div>
                </div>
              )}
            </TiltCard>
          );
        })}
      </div>
    </section>
  );
}
