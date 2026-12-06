import React, { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import {
  BookOpen,
  Check,
  Copy,
  MailOpen,
  PencilLine,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { CelebrationData } from '../types/birthday';
import { triggerRoyalFireworks } from '../lib/fireworksShow';

interface DigitalCardProps {
  celebration: CelebrationData;
  onOpenCustomize: () => void;
}

export const DigitalCard: React.FC<DigitalCardProps> = ({
  celebration,
  onOpenCustomize,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [copiedWish, setCopiedWish] = useState(false);

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const handleOpenCard = () => {
    setIsOpen(true);
    triggerRoyalFireworks(5000);
    confetti({
      particleCount: 110,
      spread: 115,
      startVelocity: 46,
      origin: { x: 0.5, y: 0.58 },
      colors: ['#F5C451', '#FEF08A', '#EF4444', '#10B981', '#FFF8E7'],
    });
  };

  const handleCloseCard = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
    setIsOpen(false);
  };

  const handleCelebrateBurst = () => {
    confetti({
      particleCount: 75,
      spread: 75,
      origin: { y: 0.6 },
      colors: ['#F5C451', '#D99B26', '#10B981', '#FFF8E7'],
    });
  };

  const handleToggleListen = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return;
    }

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    window.speechSynthesis.cancel();
    const fullText = `${celebration.cardHeadline}. ${celebration.cardMessage} ${celebration.cardPostscript} With love, ${celebration.senderName}.`;
    const utterance = new SpeechSynthesisUtterance(fullText);
    utterance.rate = 0.96;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const handleCopyWish = async () => {
    const fullText = `${celebration.cardHeadline}\n\n${celebration.cardMessage}\n\n${celebration.cardPostscript}\n\nWith love, ${celebration.senderName}`;
    try {
      await navigator.clipboard.writeText(fullText);
      setCopiedWish(true);
      window.setTimeout(() => setCopiedWish(false), 2200);
    } catch {
      setCopiedWish(false);
    }
  };

  const paragraphs = celebration.cardMessage
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);

  const supportsSpeech =
    typeof window !== 'undefined' && 'speechSynthesis' in window;

  return (
    <section id="digital-card" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div className="space-y-2 max-w-2xl">
          <div className="flex items-center gap-2 text-xs text-[#F5C451]">
            <span>Personalized Digital Card</span>
            <span aria-hidden="true">·</span>
            <span>December 7, 2026</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white headline-balance">
            A Note Written for Your Twentieth
          </h2>
        </div>

        <button
          type="button"
          onClick={onOpenCustomize}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium text-white bg-white/5 border border-white/15 rounded-lg hover:border-[#F5C451] transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C451]"
        >
          <PencilLine className="w-4 h-4 text-[#F5C451]" aria-hidden="true" />
          Edit Card &amp; Link
        </button>
      </div>

      {!isOpen ? (
        <div className="relative bg-gradient-to-br from-[#1B1019] via-[#0C1324] to-[#080C17] border-2 border-[#F5C451]/45 rounded-2xl p-8 sm:p-14 lg:p-16 shadow-[0_0_70px_rgba(245,196,81,0.14)] overflow-hidden">
          {/* Corner Royal Gold Brackets */}
          <span aria-hidden="true" className="pointer-events-none absolute top-3.5 left-3.5 w-5 h-5 border-t-2 border-l-2 border-[#F5C451]/75" />
          <span aria-hidden="true" className="pointer-events-none absolute top-3.5 right-3.5 w-5 h-5 border-t-2 border-r-2 border-[#F5C451]/75" />
          <span aria-hidden="true" className="pointer-events-none absolute bottom-3.5 left-3.5 w-5 h-5 border-b-2 border-l-2 border-[#F5C451]/75" />
          <span aria-hidden="true" className="pointer-events-none absolute bottom-3.5 right-3.5 w-5 h-5 border-b-2 border-r-2 border-[#F5C451]/75" />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-[#F5C451]/10 blur-3xl"
          />

          <div className="relative max-w-2xl mx-auto text-center space-y-8">
            <div className="mx-auto w-26 h-26 rounded-full bg-gradient-to-b from-[#881337] to-[#4C0519] border-2 border-[#F5C451] flex items-center justify-center shadow-[0_0_40px_rgba(245,196,81,0.32)]">
              <svg
                viewBox="0 0 64 64"
                className="w-14 h-14 text-[#F5C451]"
                fill="none"
                aria-hidden="true"
              >
                <circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" />
                <circle cx="32" cy="32" r="22" stroke="currentColor" strokeWidth="1.25" />
                <text
                  x="32"
                  y="38"
                  textAnchor="middle"
                  fill="#FFF8E7"
                  fontSize="18"
                  fontFamily="Fraunces, Georgia, serif"
                  fontWeight="700"
                >
                  {celebration.turningAge}
                </text>
              </svg>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-center gap-2 text-xs font-medium text-[#FCE38A]/85">
                <span>To {celebration.brotherName}</span>
                <span aria-hidden="true" className="text-[#F5C451]">·</span>
                <span>From {celebration.senderName}</span>
              </div>
              <h3 className="font-display text-2xl sm:text-4xl font-semibold tracking-tight text-white headline-balance">
                Golden Seal Ready to Open
              </h3>
              <p className="text-sm sm:text-base text-white/80 max-w-lg mx-auto leading-relaxed">
                Unseal this 20th birthday letter filled with gratitude, proud memories, and prayers for your GATE journey.
              </p>
            </div>

            <div>
              <button
                type="button"
                onClick={handleOpenCard}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 text-sm font-semibold bg-gradient-to-r from-[#F5C451] via-[#FDE68A] to-[#D99B26] text-[#140A05] rounded-xl shadow-[0_0_35px_rgba(245,196,81,0.38)] hover:shadow-[0_0_50px_rgba(245,196,81,0.58)] hover:scale-[1.02] transition-all whitespace-nowrap shrink-0 min-h-[46px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <MailOpen className="w-4 h-4" aria-hidden="true" />
                Open Birthday Card
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-[#0C1324] border border-[#F5C451]/30 rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-[0_0_50px_rgba(245,196,81,0.08)]">
          {/* Left Leaf: Dedication & Milestones */}
          <div className="lg:col-span-5 bg-[#080D1A] p-8 sm:p-10 lg:p-12 border-b lg:border-b-0 lg:border-r border-white/10 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <div className="flex items-center justify-between text-xs text-white/65">
                <span>Edition {celebration.turningAge}</span>
                <span className="font-mono tabular-nums text-[#F5C451]">07 · 12 · 2026</span>
              </div>

              <div className="space-y-2">
                <p className="font-display text-6xl sm:text-7xl font-bold tracking-tight text-[#F5C451] tabular-nums">
                  {celebration.turningAge}
                </p>
                <p className="font-display text-xl font-medium text-white">
                  Years of {celebration.brotherName}
                </p>
              </div>

              <dl className="pt-4 border-t border-white/10 space-y-3 text-sm">
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-white/65">Born</dt>
                  <dd className="font-mono text-xs text-white tabular-nums">December 7, 2006</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-white/65">Milestone</dt>
                  <dd className="font-mono text-xs text-white tabular-nums">Turning {celebration.turningAge}</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-white/65">Curated by</dt>
                  <dd className="text-xs font-medium text-[#F5C451] truncate max-w-[180px]">
                    {celebration.senderName}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={handleCelebrateBurst}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-[#F5C451] text-[#060911] rounded-lg hover:bg-[#F7D06B] transition-colors whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                Pop Confetti
              </button>
              <button
                type="button"
                onClick={handleCloseCard}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white/80 bg-white/5 border border-white/15 rounded-lg hover:text-white transition-colors whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C451]"
              >
                <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                Close Cover
              </button>
            </div>
          </div>

          {/* Right Leaf: Personal Letter */}
          <div className="lg:col-span-7 p-8 sm:p-10 lg:p-12 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5C451] headline-balance">
                {celebration.cardHeadline}
              </h3>

              <div className="space-y-4 text-[15px] sm:text-base text-white/85 leading-relaxed max-w-[65ch]">
                {paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-white/10 space-y-5">
              <div className="space-y-2">
                {celebration.cardPostscript && (
                  <p className="text-sm text-[#F5C451]/90 italic">
                    {celebration.cardPostscript}
                  </p>
                )}
                <p className="font-display text-lg font-medium text-white">
                  With love, {celebration.senderName}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {supportsSpeech && (
                  <button
                    type="button"
                    onClick={handleToggleListen}
                    className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-white bg-white/5 border border-white/15 rounded-lg hover:border-[#F5C451] transition-colors whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C451]"
                  >
                    {isSpeaking ? (
                      <>
                        <VolumeX className="w-3.5 h-3.5 text-[#F5C451]" aria-hidden="true" />
                        Stop Reading
                      </>
                    ) : (
                      <>
                        <Volume2 className="w-3.5 h-3.5 text-[#F5C451]" aria-hidden="true" />
                        Listen to Letter
                      </>
                    )}
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleCopyWish}
                  className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-white bg-white/5 border border-white/15 rounded-lg hover:border-[#F5C451] transition-colors whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C451]"
                >
                  {copiedWish ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#34D399]" aria-hidden="true" />
                      Wish Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#F5C451]" aria-hidden="true" />
                      Copy Wish
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
