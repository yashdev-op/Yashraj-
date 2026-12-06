import { useCallback, useEffect, useRef, useState } from 'react';

export interface BirthdaySongMeta {
  id: string;
  label: string;
}

const YOUTUBE_VIDEO_ID = 'klcrEYG-d-U';
const YOUTUBE_START_SECONDS = 15;

export const BIRTHDAY_SONGS: BirthdaySongMeta[] = [
  { id: 'taare-kitne-yt', label: 'Taare Kitne Neel Gagan Pe' },
  { id: 'jolly-good-fellow', label: 'Jolly Good Fellow' },
  { id: 'royal-fanfare', label: 'Royal Palace Fanfare' },
  { id: 'classic-birthday', label: 'Classic Birthday Piano' },
];

interface MelodyNote {
  freq: number;
  beats: number;
  bass?: number;
  chord?: number[];
  perc?: 'kick' | 'tap' | 'both';
}

interface SongArrangement {
  id: string;
  label: string;
  beatSec: number;
  timbre: 'warm-flute' | 'warm-keys' | 'brass-chime' | 'celesta-piano';
  notes: MelodyNote[];
}

interface YTPlayerInstance {
  playVideo: () => void;
  pauseVideo: () => void;
  stopVideo: () => void;
  seekTo: (seconds: number, allowSeekAhead?: boolean) => void;
  unMute: () => void;
  setVolume: (volume: number) => void;
  getPlayerState: () => number;
  destroy: () => void;
}

interface YTNamespace {
  Player: new (
    element: HTMLElement | string,
    options: {
      width?: number | string;
      height?: number | string;
      videoId: string;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: (event: { target: YTPlayerInstance }) => void;
        onStateChange?: (event: { data: number; target: YTPlayerInstance }) => void;
        onError?: () => void;
      };
    }
  ) => YTPlayerInstance;
  PlayerState: {
    ENDED: number;
    PLAYING: number;
    PAUSED: number;
  };
}

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

// Concert pitch frequencies (Hz)
const N = {
  G2: 98.0,
  A2: 110.0,
  Bb2: 116.54,
  B2: 123.47,
  C3: 130.81,
  D3: 146.83,
  E3: 164.81,
  F3: 174.61,
  Fs3: 185.0,
  G3: 196.0,
  A3: 220.0,
  Bb3: 233.08,
  B3: 246.94,
  C4: 261.63,
  D4: 293.66,
  E4: 329.63,
  F4: 349.23,
  Fs4: 369.99,
  G4: 392.0,
  A4: 440.0,
  Bb4: 466.16,
  B4: 493.88,
  C5: 523.25,
  D5: 587.33,
  E5: 659.25,
  F5: 698.46,
};

const F_CHORD = [N.F3, N.A3, N.C4];
const Bb_CHORD = [N.Bb3, N.D4, N.F4];
const C7_CHORD = [N.G3, N.Bb3, N.E4];

