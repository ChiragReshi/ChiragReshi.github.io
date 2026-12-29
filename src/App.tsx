import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Experience } from './components/Experience';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Education } from './components/Education';
import { Achievements } from './components/Achievements';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { CursorFollower } from './components/CursorFollower';
import { CommandPalette } from './components/CommandPalette';
import { MusicPlayer } from './components/MusicPlayer';
import { ScrollProgress } from './components/ScrollProgress';
import { ScrollReveal } from './components/ScrollReveal';
import { CartoonBackground } from './components/CartoonBackground';
import { usePrefersReducedMotion } from './hooks/useMediaPreferences';

export default function App() {
  const prefersReduced = usePrefersReducedMotion();
  const [motionEnabled, setMotionEnabled] = useState(!prefersReduced);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [musicPlayerOpen, setMusicPlayerOpen] = useState(false);

  useEffect(() => {
    setMotionEnabled(!prefersReduced);
  }, [prefersReduced]);

  // Disable default browser right-click context menu globally
  useEffect(() => {
    const onContextMenu = (event: MouseEvent) => {
      event.preventDefault();
    };
    window.addEventListener('contextmenu', onContextMenu);
    return () => window.removeEventListener('contextmenu', onContextMenu);
  }, []);

  // Global Ctrl+K / Cmd+K command palette shortcut
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isInput =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.isContentEditable;
      if (isInput) return;

      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Update pointer-following radial spotlight CSS variables on cards
  useEffect(() => {
    if (!motionEnabled) return;
    const onPointerMove = (event: PointerEvent) => {
      const card = (event.target as HTMLElement | null)?.closest<HTMLElement>('.spotlight-card');
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--spot-x', `${event.clientX - rect.left}px`);
      card.style.setProperty('--spot-y', `${event.clientY - rect.top}px`);
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, [motionEnabled]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#090B10] text-[#F1F3F8]">
        {/* Restrained top glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 top-0 z-0 h-[520px]"
          style={{
            background:
              'radial-gradient(60% 50% at 50% 0%, rgba(122,162,247,0.12), rgba(187,154,247,0.05) 45%, transparent 75%)',
          }}
        />

        <CartoonBackground motionEnabled={motionEnabled} />
        <ScrollProgress />
        <CursorFollower motionEnabled={motionEnabled} />

        <Navbar
          motionEnabled={motionEnabled}
          onToggleMotion={() => setMotionEnabled((prev) => !prev)}
          onOpenPalette={() => setPaletteOpen(true)}
          musicPlayerOpen={musicPlayerOpen}
          onToggleMusicPlayer={() => setMusicPlayerOpen((prev) => !prev)}
        />

        <main id="main-content" className="relative z-10">
          <Hero motionEnabled={motionEnabled} />
          <ScrollReveal motionEnabled={motionEnabled}>
            <About motionEnabled={motionEnabled} />
          </ScrollReveal>
          <ScrollReveal motionEnabled={motionEnabled}>
            <Experience motionEnabled={motionEnabled} />
          </ScrollReveal>
          <ScrollReveal motionEnabled={motionEnabled}>
            <Skills motionEnabled={motionEnabled} />
          </ScrollReveal>
          <ScrollReveal motionEnabled={motionEnabled}>
            <Projects motionEnabled={motionEnabled} />
          </ScrollReveal>
          <ScrollReveal motionEnabled={motionEnabled}>
            <Education motionEnabled={motionEnabled} />
          </ScrollReveal>
          <ScrollReveal motionEnabled={motionEnabled}>
            <Achievements motionEnabled={motionEnabled} />
          </ScrollReveal>
          <ScrollReveal motionEnabled={motionEnabled}>
            <Contact motionEnabled={motionEnabled} />
          </ScrollReveal>
        </main>

        <Footer />

        <MusicPlayer
          open={musicPlayerOpen}
          onToggle={() => setMusicPlayerOpen((prev) => !prev)}
        />

        <CommandPalette
          open={paletteOpen}
          onClose={() => setPaletteOpen(false)}
          motionEnabled={motionEnabled}
          onToggleMotion={() => setMotionEnabled((prev) => !prev)}
          musicPlayerOpen={musicPlayerOpen}
          onToggleMusicPlayer={() => setMusicPlayerOpen((prev) => !prev)}
        />
      </div>
    </MotionConfig>
  );
}
