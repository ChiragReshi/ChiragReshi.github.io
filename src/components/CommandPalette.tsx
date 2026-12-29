import { useEffect, useMemo, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import { profile } from '../data/profile';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  motionEnabled: boolean;
  onToggleMotion: () => void;
  musicPlayerOpen: boolean;
  onToggleMusicPlayer: () => void;
}

interface CommandItem {
  id: string;
  label: string;
  group: string;
  action: () => void;
}

export function CommandPalette({
  open,
  onClose,
  motionEnabled,
  onToggleMotion,
  musicPlayerOpen,
  onToggleMusicPlayer,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const commands = useMemo<CommandItem[]>(() => {
    const items: CommandItem[] = profile.navItems.map((item) => ({
      id: `nav-${item.id}`,
      label: `Go to ${item.label}`,
      group: 'Navigation',
      action: () => {
        document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      },
    }));

    items.push(
      {
        id: 'open-github',
        label: 'Open GitHub',
        group: 'Links',
        action: () => {
          window.open(profile.github, '_blank', 'noreferrer');
          onClose();
        },
      },
      {
        id: 'open-linkedin',
        label: 'Open LinkedIn',
        group: 'Links',
        action: () => {
          window.open(profile.linkedin, '_blank', 'noreferrer');
          onClose();
        },
      },
      {
        id: 'toggle-motion',
        label: motionEnabled ? 'Reduce Motion' : 'Enable Motion',
        group: 'Preferences',
        action: () => {
          onToggleMotion();
          onClose();
        },
      },
    );

    if (profile.hasResume) {
      items.push({
        id: 'download-resume',
        label: 'Download Resume',
        group: 'Links',
        action: () => {
          window.open(profile.resumePath, '_blank', 'noreferrer');
          onClose();
        },
      });
    }

    items.push({
      id: 'toggle-music-player',
      label: `${musicPlayerOpen ? 'Close' : 'Open'} ${profile.featuredSong.title} by ${profile.featuredSong.artist} player`,
      group: 'Music',
      action: () => {
        onToggleMusicPlayer();
        onClose();
      },
    });

    return items;
  }, [motionEnabled, musicPlayerOpen, onClose, onToggleMotion, onToggleMusicPlayer]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (cmd) =>
        cmd.label.toLowerCase().includes(q) || cmd.group.toLowerCase().includes(q),
    );
  }, [commands, query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      } else if (event.key === 'ArrowDown') {
        event.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0,
        );
      } else if (event.key === 'Enter' && filtered[activeIndex]) {
        event.preventDefault();
        filtered[activeIndex].action();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, filtered, onClose, open]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-24 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md overflow-hidden rounded-2xl border border-white/[0.12] bg-[#141824] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-white/[0.08] px-4 py-3">
          <Search className="h-4 w-4 text-[#A0A8BB]" aria-hidden="true" />
          <label htmlFor="command-palette-input" className="sr-only">
            Search commands
          </label>
          <input
            ref={inputRef}
            id="command-palette-input"
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Type a command or jump to a section..."
            className="w-full bg-transparent text-sm text-[#F1F3F8] placeholder-[#A0A8BB]/60 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="rounded-md p-1 text-[#A0A8BB] hover:text-[#F1F3F8]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <ul className="max-h-72 overflow-y-auto p-2" role="listbox">
          {filtered.map((cmd, idx) => (
            <li key={cmd.id} role="option" aria-selected={idx === activeIndex}>
              <button
                type="button"
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={cmd.action}
                className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm transition ${
                  idx === activeIndex
                    ? 'bg-[#7AA2F7]/15 text-[#F1F3F8]'
                    : 'text-[#A0A8BB] hover:text-[#F1F3F8]'
                }`}
              >
                <span>{cmd.label}</span>
                <span className="font-mono-tech text-[10px] text-[#A0A8BB]/80">{cmd.group}</span>
              </button>
            </li>
          ))}
          {filtered.length === 0 && (
            <li className="px-3 py-6 text-center text-sm text-[#A0A8BB]">No matching commands.</li>
          )}
        </ul>
      </div>
    </div>
  );
}
