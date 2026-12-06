import React, { useEffect, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { Crown, DoorOpen, Sparkles } from 'lucide-react';

interface DoorwayEntranceProps {
  brotherName: string;
  turningAge: number;
  onOpenDoorStart?: () => void;
  onEnterCelebration: () => void;
}

interface PehredaarProps {
  side: 'left' | 'right';
  isOpening: boolean;
}

const RoyalFanoosLantern: React.FC<{ delayClass?: string }> = ({ delayClass = '' }) => (
  <div className={`animate-lantern-sway flex flex-col items-center ${delayClass}`}>
    <div className="w-px h-6 sm:h-9 bg-gradient-to-b from-[#F5C451] to-[#B87E14]" />
    <svg viewBox="0 0 44 68" className="w-7 sm:w-9 h-auto drop-shadow-[0_0_16px_rgba(245,196,81,0.65)]" fill="none">
      <circle cx="22" cy="5" r="3.5" stroke="#F5C451" strokeWidth="1.5" />
      <path d="M12 18 C14 11 30 11 32 18 L36 22 L8 22 Z" fill="#B87E14" stroke="#FCE38A" strokeWidth="1.2" />
      <path d="M10 22 L34 22 L30 46 L14 46 Z" fill="rgba(245,196,81,0.22)" stroke="#F5C451" strokeWidth="1.5" />
      <ellipse cx="22" cy="34" rx="5" ry="7" fill="#FDE68A" />
      <ellipse cx="22" cy="35" rx="2.5" ry="4" fill="#FFFBEB" />
      <path d="M14 46 L30 46 L25 54 L19 54 Z" fill="#92400E" stroke="#F5C451" strokeWidth="1.2" />
      <line x1="22" y1="54" x2="22" y2="65" stroke="#F5C451" strokeWidth="1.5" />
      <circle cx="22" cy="65" r="2.2" fill="#F5C451" />
    </svg>
  </div>
);

const RoyalMashalPillar: React.FC<{ side: 'left' | 'right'; isOpening: boolean }> = ({
  side,
  isOpening,
}) => {
  const isRight = side === 'right';
  return (
    <div
      aria-hidden="true"
      className={`hidden md:flex flex-col items-center justify-end h-[88vh] max-h-[680px] shrink-0 transition-all duration-700 ${
        isOpening
          ? isRight
            ? 'translate-x-8 opacity-0'
            : '-translate-x-8 opacity-0'
          : 'translate-x-0 opacity-100'
      }`}
    >
      {/* Glowing Mashal Torch Flame */}
      <div className="relative flex flex-col items-center mb-1">
        <div className="animate-mashal-glow absolute -top-6 w-20 h-20 rounded-full bg-[#F59E0B]/30 blur-xl" />
        <svg viewBox="0 0 48 64" className="relative w-10 h-14" fill="none">
          <path
            d="M24 4 C31 15 36 24 31 35 C29 39 26 41 24 41 C22 41 19 39 17 35 C12 24 17 15 24 4 Z"
            fill="#F59E0B"
          />
          <path
            d="M24 14 C28 21 30 28 27 35 C26 38 25 39 24 39 C23 39 22 38 21 35 C18 28 20 21 24 14 Z"
            fill="#FEF08A"
          />
          <path d="M13 39 L35 39 L30 50 L18 50 Z" fill="#B87E14" stroke="#FCE38A" strokeWidth="1.3" />
          <rect x="21" y="50" width="6" height="12" fill="#78350F" stroke="#F5C451" strokeWidth="1" />
        </svg>
      </div>

      {/* Fluted Palace Sandstone & Gold Pillar */}
      <div className="w-10 lg:w-12 flex-1 rounded-t-lg border-x-2 border-t-2 border-[#F5C451]/45 bg-gradient-to-b from-[#2A1510] via-[#160D0D] to-[#0A080C] flex flex-col justify-between p-1.5 shadow-[0_0_30px_rgba(245,196,81,0.12)]">
        <div className="h-5 border-b border-[#F5C451]/45 bg-[#F5C451]/15 rounded-t-sm" />
        <div className="flex-1 mx-1 my-2 flex justify-between opacity-45">
          <div className="w-px h-full bg-[#F5C451]" />
          <div className="w-px h-full bg-[#F5C451]" />
          <div className="w-px h-full bg-[#F5C451]" />
        </div>
        <div className="h-7 border-t-2 border-[#F5C451]/55 bg-gradient-to-b from-[#F5C451]/25 to-[#78350F]/40" />
      </div>
    </div>
  );
};

const PehredaarFigure: React.FC<PehredaarProps> = ({ side, isOpening }) => {
  const isRight = side === 'right';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none flex flex-col items-center transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        isOpening
          ? isRight
            ? 'translate-x-12 rotate-2 opacity-30'
            : '-translate-x-12 -rotate-2 opacity-30'
          : 'translate-x-0 rotate-0 opacity-100'
      }`}
    >
      <svg
        viewBox="0 0 190 390"
        className={`w-20 sm:w-32 md:w-36 lg:w-44 h-auto drop-shadow-[0_18px_36px_rgba(0,0,0,0.9)] ${
          isRight ? '-scale-x-100' : ''
        }`}
        fill="none"
      >
        <defs>
          <linearGradient id={`goldGrad-${side}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFF0B3" />
            <stop offset="45%" stopColor="#F5C451" />
            <stop offset="100%" stopColor="#A16207" />
          </linearGradient>
          <linearGradient id={`robeGrad-${side}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#581C1C" />
            <stop offset="55%" stopColor="#2A0E12" />
            <stop offset="100%" stopColor="#110709" />
          </linearGradient>
          <linearGradient id={`sashGrad-${side}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#DC2626" />
            <stop offset="100%" stopColor="#7F1D1D" />
          </linearGradient>
        </defs>

        {/* Ceremonial Royal Bhala Spear */}
        <line
          x1="152"
          y1="26"
          x2="152"
          y2="360"
          stroke={`url(#goldGrad-${side})`}
          strokeWidth="4.8"
          strokeLinecap="round"
        />
        <path
          d="M152 2 L162 32 L152 25 L142 32 Z"
          fill={`url(#goldGrad-${side})`}
        />
        <circle cx="152" cy="36" r="5.5" fill="#FCE38A" />
        {/* Swallowtail Royal Pennant */}
        <path
          d="M150 40 L118 48 L128 56 L118 64 L150 56 Z"
          fill="#B91C1C"
          stroke="#F5C451"
          strokeWidth="1.2"
        />

        {/* Emerald Jewel & Gold Kalgi Plume */}
        <path
          d="M88 34 C81 15 93 4 102 12 C98 20 96 28 94 37 Z"
          fill={`url(#goldGrad-${side})`}
        />
        <circle cx="91" cy="38" r="4.5" fill="#10B981" stroke="#FCE38A" strokeWidth="1.5" />

        {/* Royal Rajasthani Safa / Turban */}
        <path
          d="M64 66 C62 42 79 32 97 34 C115 35 128 47 125 66 C115 61 75 61 64 66 Z"
          fill={`url(#sashGrad-${side})`}
          stroke={`url(#goldGrad-${side})`}
          strokeWidth="2.2"
        />
        <path d="M66 55 Q95 43 123 55" stroke="#F5C451" strokeWidth="2.2" fill="none" />
        <path d="M64 61 Q95 51 125 61" stroke="#FEF08A" strokeWidth="1.5" fill="none" />

        {/* Face & Royal Mustache */}
        <path
          d="M76 65 L76 86 C76 98 85 105 95 105 C105 105 114 98 114 86 L114 65 Z"
          fill="#D49B72"
        />
        <circle cx="87" cy="79" r="2" fill="#1E1B18" />
        <circle cx="103" cy="79" r="2" fill="#1E1B18" />
        <path
          d="M95 90 C88 87 81 92 77 88 C81 95 89 94 95 92 C101 94 109 95 113 88 C109 92 102 87 95 90 Z"
          fill="#1A1614"
        />

        {/* Jewel Collar & Royal Necklace (Kanthi) */}
        <rect x="86" y="102" width="18" height="14" fill="#C2875E" />
        <path d="M77 113 L113 113 L107 128 L83 128 Z" fill={`url(#goldGrad-${side})`} />
        <circle cx="95" cy="122" r="3" fill="#B91C1C" stroke="#FFF0B3" strokeWidth="1" />

        {/* Imperial Maroon & Gold Brocade Angarkha */}
        <path
          d="M54 126 C58 116 74 112 95 112 C116 112 132 116 136 126 L145 232 L136 300 L54 300 L45 232 Z"
          fill={`url(#robeGrad-${side})`}
          stroke={`url(#goldGrad-${side})`}
          strokeWidth="2.2"
        />

        {/* Gold Shoulder Epaulets */}
        <path d="M52 124 Q64 113 78 118 L72 130 L50 130 Z" fill={`url(#goldGrad-${side})`} />
        <path d="M138 124 Q126 113 112 118 L118 130 L140 130 Z" fill={`url(#goldGrad-${side})`} />

        {/* Brocade Center Placket & Ruby Stud Buttons */}
        <line x1="95" y1="128" x2="95" y2="298" stroke={`url(#goldGrad-${side})`} strokeWidth="2.8" />
        <circle cx="95" cy="145" r="2.6" fill="#FCE38A" />
        <circle cx="95" cy="162" r="2.6" fill="#FCE38A" />
        <circle cx="95" cy="179" r="2.6" fill="#FCE38A" />
        <circle cx="95" cy="196" r="2.6" fill="#FCE38A" />

        {/* Gold-Bordered Royal Sash */}
        <path
          d="M68 118 L134 202 L127 216 L60 127 Z"
          fill={`url(#sashGrad-${side})`}
          stroke="#F5C451"
          strokeWidth="1.4"
        />

        {/* Jeweled Kamarbandh Waistband */}
        <rect
          x="53"
          y="206"
          width="84"
          height="17"
          rx="2"
          fill={`url(#sashGrad-${side})`}
          stroke={`url(#goldGrad-${side})`}
          strokeWidth="2"
        />
        <rect x="87" y="203" width="16" height="23" rx="2" fill={`url(#goldGrad-${side})`} />

        {/* Right Arm Holding Spear */}
        <path
          d="M129 125 L153 175 L140 184 L120 146 Z"
          fill="#3E1114"
          stroke="#F5C451"
          strokeWidth="1.6"
        />
        <circle cx="149" cy="180" r="7" fill="#D49B72" />

        {/* Left Arm & Sunburst Brass-Studded Royal Dhal Shield */}
        <path
          d="M61 125 L38 188 L50 194 L69 146 Z"
          fill="#3E1114"
          stroke="#F5C451"
          strokeWidth="1.6"
        />
        <circle
          cx="48"
          cy="200"
          r="30"
          fill="#1B0A0C"
          stroke={`url(#goldGrad-${side})`}
          strokeWidth="3.8"
        />
        <circle
          cx="48"
          cy="200"
          r="21"
          stroke="#F5C451"
          strokeOpacity="0.55"
          strokeWidth="1.3"
          strokeDasharray="3 3"
        />
        <circle cx="48" cy="200" r="7" fill={`url(#goldGrad-${side})`} />
        <circle cx="48" cy="184" r="2.4" fill="#FCE38A" />
        <circle cx="48" cy="216" r="2.4" fill="#FCE38A" />
        <circle cx="32" cy="200" r="2.4" fill="#FCE38A" />
        <circle cx="64" cy="200" r="2.4" fill="#FCE38A" />

        {/* Churidar & Gold Mojari Footwear */}
        <rect x="68" y="300" width="20" height="46" fill="#1E1B24" stroke="#F5C451" strokeOpacity="0.35" />
        <rect x="102" y="300" width="20" height="46" fill="#1E1B24" stroke="#F5C451" strokeOpacity="0.35" />
        <path d="M62 346 L90 346 L90 358 L57 358 C55 352 57 348 62 346 Z" fill={`url(#goldGrad-${side})`} />
        <path d="M100 346 L128 346 C133 348 135 352 133 358 L100 358 Z" fill={`url(#goldGrad-${side})`} />

        {/* Carved Marble & Gold Pedestal */}
        <rect
          x="38"
          y="358"
          width="114"
          height="12"
          rx="2"
          fill="#271418"
          stroke={`url(#goldGrad-${side})`}
          strokeWidth="1.6"
        />
        <rect
          x="28"
          y="370"
          width="134"
          height="15"
          rx="3"
          fill="#140A0D"
          stroke={`url(#goldGrad-${side})`}
          strokeWidth="1.6"
        />
      </svg>
    </div>
  );
};

