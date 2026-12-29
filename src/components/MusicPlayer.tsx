import { ChevronDown, Music2 } from 'lucide-react';
import { profile } from '../data/profile';

interface MusicPlayerProps {
  open: boolean;
  onToggle: () => void;
}

export function MusicPlayer({ open, onToggle }: MusicPlayerProps) {
  const song = profile.featuredSong;

  return (
    <div
      id="featured-song-player"
      role="region"
      aria-label="Featured song player"
      className="fixed bottom-4 right-4 z-30 w-[min(360px,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-white/[0.1] bg-[#141824]/95 shadow-xl backdrop-blur-md"
    >
      <button
        type="button"
        onClick={onToggle}
        aria-label={`${open ? 'Close' : 'Open'} ${song.title} by ${song.artist} player`}
        aria-expanded={open}
        className="flex w-full items-center gap-3 px-4 py-3 text-left transition hover:bg-white/[0.04]"
      >
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#7AA2F7]/15 text-[#7AA2F7]">
          <Music2 className="h-4 w-4" aria-hidden="true" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-xs font-medium text-[#F1F3F8]">
            {song.title} · {song.artist}
          </span>
          <span className="font-mono-tech mt-0.5 block text-[10px] text-[#A0A8BB]">
            Listen on {song.provider}
          </span>
        </span>
        <ChevronDown
          aria-hidden="true"
          className={`h-4 w-4 shrink-0 text-[#A0A8BB] transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <div className="border-t border-white/[0.08] p-2">
          <iframe
            title={`${song.title} by ${song.artist} on ${song.provider}`}
            src={song.embedUrl}
            allow="autoplay *; encrypted-media *; fullscreen *; clipboard-write"
            loading="lazy"
            className="h-[175px] w-full rounded-xl border-0"
          />
          <a
            href={song.url}
            target="_blank"
            rel="noreferrer"
            className="mt-1 block px-2 py-1 text-right text-[11px] text-[#7DCFFF] hover:text-[#F1F3F8]"
          >
            Open in {song.provider}
          </a>
        </div>
      )}
    </div>
  );
}
