import { ArrowUp, Github, Linkedin } from 'lucide-react';
import { profile } from '../data/profile';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-white/[0.07] bg-[#090B10]/85 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-[#A0A8BB] sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <span className="font-mono-tech flex h-7 w-7 items-center justify-center rounded-md border border-[#7AA2F7]/30 bg-[#141824] text-[11px] font-bold text-[#7AA2F7]">
            {profile.monogram}
          </span>
          <span>
            © {year} {profile.name}
          </span>
        </div>

        <div className="flex items-center gap-4">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
            className="transition hover:text-[#F1F3F8]"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn profile"
            className="transition hover:text-[#F1F3F8]"
          >
            <Linkedin className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href="#home"
            className="inline-flex items-center gap-1 rounded-lg border border-white/[0.08] bg-[#141824] px-3 py-1.5 text-xs text-[#A0A8BB] transition hover:text-[#F1F3F8]"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            Top
          </a>
        </div>
      </div>
    </footer>
  );
}
