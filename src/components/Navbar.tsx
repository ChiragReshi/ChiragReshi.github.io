import { useEffect, useState } from 'react';
import { Command, Menu, Music2, Sparkles, X } from 'lucide-react';
import { profile } from '../data/profile';
import { useActiveSection } from '../hooks/useActiveSection';

interface NavbarProps {
  motionEnabled: boolean;
  onToggleMotion: () => void;
  onOpenPalette: () => void;
  musicPlaying: boolean;
  onToggleMusic: () => void;
}

const sectionIds = profile.navItems.map((item) => item.id);

export function Navbar({
  motionEnabled,
  onToggleMotion,
  onOpenPalette,
  musicPlaying,
  onToggleMusic,
}: NavbarProps) {
  const activeSection = useActiveSection(sectionIds);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-300 ${
        scrolled
          ? 'border-b border-white/[0.07] bg-[#090B10]/80 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#141824] focus:px-4 focus:py-2 focus:text-sm focus:text-[#F1F3F8]"
      >
        Skip to content
      </a>

      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        <a
          href="#home"
          className="font-mono-tech flex items-center gap-2 text-sm font-semibold tracking-tight text-[#F1F3F8]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#7AA2F7]/40 bg-[#141824] text-xs text-[#7AA2F7]">
            {profile.monogram}
          </span>
          <span className="hidden sm:inline">{profile.name}</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {profile.navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative rounded-lg px-3 py-1.5 text-sm transition-colors ${
                    isActive
                      ? 'text-[#F1F3F8]'
                      : 'text-[#A0A8BB] hover:text-[#F1F3F8]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-3 -bottom-px h-[2px] rounded-full bg-gradient-to-r from-[#7AA2F7] to-[#BB9AF7]"
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open command palette"
            className="font-mono-tech hidden items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#141824] px-2.5 py-1.5 text-xs text-[#A0A8BB] transition hover:border-[#7AA2F7]/40 hover:text-[#F1F3F8] sm:inline-flex"
          >
            <Command className="h-3.5 w-3.5" aria-hidden="true" />
            <span>K</span>
          </button>

          {profile.hasAudio && (
            <button
              type="button"
              onClick={onToggleMusic}
              aria-label={musicPlaying ? 'Pause background music' : 'Play background music'}
              aria-pressed={musicPlaying}
              className={`rounded-lg border p-2 transition ${
                musicPlaying
                  ? 'border-[#9ECE6A]/50 bg-[#9ECE6A]/10 text-[#9ECE6A]'
                  : 'border-white/[0.08] bg-[#141824] text-[#A0A8BB] hover:text-[#F1F3F8]'
              }`}
            >
              <Music2 className="h-4 w-4" aria-hidden="true" />
            </button>
          )}

          <button
            type="button"
            onClick={onToggleMotion}
            aria-label={motionEnabled ? 'Reduce motion effects' : 'Enable motion effects'}
            aria-pressed={motionEnabled}
            title={motionEnabled ? 'Motion: On' : 'Motion: Reduced'}
            className={`rounded-lg border p-2 transition ${
              motionEnabled
                ? 'border-[#7AA2F7]/40 bg-[#141824] text-[#7AA2F7]'
                : 'border-white/[0.08] bg-[#141824] text-[#A0A8BB]'
            }`}
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="rounded-lg border border-white/[0.08] bg-[#141824] p-2 text-[#A0A8BB] md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="border-t border-white/[0.07] bg-[#090B10]/95 px-4 py-4 backdrop-blur-md md:hidden">
          <ul className="space-y-1">
            {profile.navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={() => setMobileOpen(false)}
                  className={`block rounded-lg px-3 py-2 text-sm ${
                    activeSection === item.id
                      ? 'bg-[#141824] text-[#7AA2F7]'
                      : 'text-[#A0A8BB] hover:bg-[#141824] hover:text-[#F1F3F8]'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenPalette();
            }}
            className="font-mono-tech mt-3 flex w-full items-center justify-center gap-2 rounded-lg border border-white/[0.08] bg-[#141824] px-3 py-2 text-xs text-[#A0A8BB]"
          >
            <Command className="h-3.5 w-3.5" aria-hidden="true" />
            Open Command Palette
          </button>
        </div>
      )}
    </header>
  );
}