const SONG_ARRANGEMENTS: SongArrangement[] = [
  // 1. Warm fallback arrangement if YouTube embed is blocked
  {
    id: 'taare-kitne-yt',
    label: 'Taare Kitne Neel Gagan Pe',
    beatSec: 0.3,
    timbre: 'warm-flute',
    notes: [
      { freq: N.C4, beats: 0.75, bass: N.F3, chord: F_CHORD, perc: 'kick' },
      { freq: N.C4, beats: 0.75 },
      { freq: N.F4, beats: 0.75, perc: 'tap' },
      { freq: N.F4, beats: 0.75 },
      { freq: N.F4, beats: 1.0, bass: N.F3, perc: 'kick' },
      { freq: N.G4, beats: 0.5 },
      { freq: N.A4, beats: 0.75, perc: 'tap' },
      { freq: N.G4, beats: 0.5 },
      { freq: N.F4, beats: 0.5 },
      { freq: N.G4, beats: 0.5 },
      { freq: N.A4, beats: 1.0, bass: N.F3, chord: F_CHORD, perc: 'both' },

      { freq: N.C4, beats: 0.75, bass: N.F3, chord: F_CHORD, perc: 'kick' },
      { freq: N.C4, beats: 0.75 },
      { freq: N.F4, beats: 0.75, perc: 'tap' },
      { freq: N.F4, beats: 0.75 },
      { freq: N.F4, beats: 1.0, perc: 'kick' },
      { freq: N.A4, beats: 0.5 },
      { freq: N.Bb4, beats: 0.5 },
      { freq: N.C5, beats: 1.0, bass: N.F3, chord: F_CHORD, perc: 'tap' },
      { freq: N.C5, beats: 0.5 },
      { freq: N.D5, beats: 0.75, perc: 'kick' },
      { freq: N.Bb4, beats: 0.5 },
      { freq: N.C5, beats: 0.75, bass: N.C3, chord: C7_CHORD, perc: 'tap' },
      { freq: N.Bb4, beats: 0.5 },
      { freq: N.A4, beats: 0.5 },
      { freq: N.G4, beats: 1.25, perc: 'both' },

      { freq: N.Bb4, beats: 0.75, bass: N.Bb2, chord: Bb_CHORD, perc: 'kick' },
      { freq: N.Bb4, beats: 0.75 },
      { freq: N.Bb4, beats: 0.75, perc: 'tap' },
      { freq: N.Bb4, beats: 0.75 },
      { freq: N.D5, beats: 1.0, bass: N.Bb2, chord: Bb_CHORD, perc: 'kick' },
      { freq: N.D5, beats: 0.75 },
      { freq: N.C5, beats: 1.25, bass: N.F3, chord: F_CHORD, perc: 'tap' },
      { freq: N.C5, beats: 0.75 },

      { freq: N.A4, beats: 0.75, bass: N.F3, chord: F_CHORD, perc: 'kick' },
      { freq: N.A4, beats: 0.75 },
      { freq: N.G4, beats: 0.75, perc: 'tap' },
      { freq: N.F4, beats: 0.75 },
      { freq: N.G4, beats: 0.75, bass: N.C3, chord: C7_CHORD, perc: 'kick' },
      { freq: N.A4, beats: 0.75 },
      { freq: N.G4, beats: 0.5, perc: 'tap' },
      { freq: N.F4, beats: 1.75, bass: N.F3, chord: F_CHORD, perc: 'both' },

      { freq: N.A4, beats: 0.75, bass: N.F3, chord: F_CHORD, perc: 'kick' },
      { freq: N.Bb4, beats: 0.75 },
      { freq: N.C5, beats: 1.0, perc: 'tap' },
      { freq: N.A4, beats: 0.75 },
      { freq: N.Bb4, beats: 0.75 },
      { freq: N.D5, beats: 1.75, bass: N.Bb2, chord: Bb_CHORD, perc: 'both' },

      { freq: N.G4, beats: 0.75, bass: N.C3, chord: C7_CHORD, perc: 'kick' },
      { freq: N.A4, beats: 0.75 },
      { freq: N.Bb4, beats: 1.0, perc: 'tap' },
      { freq: N.G4, beats: 0.75 },
      { freq: N.A4, beats: 0.75 },
      { freq: N.C5, beats: 1.75, bass: N.F3, chord: F_CHORD, perc: 'both' },

      { freq: N.F4, beats: 0.75, bass: N.F3, chord: F_CHORD, perc: 'kick' },
      { freq: N.G4, beats: 0.75 },
      { freq: N.A4, beats: 1.0, perc: 'tap' },
      { freq: N.F4, beats: 0.75 },
      { freq: N.G4, beats: 0.75, bass: N.C3, chord: C7_CHORD },
      { freq: N.G4, beats: 1.5, perc: 'tap' },

      { freq: N.G4, beats: 0.75, bass: N.C3, chord: C7_CHORD, perc: 'kick' },
      { freq: N.F4, beats: 0.75 },
      { freq: N.E4, beats: 0.75, perc: 'tap' },
      { freq: N.D4, beats: 0.75 },
      { freq: N.F4, beats: 2.25, bass: N.F3, chord: F_CHORD, perc: 'both' },
    ],
  },
  // 2. Jolly Good Fellow
  {
    id: 'jolly-good-fellow',
    label: 'Jolly Good Fellow',
    beatSec: 0.21,
    timbre: 'warm-keys',
    notes: [
      { freq: N.D4, beats: 1, bass: N.G2, chord: [N.G3, N.B3, N.D4] },
      { freq: N.G4, beats: 1 },
      { freq: N.B4, beats: 1 },
      { freq: N.D5, beats: 2, bass: N.G2, chord: [N.G3, N.B3, N.D4] },
      { freq: N.D4, beats: 1 },
      { freq: N.B4, beats: 2, bass: N.G2, chord: [N.G3, N.B3, N.D4] },
      { freq: N.B4, beats: 1 },
      { freq: N.B4, beats: 2 },
      { freq: N.A4, beats: 1 },
      { freq: N.B4, beats: 2, bass: N.D3, chord: [N.G3, N.B3, N.D4] },
      { freq: N.C5, beats: 1 },
      { freq: N.B4, beats: 2, bass: N.G2 },
      { freq: N.G4, beats: 1 },
      { freq: N.A4, beats: 2, bass: N.D3, chord: [N.Fs3, N.A3, N.D4] },
      { freq: N.A4, beats: 1 },
      { freq: N.A4, beats: 2 },
      { freq: N.G4, beats: 1 },
      { freq: N.A4, beats: 2, bass: N.D3, chord: [N.Fs3, N.A3, N.C4] },
      { freq: N.B4, beats: 1 },
      { freq: N.G4, beats: 2, bass: N.G2, chord: [N.G3, N.B3, N.D4] },
      { freq: N.D4, beats: 1 },
      { freq: N.B4, beats: 2, bass: N.G2, chord: [N.G3, N.B3, N.D4] },
      { freq: N.B4, beats: 1 },
      { freq: N.B4, beats: 2 },
      { freq: N.A4, beats: 1 },
      { freq: N.B4, beats: 2, bass: N.B2, chord: [N.G3, N.B3, N.D4] },
      { freq: N.C5, beats: 1 },
      { freq: N.D5, beats: 2.5, bass: N.G2, chord: [N.G3, N.B3, N.F4] },
      { freq: N.D5, beats: 0.5 },
      { freq: N.E5, beats: 2, bass: N.C3, chord: [N.G3, N.C4, N.E4] },
      { freq: N.E5, beats: 1 },
      { freq: N.E5, beats: 2 },
      { freq: N.D5, beats: 1 },
      { freq: N.C5, beats: 2, bass: N.A2, chord: [N.A3, N.C4, N.E4] },
      { freq: N.B4, beats: 1 },
      { freq: N.A4, beats: 2, bass: N.D3, chord: [N.Fs3, N.A3, N.D4] },
      { freq: N.G4, beats: 3.5, bass: N.G2, chord: [N.G3, N.B3, N.D4] },
    ],
  },
  // 3. Royal Palace Fanfare
  {
    id: 'royal-fanfare',
    label: 'Royal Palace Fanfare',
    beatSec: 0.27,
    timbre: 'brass-chime',
    notes: [
      { freq: N.C4, beats: 0.75, bass: N.F3, chord: F_CHORD },
      { freq: N.F4, beats: 0.75 },
      { freq: N.A4, beats: 1.5, bass: N.F3, chord: F_CHORD },
      { freq: N.G4, beats: 0.75 },
      { freq: N.A4, beats: 0.75 },
      { freq: N.Bb4, beats: 1.5, bass: N.Bb2, chord: Bb_CHORD },
      { freq: N.C5, beats: 1, bass: N.F3, chord: F_CHORD },
      { freq: N.C5, beats: 0.5 },
      { freq: N.D5, beats: 1 },
      { freq: N.C5, beats: 0.5 },
      { freq: N.A4, beats: 1.5, bass: N.D3, chord: [N.F3, N.A3, N.D4] },
      { freq: N.F4, beats: 1 },
      { freq: N.G4, beats: 1, bass: N.G3, chord: [N.G3, N.Bb3, N.D4] },
      { freq: N.A4, beats: 0.5 },
      { freq: N.Bb4, beats: 1 },
      { freq: N.G4, beats: 0.5 },
      { freq: N.C5, beats: 2, bass: N.C3, chord: C7_CHORD },
      { freq: N.F5, beats: 1.5, bass: N.F3, chord: F_CHORD },
      { freq: N.E5, beats: 0.75 },
      { freq: N.D5, beats: 0.75 },
      { freq: N.C5, beats: 1.5, bass: N.D3, chord: [N.F3, N.A3, N.D4] },
      { freq: N.A4, beats: 1 },
      { freq: N.Bb4, beats: 1, bass: N.Bb2, chord: Bb_CHORD },
      { freq: N.C5, beats: 0.75 },
      { freq: N.D5, beats: 0.75 },
      { freq: N.C5, beats: 1.5, bass: N.C3, chord: C7_CHORD },
      { freq: N.G4, beats: 1 },
      { freq: N.A4, beats: 1, bass: N.F3, chord: F_CHORD },
      { freq: N.Bb4, beats: 0.75 },
      { freq: N.C5, beats: 0.75 },
      { freq: N.A4, beats: 1, bass: N.C3, chord: C7_CHORD },
      { freq: N.G4, beats: 0.75 },
      { freq: N.F4, beats: 3, bass: N.F3, chord: F_CHORD },
    ],
  },
  // 4. Classic Birthday Piano
  {
    id: 'classic-birthday',
    label: 'Classic Birthday Piano',
    beatSec: 0.34,
    timbre: 'celesta-piano',
    notes: [
      { freq: N.C4, beats: 0.75, bass: N.F3 },
      { freq: N.C4, beats: 0.25 },
      { freq: N.D4, beats: 1, bass: N.F3, chord: F_CHORD },
      { freq: N.C4, beats: 1 },
      { freq: N.F4, beats: 1, bass: N.F3, chord: F_CHORD },
      { freq: N.E4, beats: 2, bass: N.C3, chord: C7_CHORD },
      { freq: N.C4, beats: 0.75 },
      { freq: N.C4, beats: 0.25 },
      { freq: N.D4, beats: 1, bass: N.C3, chord: C7_CHORD },
      { freq: N.C4, beats: 1 },
      { freq: N.G4, beats: 1, bass: N.C3, chord: C7_CHORD },
      { freq: N.F4, beats: 2, bass: N.F3, chord: F_CHORD },
      { freq: N.C4, beats: 0.75 },
      { freq: N.C4, beats: 0.25 },
      { freq: N.C5, beats: 1, bass: N.F3, chord: F_CHORD },
      { freq: N.A4, beats: 1 },
      { freq: N.F4, beats: 1, bass: N.Bb2, chord: Bb_CHORD },
      { freq: N.E4, beats: 1 },
      { freq: N.D4, beats: 2 },
      { freq: N.Bb4, beats: 0.75, bass: N.C3, chord: Bb_CHORD },
      { freq: N.Bb4, beats: 0.25 },
      { freq: N.A4, beats: 1, bass: N.F3, chord: F_CHORD },
      { freq: N.F4, beats: 1 },
      { freq: N.G4, beats: 1, bass: N.C3, chord: C7_CHORD },
      { freq: N.F4, beats: 2.8, bass: N.F3, chord: F_CHORD },
    ],
  },
];

