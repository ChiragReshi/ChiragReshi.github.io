import { useEffect, useRef, useState } from 'react';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { profile } from '../data/profile';

interface MusicPlayerProps {
  playing: boolean;
  onTogglePlaying: () => void;
}

const VOLUME_KEY = 'cr-portfolio-volume';

export function MusicPlayer({ playing, onTogglePlaying }: MusicPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [volume, setVolume] = useState<number>(() => {
    try {
      const saved = window.localStorage.getItem(VOLUME_KEY);
      return saved ? Math.min(1, Math.max(0, Number(saved))) : 0.35;
    } catch {
      return 0.35;
    }
  });
  const [unavailable, setUnavailable] = useState(!profile.hasAudio);

  useEffect(() => {
    if (!profile.hasAudio || !audioRef.current) return;
    audioRef.current.volume = volume;
    try {
      window.localStorage.setItem(VOLUME_KEY, String(volume));
    } catch {
      // Ignore storage errors
    }
  }, [volume]);

  useEffect(() => {
    if (!profile.hasAudio || !audioRef.current) return;
    if (playing) {
      audioRef.current.play().catch(() => {
        setUnavailable(true);
      });
    } else {
      audioRef.current.pause();
    }
  }, [playing]);

  if (!profile.hasAudio) {
    return null;
  }

  return (
    <div
      aria-label="Background music player"
      className="fixed bottom-4 right-4 z-30 flex items-center gap-3 rounded-2xl border border-white/[0.1] bg-[#141824]/90 px-3.5 py-2.5 shadow-xl backdrop-blur-md"
    >
      <audio
        ref={audioRef}
        src={profile.audioPath}
        loop
        preload="none"
        onError={() => setUnavailable(true)}
      />

      <button
        type="button"
        disabled={unavailable}
        onClick={onTogglePlaying}
        aria-label={playing ? 'Pause music' : 'Play music'}
        className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#7AA2F7]/20 text-[#7AA2F7] transition hover:bg-[#7AA2F7]/30 disabled:opacity-40"
      >
        {playing ? (
          <Pause className="h-3.5 w-3.5" aria-hidden="true" />
        ) : (
          <Play className="h-3.5 w-3.5" aria-hidden="true" />
        )}
      </button>

      <div className="hidden sm:block">
        <p className="text-xs font-medium text-[#F1F3F8]">{profile.audioTitle}</p>
        <p className="font-mono-tech text-[10px] text-[#A0A8BB]">
          {unavailable ? 'Audio file missing' : profile.audioSubtitle}
        </p>
      </div>

      <div className="flex items-center gap-1.5">
        {volume === 0 ? (
          <VolumeX className="h-3.5 w-3.5 text-[#A0A8BB]" aria-hidden="true" />
        ) : (
          <Volume2 className="h-3.5 w-3.5 text-[#A0A8BB]" aria-hidden="true" />
        )}
        <label htmlFor="music-volume" className="sr-only">
          Music volume
        </label>
        <input
          id="music-volume"
          type="range"
          min={0}
          max={1}
          step={0.05}
          value={volume}
          onChange={(e) => setVolume(Number(e.target.value))}
          className="h-1 w-16 accent-[#7AA2F7]"
        />
      </div>
    </div>
  );
}
