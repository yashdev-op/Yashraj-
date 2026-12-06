import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { Flame, Gift, Heart, RefreshCw, RotateCcw, Sparkles, Wind } from 'lucide-react';
import { triggerRoyalFireworks, useFireworksCountdown } from '../lib/fireworksShow';

interface SurpriseBoxProps {
  brotherName: string;
}

const BIRTHDAY_BLESSINGS = [
  'May your 20th year bring razor-sharp clarity in every GATE mock test and effortless recall on exam day.',
  'May every early morning you spent revising concepts turn into the exact rank and college you have dreamed of.',
  'Wishing you iron health, calm nerves under pressure, and laughter that fills every room you walk into.',
  'Here is to growing stronger, bolder, and wiser at 20—never forgetting how proud your younger sibling is of you.',
  'May every tough numerical click into place and every late night at your desk pay off tenfold this year.',
  'Even after the biggest milestones ahead, may you always keep time for road trips, good music, and family dinners.',
];

export const SurpriseBox: React.FC<SurpriseBoxProps> = ({ brotherName }) => {
  const [candlesLit, setCandlesLit] = useState(true);
  const [wishMade, setWishMade] = useState(false);

  const [unwrapped, setUnwrapped] = useState(false);
  const [blessingIndex, setBlessingIndex] = useState(0);
  const [cheersCount, setCheersCount] = useState(20);
  const fireworksSecondsLeft = useFireworksCountdown();

  const launchFireworks = () => {
    triggerRoyalFireworks(10000);
  };

  const handleBlowCandles = () => {
    if (!candlesLit) return;
    setCandlesLit(false);
    setWishMade(true);
    launchFireworks();
  };

  const handleRelightCandles = () => {
    setCandlesLit(true);
  };

  const handleUnwrap = () => {
    setUnwrapped(true);
    launchFireworks();
  };

  const handleNextBlessing = () => {
    setBlessingIndex((prev) => (prev + 1) % BIRTHDAY_BLESSINGS.length);
  };

  const handleSendCheer = () => {
    setCheersCount((prev) => prev + 1);
    confetti({
      particleCount: 32,
      spread: 50,
      origin: { y: 0.7 },
      colors: ['#F5C451', '#FFF8E7'],
    });
  };

  return (
    <section
      id="surprise-box"
      className="border-t border-white/10 bg-[#0B1120] py-16 sm:py-24"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left: Interactive 20th Birthday Cake & Candle Wish */}
        <div className="bg-gradient-to-br from-[#0F172A] via-[#0C1324] to-[#080D1A] border border-[#F5C451]/30 rounded-2xl p-8 sm:p-10 text-center flex flex-col justify-between gap-8 shadow-[0_0_45px_rgba(245,196,81,0.06)]">
          <div className="space-y-2">
            <div className="flex items-center justify-center gap-2 text-xs text-[#F5C451]">
              <span>Birthday Ritual</span>
              <span aria-hidden="true">·</span>
              <span>Make a Wish</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white headline-balance">
              {candlesLit
                ? `Blow Out Your 20th Candles, ${brotherName}`
                : 'Wish Locked In for Chapter Twenty'}
            </h2>
          </div>

          {/* Illustrated Layered SVG Cake with Interactive Flames */}
          <div className="mx-auto w-full max-w-[260px] py-2">
            <svg
              viewBox="0 0 240 190"
              className="w-full h-auto"
              role="img"
              aria-label={
                candlesLit
                  ? 'Birthday cake with lit 20th candles'
                  : 'Birthday cake with candles blown out'
              }
            >
              {/* Plate */}
              <ellipse cx="120" cy="172" rx="95" ry="11" fill="#1E293B" stroke="#F5C451" strokeOpacity="0.4" strokeWidth="1.5" />

              {/* Bottom Tier */}
              <rect x="44" y="118" width="152" height="50" rx="10" fill="#291B18" stroke="#F5C451" strokeOpacity="0.35" strokeWidth="1.5" />
              <path
                d="M44 128 Q63 140 82 128 T120 128 T158 128 T196 128 L196 118 Q196 112 190 112 L50 112 Q44 112 44 118 Z"
                fill="#F5C451"
                fillOpacity="0.88"
              />

              {/* Top Tier */}
              <rect x="66" y="74" width="108" height="44" rx="9" fill="#3B2520" stroke="#F5C451" strokeOpacity="0.4" strokeWidth="1.5" />
              <path
                d="M66 84 Q80 94 94 84 T120 84 T146 84 T174 84 L174 74 Q174 68 168 68 L72 68 Q66 68 66 74 Z"
                fill="#FFF8E7"
                fillOpacity="0.92"
              />

              {/* 2 and 0 Candles */}
              <rect x="94" y="38" width="12" height="32" rx="3" fill="#F5C451" />
              <rect x="134" y="38" width="12" height="32" rx="3" fill="#F5C451" />
              <text x="100" y="59" textAnchor="middle" fill="#060911" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                2
              </text>
              <text x="140" y="59" textAnchor="middle" fill="#060911" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                0
              </text>

              {/* Wicks */}
              <line x1="100" y1="32" x2="100" y2="38" stroke="#E2E8F0" strokeWidth="1.5" />
              <line x1="140" y1="32" x2="140" y2="38" stroke="#E2E8F0" strokeWidth="1.5" />

              {candlesLit ? (
                <g className="animate-mashal-glow" style={{ transformOrigin: '120px 22px' }}>
                  {/* Warm Flame Glows */}
                  <circle cx="100" cy="22" r="15" fill="#F5C451" fillOpacity="0.28" />
                  <circle cx="140" cy="22" r="15" fill="#F5C451" fillOpacity="0.28" />
                  {/* Flames */}
                  <path d="M100 10 C107 19 107 27 100 32 C93 27 93 19 100 10 Z" fill="#F59E0B" />
                  <path d="M100 16 C103.5 21 103.5 26 100 29 C96.5 26 96.5 21 100 16 Z" fill="#FEF3C7" />
                  <path d="M140 10 C147 19 147 27 140 32 C133 27 133 19 140 10 Z" fill="#F59E0B" />
                  <path d="M140 16 C143.5 21 143.5 26 140 29 C136.5 26 136.5 21 140 16 Z" fill="#FEF3C7" />
                </g>
              ) : (
                <g stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.65">
                  <path d="M100 30 Q95 22 101 15" />
                  <path d="M140 30 Q145 22 139 15" />
                </g>
              )}
            </svg>
          </div>

          <div className="space-y-4">
            <p className="text-sm text-white/75 max-w-md mx-auto leading-relaxed">
              {wishMade && !candlesLit
                ? 'Here is to turning 20 with full confidence—may every GATE dream and personal wish come true.'
                : 'Close your eyes, think of your biggest goal for 2027, and tap below to blow out the candles.'}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3">
              {candlesLit ? (
                <button
                  type="button"
                  onClick={handleBlowCandles}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold bg-[#F5C451] text-[#060911] rounded-xl shadow-[0_0_25px_rgba(245,196,81,0.3)] hover:bg-[#F7D06B] transition-all whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <Wind className="w-4 h-4" aria-hidden="true" />
                  Blow Out Candles
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleRelightCandles}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-medium text-white bg-white/5 border border-white/15 rounded-xl hover:border-[#F5C451] transition-colors whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C451]"
                >
                  <Flame className="w-4 h-4 text-[#F5C451]" aria-hidden="true" />
                  Relight Candles
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Right: Surprise Gift Box & Blessings Deck */}
        <div className="bg-gradient-to-br from-[#0F172A] via-[#0C1324] to-[#080D1A] border border-[#F5C451]/30 rounded-2xl p-8 sm:p-10 text-center flex flex-col justify-between gap-8 shadow-[0_0_45px_rgba(245,196,81,0.06)]">
          <div className="space-y-2">
            <div className="flex items-center justify-center gap-2 text-xs text-[#F5C451]">
              <span>20th Birthday Surprise</span>
              <span aria-hidden="true">·</span>
              <span>For {brotherName}</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white headline-balance">
              {unwrapped ? 'Blessings for Growth, Power & GATE' : 'Open Your Birthday Surprise Box'}
            </h2>
          </div>

          {!unwrapped ? (
            <>
              <div className="mx-auto w-24 h-24 rounded-2xl bg-[#060911] border border-[#F5C451]/45 flex items-center justify-center shadow-[0_0_25px_rgba(245,196,81,0.18)]">
                <svg
                  viewBox="0 0 64 64"
                  className="w-12 h-12 text-[#F5C451]"
                  fill="none"
                  aria-hidden="true"
                >
                  <rect x="12" y="26" width="40" height="28" rx="4" stroke="#FFFFFF" strokeWidth="2" />
                  <rect x="9" y="18" width="46" height="8" rx="2" stroke="#FFFFFF" strokeWidth="2" fill="#0C1324" />
                  <line x1="32" y1="18" x2="32" y2="54" stroke="currentColor" strokeWidth="2.5" />
                  <path d="M32 18C27 12 20 12 20 16C20 18 26 18 32 18Z" stroke="currentColor" strokeWidth="2" />
                  <path d="M32 18C37 12 44 12 44 16C44 18 38 18 32 18Z" stroke="currentColor" strokeWidth="2" />
                </svg>
              </div>

              <div className="space-y-4">
                <p className="text-sm text-white/75 max-w-md mx-auto leading-relaxed">
                  Tap below to unwrap a stack of birthday blessings and launch celebratory fireworks for turning 20.
                </p>

                <button
                  type="button"
                  onClick={handleUnwrap}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold bg-[#F5C451] text-[#060911] rounded-xl shadow-[0_0_25px_rgba(245,196,81,0.3)] hover:bg-[#F7D06B] transition-all whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <Gift className="w-4 h-4" aria-hidden="true" />
                  Unwrap Birthday Surprise
                </button>
              </div>
            </>
          ) : (
            <>
              <div className="p-6 rounded-xl bg-[#060911]/80 border border-white/10 space-y-3">
                <p className="font-mono text-xs text-[#F5C451] tabular-nums">
                  Blessing {blessingIndex + 1} of {BIRTHDAY_BLESSINGS.length}
                </p>
                <p className="font-display text-lg sm:text-xl text-white leading-relaxed headline-balance">
                  “{BIRTHDAY_BLESSINGS[blessingIndex]}”
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleNextBlessing}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold bg-[#F5C451] text-[#060911] rounded-lg hover:bg-[#F7D06B] transition-colors whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                  Next Blessing
                </button>

                <button
                  type="button"
                  onClick={handleSendCheer}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium text-white bg-white/5 border border-white/15 rounded-lg hover:border-[#F5C451] transition-colors whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C451]"
                >
                  <Heart className="w-3.5 h-3.5 text-[#F5C451]" aria-hidden="true" />
                  Cheer ({cheersCount})
                </button>

                <button
                  type="button"
                  onClick={launchFireworks}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C451] ${
                    fireworksSecondsLeft > 0
                      ? 'text-[#060911] bg-[#F5C451] border-[#F5C451]'
                      : 'text-white bg-white/5 border-white/15 hover:border-[#F5C451]'
                  }`}
                >
                  <Sparkles
                    className={`w-3.5 h-3.5 ${
                      fireworksSecondsLeft > 0 ? 'text-[#060911]' : 'text-[#F5C451]'
                    }`}
                    aria-hidden="true"
                  />
                  <span className="tabular-nums">
                    {fireworksSecondsLeft > 0
                      ? `Fireworks · ${fireworksSecondsLeft}s`
                      : 'Fireworks (10s)'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setUnwrapped(false)}
                  aria-label="Wrap surprise box again"
                  className="p-2.5 text-white/60 hover:text-white rounded-lg hover:bg-white/5 transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
};