export function useBirthdayMelody() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [songIndex, setSongIndex] = useState(0);

  const ctxRef = useRef<AudioContext | null>(null);
  const masterFilterRef = useRef<BiquadFilterNode | null>(null);
  const timerRef = useRef<number | null>(null);
  const stepRef = useRef(0);
  const songIndexRef = useRef(0);

  // YouTube background audio player state for https://www.youtube.com/watch?v=klcrEYG-d-U
  const ytHostRef = useRef<HTMLDivElement | null>(null);
  const ytPlayerRef = useRef<YTPlayerInstance | null>(null);
  const ytReadyRef = useRef(false);
  const ytErroredRef = useRef(false);
  const ytActuallyPlayingRef = useRef(false);
  const ytHasStartedOnceRef = useRef(false);
  const pendingYtPlayRef = useRef(false);
  const ytFallbackTimerRef = useRef<number | null>(null);

  const clearWebAudio = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (ctxRef.current) {
      void ctxRef.current.close();
      ctxRef.current = null;
    }
    masterFilterRef.current = null;
  }, []);

  const clearFallbackTimer = useCallback(() => {
    if (ytFallbackTimerRef.current !== null) {
      window.clearTimeout(ytFallbackTimerRef.current);
      ytFallbackTimerRef.current = null;
    }
  }, []);

  const scheduleNextNote = useCallback(() => {
    const ctx = ctxRef.current;
    const output = masterFilterRef.current;
    if (!ctx || !output) return;

    const song = SONG_ARRANGEMENTS[songIndexRef.current % SONG_ARRANGEMENTS.length];
    const note = song.notes[stepRef.current % song.notes.length];
    stepRef.current += 1;

    const now = ctx.currentTime;
    const duration = note.beats * song.beatSec;

    const leadOsc = ctx.createOscillator();
    const leadGain = ctx.createGain();
    leadOsc.type = song.timbre === 'brass-chime' ? 'sawtooth' : 'triangle';
    leadOsc.frequency.setValueAtTime(note.freq, now);

    const leadPeak = song.timbre === 'brass-chime' ? 0.055 : 0.085;
    leadGain.gain.setValueAtTime(0.001, now);
    leadGain.gain.exponentialRampToValueAtTime(leadPeak, now + 0.018);
    leadGain.gain.exponentialRampToValueAtTime(0.001, now + duration * 0.95);
    leadOsc.connect(leadGain);
    leadGain.connect(output);
    leadOsc.start(now);
    leadOsc.stop(now + duration);

    const bodyOsc = ctx.createOscillator();
    const bodyGain = ctx.createGain();
    bodyOsc.type = 'sine';
    bodyOsc.frequency.setValueAtTime(note.freq, now);
    bodyGain.gain.setValueAtTime(0.001, now);
    bodyGain.gain.exponentialRampToValueAtTime(0.06, now + 0.015);
    bodyGain.gain.exponentialRampToValueAtTime(0.001, now + duration * 0.92);
    bodyOsc.connect(bodyGain);
    bodyGain.connect(output);
    bodyOsc.start(now);
    bodyOsc.stop(now + duration);

    if (note.bass) {
      const bassOsc = ctx.createOscillator();
      const bassGain = ctx.createGain();
      bassOsc.type = 'sine';
      bassOsc.frequency.setValueAtTime(note.bass, now);
      const bassLen = Math.max(duration * 1.4, 0.44);
      bassGain.gain.setValueAtTime(0.001, now);
      bassGain.gain.exponentialRampToValueAtTime(0.08, now + 0.024);
      bassGain.gain.exponentialRampToValueAtTime(0.001, now + bassLen);
      bassOsc.connect(bassGain);
      bassGain.connect(output);
      bassOsc.start(now);
      bassOsc.stop(now + bassLen);
    }

    if (note.chord && note.chord.length > 0) {
      note.chord.forEach((chordFreq, idx) => {
        const strumDelay = idx * 0.022;
        const chordOsc = ctx.createOscillator();
        const chordGain = ctx.createGain();
        chordOsc.type = 'triangle';
        chordOsc.frequency.setValueAtTime(chordFreq, now + strumDelay);
        const chordLen = Math.max(duration * 1.5, 0.5);
        chordGain.gain.setValueAtTime(0.001, now + strumDelay);
        chordGain.gain.exponentialRampToValueAtTime(0.022, now + strumDelay + 0.02);
        chordGain.gain.exponentialRampToValueAtTime(0.001, now + strumDelay + chordLen);
        chordOsc.connect(chordGain);
        chordGain.connect(output);
        chordOsc.start(now + strumDelay);
        chordOsc.stop(now + strumDelay + chordLen);
      });
    }

    if (note.perc === 'kick' || note.perc === 'both') {
      const bayaOsc = ctx.createOscillator();
      const bayaGain = ctx.createGain();
      bayaOsc.type = 'sine';
      bayaOsc.frequency.setValueAtTime(115, now);
      bayaOsc.frequency.exponentialRampToValueAtTime(60, now + 0.14);
      bayaGain.gain.setValueAtTime(0.001, now);
      bayaGain.gain.exponentialRampToValueAtTime(0.085, now + 0.008);
      bayaGain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
      bayaOsc.connect(bayaGain);
      bayaGain.connect(output);
      bayaOsc.start(now);
      bayaOsc.stop(now + 0.17);
    }

    if (note.perc === 'tap' || note.perc === 'both') {
      const dayaOsc = ctx.createOscillator();
      const dayaGain = ctx.createGain();
      dayaOsc.type = 'triangle';
      dayaOsc.frequency.setValueAtTime(360, now);
      dayaOsc.frequency.exponentialRampToValueAtTime(230, now + 0.07);
      dayaGain.gain.setValueAtTime(0.001, now);
      dayaGain.gain.exponentialRampToValueAtTime(0.04, now + 0.005);
      dayaGain.gain.exponentialRampToValueAtTime(0.001, now + 0.085);
      dayaOsc.connect(dayaGain);
      dayaGain.connect(output);
      dayaOsc.start(now);
      dayaOsc.stop(now + 0.09);
    }

    timerRef.current = window.setTimeout(scheduleNextNote, duration * 1000);
  }, []);

  const startWebAudioFallback = useCallback(() => {
    clearWebAudio();

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    if (ctx.state === 'suspended') {
      void ctx.resume();
    }

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2200, ctx.currentTime);
    filter.Q.setValueAtTime(0.6, ctx.currentTime);

    const compressor = ctx.createDynamicsCompressor();
    compressor.threshold.setValueAtTime(-16, ctx.currentTime);
    compressor.ratio.setValueAtTime(3.5, ctx.currentTime);

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.9, ctx.currentTime);

    filter.connect(compressor);
    compressor.connect(masterGain);
    masterGain.connect(ctx.destination);

    ctxRef.current = ctx;
    masterFilterRef.current = filter;
    stepRef.current = 0;
    setIsPlaying(true);
    scheduleNextNote();
  }, [clearWebAudio, scheduleNextNote]);

  // Mount hidden YouTube audio host and initialize IFrame Player API
  useEffect(() => {
    const host = document.createElement('div');
    host.id = 'yt-birthday-audio-host';
    host.setAttribute('aria-hidden', 'true');
    host.style.position = 'fixed';
    host.style.left = '-9999px';
    host.style.bottom = '0';
    host.style.width = '200px';
    host.style.height = '200px';
    host.style.opacity = '0.01';
    host.style.pointerEvents = 'none';

    const playerNode = document.createElement('div');
    host.appendChild(playerNode);
    document.body.appendChild(host);
    ytHostRef.current = host;

    const initPlayer = () => {
      if (!window.YT?.Player || ytPlayerRef.current) return;
      ytPlayerRef.current = new window.YT.Player(playerNode, {
        width: 200,
        height: 200,
        videoId: YOUTUBE_VIDEO_ID,
        playerVars: {
          autoplay: 0,
          controls: 0,
          disablekb: 1,
          fs: 0,
          loop: 1,
          playlist: YOUTUBE_VIDEO_ID,
          start: YOUTUBE_START_SECONDS,
          playsinline: 1,
          rel: 0,
          origin: window.location.origin,
        },
        events: {
          onReady: (event) => {
            ytReadyRef.current = true;
            if (pendingYtPlayRef.current && songIndexRef.current === 0) {
              pendingYtPlayRef.current = false;
              event.target.unMute();
              event.target.setVolume(88);
              if (!ytHasStartedOnceRef.current) {
                ytHasStartedOnceRef.current = true;
                event.target.seekTo(YOUTUBE_START_SECONDS, true);
              }
              event.target.playVideo();
            }
          },
          onStateChange: (event) => {
            const playingState = window.YT?.PlayerState?.PLAYING ?? 1;
            const endedState = window.YT?.PlayerState?.ENDED ?? 0;
            if (event.data === playingState) {
              ytActuallyPlayingRef.current = true;
              clearFallbackTimer();
              clearWebAudio();
              setIsPlaying(true);
            } else if (event.data === endedState && songIndexRef.current === 0) {
              event.target.seekTo(YOUTUBE_START_SECONDS, true);
              event.target.playVideo();
            }
          },
          onError: () => {
            ytErroredRef.current = true;
            ytActuallyPlayingRef.current = false;
            clearFallbackTimer();
            if (songIndexRef.current === 0 && pendingYtPlayRef.current) {
              pendingYtPlayRef.current = false;
              startWebAudioFallback();
            }
          },
        },
      });
    };

    if (window.YT?.Player) {
      initPlayer();
    } else {
      const prevReady = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        prevReady?.();
        initPlayer();
      };

      if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
        const script = document.createElement('script');
        script.src = 'https://www.youtube.com/iframe_api';
        script.async = true;
        script.onerror = () => {
          ytErroredRef.current = true;
        };
        document.head.appendChild(script);
      }
    }

    return () => {
      clearFallbackTimer();
      clearWebAudio();
      try {
        ytPlayerRef.current?.destroy();
      } catch {
        // Ignore teardown errors
      }
      ytPlayerRef.current = null;
      host.remove();
    };
  }, [clearFallbackTimer, clearWebAudio, startWebAudioFallback]);

  const stopMelody = useCallback(() => {
    pendingYtPlayRef.current = false;
    ytActuallyPlayingRef.current = false;
    clearFallbackTimer();
    clearWebAudio();
    try {
      ytPlayerRef.current?.pauseVideo();
    } catch {
      // Ignore pause errors if player not ready
    }
    setIsPlaying(false);
  }, [clearFallbackTimer, clearWebAudio]);

  const startMelody = useCallback(
    (overrideSongIndex?: number) => {
      const targetIndex =
        typeof overrideSongIndex === 'number'
          ? overrideSongIndex
          : songIndexRef.current;

      if (typeof overrideSongIndex === 'number') {
        songIndexRef.current = targetIndex;
        setSongIndex(targetIndex);
      }

      clearFallbackTimer();
      clearWebAudio();

      // Track 0 uses the requested YouTube track starting at 15 seconds
      if (targetIndex === 0 && !ytErroredRef.current) {
        setIsPlaying(true);
        pendingYtPlayRef.current = true;

        if (ytReadyRef.current && ytPlayerRef.current) {
          try {
            ytPlayerRef.current.unMute();
            ytPlayerRef.current.setVolume(88);
            if (!ytHasStartedOnceRef.current) {
              ytHasStartedOnceRef.current = true;
              ytPlayerRef.current.seekTo(YOUTUBE_START_SECONDS, true);
            }
            ytPlayerRef.current.playVideo();
            pendingYtPlayRef.current = false;
          } catch {
            ytErroredRef.current = true;
            startWebAudioFallback();
            return;
          }
        }

        // Automatically fall back to clean warm Web Audio tune if YouTube embed is blocked
        ytFallbackTimerRef.current = window.setTimeout(() => {
          if (!ytActuallyPlayingRef.current && songIndexRef.current === 0) {
            pendingYtPlayRef.current = false;
            startWebAudioFallback();
          }
        }, 2200);
        return;
      }

      // Pause YouTube if switching to one of the alternate Web Audio tunes
      try {
        ytPlayerRef.current?.pauseVideo();
      } catch {
        // Ignore if not mounted
      }
      ytActuallyPlayingRef.current = false;
      startWebAudioFallback();
    },
    [clearFallbackTimer, clearWebAudio, startWebAudioFallback]
  );

  const toggleMelody = useCallback(() => {
    if (isPlaying) {
      stopMelody();
    } else {
      startMelody();
    }
  }, [isPlaying, startMelody, stopMelody]);

  const nextSong = useCallback(() => {
    const nextIdx = (songIndexRef.current + 1) % SONG_ARRANGEMENTS.length;
    startMelody(nextIdx);
  }, [startMelody]);

  const stableStartMelody = useCallback(() => {
    startMelody();
  }, [startMelody]);

  return {
    isPlaying,
    songIndex,
    currentSong: BIRTHDAY_SONGS[songIndex] ?? BIRTHDAY_SONGS[0],
    songs: BIRTHDAY_SONGS,
    startMelody: stableStartMelody,
    stopMelody,
    toggleMelody,
    nextSong,
  };
}
