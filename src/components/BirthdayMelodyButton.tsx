import React from 'react';
import { Music, SkipForward, VolumeX } from 'lucide-react';

interface BirthdayMelodyButtonProps {
  isPlaying: boolean;
  songLabel: string;
  onToggle: () => void;
  onNextSong: () => void;
}

export const BirthdayMelodyButton: React.FC<BirthdayMelodyButtonProps> = ({
  isPlaying,
  songLabel,
  onToggle,
  onNextSong,
}) => {
  return (
    <div className="inline-flex items-center rounded-xl border border-white/15 bg-white/5 overflow-hidden shrink-0">
      <button
        type="button"
        onClick={onToggle}
        aria-pressed={isPlaying}
        className={`inline-flex items-center gap-2 px-4 py-3 text-sm font-medium transition-colors whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#F5C451] ${
          isPlaying
            ? 'bg-[#F5C451]/15 text-[#F5C451]'
            : 'text-white hover:text-[#F5C451]'
        }`}
      >
        {isPlaying ? (
          <>
            <VolumeX className="w-4 h-4 text-[#F5C451]" aria-hidden="true" />
            <span>Pause · {songLabel}</span>
          </>
        ) : (
          <>
            <Music className="w-4 h-4 text-[#F5C451]" aria-hidden="true" />
            <span>Play · {songLabel}</span>
          </>
        )}
      </button>

      <button
        type="button"
        onClick={onNextSong}
        title="Switch birthday song"
        aria-label={`Change song (currently ${songLabel})`}
        className="inline-flex items-center gap-1.5 px-3 py-3 text-xs font-medium text-white/80 hover:text-[#F5C451] hover:bg-white/5 border-l border-white/15 transition-colors whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#F5C451]"
      >
        <SkipForward className="w-3.5 h-3.5 text-[#F5C451]" aria-hidden="true" />
        <span>Next Song</span>
      </button>
    </div>
  );
};