export const DoorwayEntrance: React.FC<DoorwayEntranceProps> = ({
  brotherName,
  turningAge,
  onOpenDoorStart,
  onEnterCelebration,
}) => {
  const [displayAge, setDisplayAge] = useState(0);
  const [isOpening, setIsOpening] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const start = performance.now();
    const duration = 1200;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      setDisplayAge(Math.round(eased * turningAge));
      if (elapsed < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [turningAge]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particles = Array.from({ length: 85 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 2 + 0.6,
      vx: (Math.random() - 0.5) * 0.28,
      vy: -Math.random() * 0.4 - 0.12,
      alpha: Math.random() * 0.7 + 0.25,
    }));

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    let rafId = 0;
    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.y < -10) p.y = height + 10;
          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(250, 204, 21, ${p.alpha})`;
        ctx.fill();
      }
      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(draw);
      }
    };

    draw();
    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(rafId);
    };
  }, []);

  const handleOpenDoorway = () => {
    if (isOpening) return;
    setIsOpening(true);
    onOpenDoorStart?.();

    const colors = ['#F5C451', '#FEF08A', '#DC2626', '#10B981', '#FFF8E7'];
    confetti({
      particleCount: 95,
      angle: 58,
      spread: 74,
      origin: { x: 0.12, y: 0.65 },
      colors,
    });
    confetti({
      particleCount: 95,
      angle: 122,
      spread: 74,
      origin: { x: 0.88, y: 0.65 },
      colors,
    });
    confetti({
      particleCount: 65,
      spread: 110,
      origin: { x: 0.5, y: 0.35 },
      colors,
    });

    window.setTimeout(() => {
      onEnterCelebration();
    }, 950);
  };

  return (
    <div
      role="region"
      aria-label="Royal palace doorway entrance"
      className="fixed inset-0 z-50 overflow-hidden bg-[#06040A] text-[#F4F1EA] flex items-center justify-center"
    >
      {/* Golden Radiance Revealed Behind Parting Palace Doors */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-0 transition-opacity duration-700 ${
          isOpening ? 'opacity-100' : 'opacity-20'
        }`}
        style={{
          background:
            'radial-gradient(circle at center, rgba(245,196,81,0.52) 0%, rgba(180,83,9,0.25) 38%, rgba(6,9,17,0.95) 75%)',
        }}
      />

      {/* Ambient Golden Dust Particle Starfield */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-30"
      />

      {/* Imperial Red & Gold Carpet Runner at Threshold */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-56 sm:w-80 h-20 sm:h-28 z-15 bg-gradient-to-t from-[#7F1D1D] via-[#991B1B]/90 to-transparent border-x-4 border-[#F5C451]/75 transition-opacity duration-700 ${
          isOpening ? 'opacity-0' : 'opacity-90'
        }`}
        style={{
          clipPath: 'polygon(14% 0%, 86% 0%, 100% 100%, 0% 100%)',
        }}
      />

      {/* Left Imperial Rosewood & Gold Palace Door */}
      <div
        aria-hidden="true"
        className={`absolute inset-y-0 left-0 w-1/2 bg-gradient-to-br from-[#2B0E12] via-[#17090C] to-[#0A0507] border-r-4 border-[#F5C451]/75 transition-transform duration-900 ease-[cubic-bezier(0.16,1,0.3,1)] z-10 ${
          isOpening ? '-translate-x-full' : 'translate-x-0'
        }`}
      >
        <div className="h-full w-full p-3 sm:p-7 md:p-10 flex flex-col justify-between">
          <div className="h-full w-full border-2 border-[#F5C451]/45 rounded-tl-[80px] sm:rounded-tl-[160px] p-3 sm:p-5 flex flex-col justify-between relative overflow-hidden bg-gradient-to-b from-[#F5C451]/[0.05] to-transparent">
            {/* Brass Stud Strip (Inner Seam) */}
            <div className="absolute top-8 bottom-8 right-2 sm:right-3 flex flex-col justify-between">
              {[0, 1, 2, 3, 4, 5].map((stud) => (
                <span
                  key={stud}
                  className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-gradient-to-br from-[#FFF0B3] to-[#B87E14] shadow-[0_0_8px_rgba(245,196,81,0.5)]"
                />
              ))}
            </div>

            {/* Top Cusped Jali Lattice Panel */}
            <div className="h-1/3 border border-[#F5C451]/30 rounded-tl-[60px] sm:rounded-tl-[125px] bg-[#F5C451]/[0.04] relative overflow-hidden">
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    'radial-gradient(circle, #F5C451 1.2px, transparent 1.2px)',
                  backgroundSize: '18px 18px',
                }}
              />
            </div>

            {/* Ornate Golden Lotus Door Knocker (Kunda) */}
            <div className="my-4 flex items-center justify-end pr-5 sm:pr-10">
              <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full border-2 border-[#F5C451] bg-[#14080A] flex items-center justify-center shadow-[0_0_26px_rgba(245,196,81,0.38)]">
                <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full border-2 border-[#FCE38A] bg-[#F5C451]/15" />
              </div>
            </div>

            {/* Bottom Carved Rosewood Panel */}
            <div className="h-1/3 border border-[#F5C451]/30 bg-[#F5C451]/[0.04] relative overflow-hidden">
              <div className="absolute inset-3 border border-[#F5C451]/20" />
            </div>
          </div>
        </div>
      </div>

      {/* Right Imperial Rosewood & Gold Palace Door */}
      <div
        aria-hidden="true"
        className={`absolute inset-y-0 right-0 w-1/2 bg-gradient-to-bl from-[#2B0E12] via-[#17090C] to-[#0A0507] border-l-4 border-[#F5C451]/75 transition-transform duration-900 ease-[cubic-bezier(0.16,1,0.3,1)] z-10 ${
          isOpening ? 'translate-x-full' : 'translate-x-0'
        }`}
      >
        <div className="h-full w-full p-3 sm:p-7 md:p-10 flex flex-col justify-between">
          <div className="h-full w-full border-2 border-[#F5C451]/45 rounded-tr-[80px] sm:rounded-tr-[160px] p-3 sm:p-5 flex flex-col justify-between relative overflow-hidden bg-gradient-to-b from-[#F5C451]/[0.05] to-transparent">
            {/* Brass Stud Strip (Inner Seam) */}
            <div className="absolute top-8 bottom-8 left-2 sm:left-3 flex flex-col justify-between">
              {[0, 1, 2, 3, 4, 5].map((stud) => (
                <span
                  key={stud}
                  className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-gradient-to-br from-[#FFF0B3] to-[#B87E14] shadow-[0_0_8px_rgba(245,196,81,0.5)]"
                />
              ))}
            </div>

            {/* Top Cusped Jali Lattice Panel */}
            <div className="h-1/3 border border-[#F5C451]/30 rounded-tr-[60px] sm:rounded-tr-[125px] bg-[#F5C451]/[0.04] relative overflow-hidden">
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    'radial-gradient(circle, #F5C451 1.2px, transparent 1.2px)',
                  backgroundSize: '18px 18px',
                }}
              />
            </div>

            {/* Ornate Golden Lotus Door Knocker (Kunda) */}
            <div className="my-4 flex items-center justify-start pl-5 sm:pl-10">
              <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full border-2 border-[#F5C451] bg-[#14080A] flex items-center justify-center shadow-[0_0_26px_rgba(245,196,81,0.38)]">
                <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full border-2 border-[#FCE38A] bg-[#F5C451]/15" />
              </div>
            </div>

            {/* Bottom Carved Rosewood Panel */}
            <div className="h-1/3 border border-[#F5C451]/30 bg-[#F5C451]/[0.04] relative overflow-hidden">
              <div className="absolute inset-3 border border-[#F5C451]/20" />
            </div>
          </div>
        </div>
      </div>

      {/* Ornate Cusped Palace Mehrab Arch, Marigold Toran & Hanging Lanterns */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute top-0 inset-x-0 z-20 flex flex-col items-center transition-all duration-500 ${
          isOpening ? 'opacity-0 -translate-y-4' : 'opacity-100 translate-y-0'
        }`}
      >
        <svg
          viewBox="0 0 1100 135"
          className="w-full max-w-6xl h-auto text-[#F5C451] drop-shadow-[0_6px_18px_rgba(0,0,0,0.75)]"
          fill="none"
        >
          {/* Outer Scalloped Mehrab Arch */}
          <path
            d="M20 128 C140 128 210 78 290 66 C360 55 420 38 490 28 C520 22 538 14 550 10 C562 14 580 22 610 28 C680 38 740 55 810 66 C890 78 960 128 1080 128"
            stroke="currentColor"
            strokeOpacity="0.85"
            strokeWidth="3"
          />
          <path
            d="M70 128 C175 128 240 88 320 76 C390 66 445 50 550 32 C655 50 710 66 780 76 C860 88 925 128 1030 128"
            stroke="#FCE38A"
            strokeOpacity="0.45"
            strokeWidth="1.5"
            strokeDasharray="6 6"
          />
          {/* Festive Marigold Garland Swags (Toran) */}
          <path
            d="M170 110 Q275 135 380 86 Q465 110 550 52 Q635 110 720 86 Q825 135 930 110"
            stroke="#F59E0B"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeDasharray="1 9"
          />
          {/* Top Triple Golden Kalash Finial */}
          <circle cx="550" cy="18" r="7" fill="#F5C451" />
          <path d="M550 0 L556 12 L544 12 Z" fill="#FFF0B3" />
          <circle cx="528" cy="24" r="4" fill="#F5C451" />
          <circle cx="572" cy="24" r="4" fill="#F5C451" />
        </svg>

        {/* Hanging Royal Fanoos Lanterns */}
        <div className="w-full max-w-4xl -mt-6 sm:-mt-10 px-12 sm:px-24 flex justify-between">
          <RoyalFanoosLantern />
          <RoyalFanoosLantern delayClass="[animation-delay:1.4s]" />
        </div>
      </div>

      {/* Main Palace Courtyard Stage: Pillars — Pehredaar — Royal Portal Card — Pehredaar — Pillars */}
      <div className="relative z-20 max-w-7xl w-full mx-auto px-2 sm:px-6 flex items-center justify-between gap-1.5 sm:gap-4 lg:gap-6">
        <RoyalMashalPillar side="left" isOpening={isOpening} />

        {/* Left Royal Pehredaar */}
        <div className="shrink-0 self-end pb-4 sm:pb-0">
          <PehredaarFigure side="left" isOpening={isOpening} />
        </div>

        {/* Central Imperial Proclamation Card */}
        <div
          className={`relative flex-1 max-w-lg mx-auto text-center px-4 py-6 sm:px-8 sm:py-9 rounded-2xl bg-gradient-to-b from-[#130B14]/92 via-[#090C18]/92 to-[#070912]/95 border-2 border-[#F5C451]/55 backdrop-blur-md shadow-[0_0_80px_rgba(0,0,0,0.9),0_0_35px_rgba(245,196,81,0.16)] transition-all duration-500 ${
            isOpening ? 'opacity-0 scale-105' : 'opacity-100 scale-100'
          }`}
        >
          {/* Royal Gold Corner Filigree Brackets */}
          <span aria-hidden="true" className="pointer-events-none absolute top-2.5 left-2.5 w-4 h-4 border-t-2 border-l-2 border-[#F5C451]" />
          <span aria-hidden="true" className="pointer-events-none absolute top-2.5 right-2.5 w-4 h-4 border-t-2 border-r-2 border-[#F5C451]" />
          <span aria-hidden="true" className="pointer-events-none absolute bottom-2.5 left-2.5 w-4 h-4 border-b-2 border-l-2 border-[#F5C451]" />
          <span aria-hidden="true" className="pointer-events-none absolute bottom-2.5 right-2.5 w-4 h-4 border-b-2 border-r-2 border-[#F5C451]" />

          <div className="space-y-4 sm:space-y-5">
            <div className="inline-flex items-center justify-center gap-2 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-[#F5C451]">
              <Crown className="w-3.5 h-3.5 text-[#F5C451]" aria-hidden="true" />
              <span>Shahi Darwaza · Royal Entrance</span>
            </div>

            {/* Crowned Double-Ring Golden Halo Medallion */}
            <div className="relative mx-auto w-28 h-28 sm:w-36 sm:h-36 flex items-center justify-center">
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-full border border-dashed border-[#F5C451]/70 animate-halo-slow"
              />
              <div
                aria-hidden="true"
                className="absolute inset-2.5 rounded-full border border-[#F5C451]/40 animate-halo-reverse"
              />
              <div className="relative w-22 h-22 sm:w-28 sm:h-28 rounded-full bg-gradient-to-b from-[#1E1019] to-[#0B0D18] border-2 border-[#F5C451] flex flex-col items-center justify-center shadow-[0_0_45px_rgba(245,196,81,0.3)]">
                <span className="font-display text-4xl sm:text-5xl font-bold text-[#F5C451] tabular-nums leading-none">
                  {displayAge}
                </span>
                <span className="mt-1 text-[10px] font-mono uppercase tracking-widest text-[#FCE38A]/85">
                  Royal Years
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <h1 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-white headline-balance">
                Happy 20th Birthday, {brotherName}
              </h1>
              <div className="flex items-center justify-center gap-2 text-xs sm:text-sm font-mono text-[#FCE38A]/85 tabular-nums">
                <span>7 December 2006</span>
                <span aria-hidden="true" className="text-[#F5C451]">—</span>
                <span>7 December 2026</span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-white/80 max-w-md mx-auto leading-relaxed">
              The royal Pehredaar stand guard by the glowing mashals and carved darwaza. Command the palace gates to part and step into a blessed 20th celebration.
            </p>

            <div className="pt-1">
              <button
                type="button"
                onClick={handleOpenDoorway}
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 text-xs sm:text-sm font-semibold bg-gradient-to-r from-[#F5C451] via-[#FDE68A] to-[#D99B26] text-[#140A05] rounded-xl border border-[#FFFBEB]/50 shadow-[0_0_40px_rgba(245,196,81,0.45)] hover:shadow-[0_0_60px_rgba(245,196,81,0.75)] hover:scale-[1.02] active:scale-[0.99] transition-all whitespace-nowrap shrink-0 min-h-[46px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#060911]"
              >
                <DoorOpen className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
                <span>Open the Royal Gates</span>
                <Sparkles className="w-4 h-4 transition-transform group-hover:rotate-12" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Right Royal Pehredaar */}
        <div className="shrink-0 self-end pb-4 sm:pb-0">
          <PehredaarFigure side="right" isOpening={isOpening} />
        </div>

        <RoyalMashalPillar side="right" isOpening={isOpening} />
      </div>
    </div>
  );
};
