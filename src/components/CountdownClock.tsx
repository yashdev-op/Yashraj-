import React, { useEffect, useState } from 'react';
import { PartyPopper, RotateCcw } from 'lucide-react';
import { triggerRoyalFireworks } from '../lib/fireworksShow';

interface CountdownClockProps {
  birthdayIso: string;
  brotherName: string;
  turningAge: number;
}

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isArrived: boolean;
}

function computeTimeRemaining(targetIso: string): TimeRemaining {
  const targetMs = new Date(targetIso).getTime();
  const nowMs = Date.now();
  if (Number.isNaN(targetMs)) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isArrived: false };
  }

  const diffMs = targetMs - nowMs;
  if (diffMs <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isArrived: true };
  }

  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds, isArrived: false };
}

function formatPad(value: number): string {
  return String(value).padStart(2, '0');
}

function formatTargetDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return 'December 7, 2026';
  return date.toLocaleDateString(undefined, {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

export const CountdownClock: React.FC<CountdownClockProps> = ({
  birthdayIso,
  brotherName,
  turningAge,
}) => {
  const [remaining, setRemaining] = useState<TimeRemaining>(() =>
    computeTimeRemaining(birthdayIso)
  );
  const [previewCelebration, setPreviewCelebration] = useState(false);

  useEffect(() => {
    setRemaining(computeTimeRemaining(birthdayIso));
    const timer = window.setInterval(() => {
      setRemaining(computeTimeRemaining(birthdayIso));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [birthdayIso]);

  const triggerBirthdayBurst = () => {
    setPreviewCelebration(true);
    triggerRoyalFireworks(10000);
  };

  const showCelebrationState = remaining.isArrived || previewCelebration;
  const formattedDate = formatTargetDate(birthdayIso);

  const units = [
    { label: 'Days', value: formatPad(remaining.days) },
    { label: 'Hours', value: formatPad(remaining.hours) },
    { label: 'Minutes', value: formatPad(remaining.minutes) },
    { label: 'Seconds', value: formatPad(remaining.seconds) },
  ];

  return (
    <section
      id="countdown"
      aria-label="Birthday countdown clock"
      className="border-y border-white/10 bg-[#0B1120]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-12">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs text-white/65">
              <span>Countdown to {formattedDate}</span>
              <span aria-hidden="true">·</span>
              <span>Turning {turningAge}</span>
              <span aria-hidden="true">·</span>
              <span>Local Time</span>
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-white">
              {showCelebrationState
                ? `Happy ${turningAge}th Birthday, ${brotherName}`
                : `Counting down to ${brotherName}'s ${turningAge}th`}
            </h2>
          </div>

          <div className="shrink-0">
            {previewCelebration && !remaining.isArrived ? (
              <button
                type="button"
                onClick={() => setPreviewCelebration(false)}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-white/5 border border-white/15 rounded-lg hover:bg-white/10 transition-colors whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C451]"
              >
                <RotateCcw className="w-3.5 h-3.5 text-[#F5C451]" aria-hidden="true" />
                Back to Live Clock
              </button>
            ) : (
              <button
                type="button"
                onClick={triggerBirthdayBurst}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-[#060911] bg-[#F5C451] rounded-lg hover:bg-[#F7D06B] transition-colors whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <PartyPopper className="w-3.5 h-3.5" aria-hidden="true" />
                {remaining.isArrived ? 'Celebrate Again' : 'Preview Midnight Toast'}
              </button>
            )}
          </div>
        </div>

        {showCelebrationState ? (
          <div className="mt-8 p-6 sm:p-8 rounded-2xl border border-[#F5C451]/45 bg-gradient-to-r from-[#1D1221]/90 via-[#0E162B]/90 to-[#0B1120] flex flex-col md:flex-row md:items-end justify-between gap-6 shadow-[0_0_45px_rgba(245,196,81,0.12)]">
            <div className="space-y-2">
              <p className="font-mono text-3xl sm:text-5xl font-semibold tracking-tight text-[#F5C451] tabular-nums">
                20 · 12 · 07 · 2026
              </p>
              <p className="text-sm sm:text-base text-white/85 max-w-2xl leading-relaxed">
                {remaining.isArrived
                  ? `December 7, 2026 has officially arrived. Welcome to chapter twenty, ${brotherName}.`
                  : `Here is how this page celebrates when the clock strikes midnight on ${formattedDate}.`}
              </p>
            </div>
            <p className="text-xs font-mono text-[#F5C451] tabular-nums">
              7,305 days since December 7, 2006
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5 pt-7">
            {units.map((unit) => (
              <div
                key={unit.label}
                className="relative rounded-2xl border border-[#F5C451]/30 bg-gradient-to-b from-[#131D36]/90 to-[#080D1A]/95 p-5 sm:p-6 flex flex-col justify-between shadow-[0_0_32px_rgba(245,196,81,0.07)] overflow-hidden"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-10 -right-10 w-24 h-24 rounded-full bg-[#F5C451]/10 blur-xl"
                />
                <span className="font-mono text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight bg-gradient-to-b from-[#FFF7DC] via-[#F5C451] to-[#D99B26] bg-clip-text text-transparent tabular-nums">
                  {unit.value}
                </span>
                <span className="mt-2 text-xs font-semibold uppercase tracking-[0.16em] text-white/70">
                  {unit.label}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
