import React, { useEffect, useRef, useState } from 'react';
import {
  FireworksEventDetail,
  ROYAL_FIREWORKS_EVENT,
} from '../lib/fireworksShow';

interface Rocket {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetY: number;
  color: string;
  secondaryColor: string;
  pattern: 'chrysanthemum' | 'willow' | 'double-ring';
  trail: Array<{ x: number; y: number }>;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  gravity: number;
  drag: number;
  size: number;
  color: string;
  twinkle: boolean;
  trail: Array<{ x: number; y: number }>;
}

const PALETTES: Array<[string, string]> = [
  ['#F5C451', '#FEF3C7'], // Imperial Gold & Champagne
  ['#FB7185', '#FDE047'], // Rose Crimson & Gold
  ['#34D399', '#A7F3D0'], // Royal Emerald & Mint
  ['#60A5FA', '#FDE68A'], // Sapphire & Gold
  ['#F59E0B', '#FFFFFF'], // Amber & Pearl
  ['#C084FC', '#FDE68A'], // Amethyst & Gold
];

export const RoyalFireworksOverlay: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [active, setActive] = useState(false);
  const stopSpawningAtRef = useRef(0);
  const spawnOpeningBlastRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const handleStart = (event: Event) => {
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;
      if (prefersReducedMotion) return;

      const custom = event as CustomEvent<FireworksEventDetail>;
      const durationMs = custom.detail?.durationMs ?? 10000;
      stopSpawningAtRef.current = Math.max(
        stopSpawningAtRef.current,
        performance.now() + durationMs
      );
      setActive(true);
      spawnOpeningBlastRef.current?.();
    };

    window.addEventListener(ROYAL_FIREWORKS_EVENT, handleStart);
    return () => {
      window.removeEventListener(ROYAL_FIREWORKS_EVENT, handleStart);
    };
  }, []);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const rockets: Rocket[] = [];
    const sparks: Spark[] = [];

    const spawnRocket = () => {
      const [color, secondaryColor] =
        PALETTES[Math.floor(Math.random() * PALETTES.length)];
      const patterns: Rocket['pattern'][] = [
        'chrysanthemum',
        'willow',
        'double-ring',
      ];
      const pattern = patterns[Math.floor(Math.random() * patterns.length)];

      const startX = width * (0.12 + Math.random() * 0.76);
      const targetY = height * (0.14 + Math.random() * 0.34);

      rockets.push({
        x: startX,
        y: height + 10,
        vx: (Math.random() - 0.5) * 2.2,
        vy: -(8.8 + Math.random() * 3.4),
        targetY,
        color,
        secondaryColor,
        pattern,
        trail: [],
      });
    };

    const detonateRocket = (r: Rocket) => {
      const baseCount = r.pattern === 'willow' ? 68 : 78;
      for (let i = 0; i < baseCount; i++) {
        const angle = (Math.PI * 2 * i) / baseCount + (Math.random() - 0.5) * 0.14;
        const speed =
          r.pattern === 'willow'
            ? 2.2 + Math.random() * 3.8
            : 2.8 + Math.random() * 4.8;
        sparks.push({
          x: r.x,
          y: r.y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: r.pattern === 'willow' ? 0.0085 + Math.random() * 0.006 : 0.013 + Math.random() * 0.008,
          gravity: r.pattern === 'willow' ? 0.075 : 0.055,
          drag: 0.965,
          size: r.pattern === 'willow' ? 2.4 : 2.1,
          color: i % 3 === 0 ? r.secondaryColor : r.color,
          twinkle: i % 4 === 0,
          trail: [],
        });
      }

      if (r.pattern === 'double-ring') {
        const innerCount = 34;
        for (let i = 0; i < innerCount; i++) {
          const angle = (Math.PI * 2 * i) / innerCount;
          const speed = 1.6 + Math.random() * 1.4;
          sparks.push({
            x: r.x,
            y: r.y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            alpha: 1,
            decay: 0.016,
            gravity: 0.04,
            drag: 0.96,
            size: 1.9,
            color: r.secondaryColor,
            twinkle: true,
            trail: [],
          });
        }
      }
    };

    // Instant grand opening blast + twin rising rockets
    const burstAt = (bx: number, by: number, paletteIdx: number) => {
      const [color, secondaryColor] = PALETTES[paletteIdx % PALETTES.length];
      detonateRocket({
        x: bx,
        y: by,
        vx: 0,
        vy: 0,
        targetY: by,
        color,
        secondaryColor,
        pattern: 'double-ring',
        trail: [],
      });
    };

    const fireOpeningSalvo = () => {
      burstAt(width * 0.5, height * 0.34, 0);
      burstAt(width * 0.28, height * 0.28, 1);
      burstAt(width * 0.72, height * 0.28, 3);
      spawnRocket();
      spawnRocket();
    };

    spawnOpeningBlastRef.current = fireOpeningSalvo;
    fireOpeningSalvo();
    let lastSpawn = performance.now();
    let rafId = 0;

    const frame = (now: number) => {
      // Clear cleanly with transparent fade so underlying page remains sharp
      ctx.clearRect(0, 0, width, height);

      const timeLeft = stopSpawningAtRef.current - now;
      if (timeLeft > 0) {
        // Grand finale acceleration during the final 2.5 seconds
        const interval = timeLeft < 2600 ? 190 : 320;
        if (now - lastSpawn >= interval) {
          spawnRocket();
          if (timeLeft < 2600 || Math.random() > 0.6) {
            spawnRocket();
          }
          lastSpawn = now;
        }
      }

      // Update & draw rising rockets
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > 9) r.trail.shift();

        r.x += r.vx;
        r.y += r.vy;
        r.vy += 0.085;

        // Draw rocket comet trail
        if (r.trail.length > 1) {
          ctx.beginPath();
          ctx.moveTo(r.trail[0].x, r.trail[0].y);
          for (let t = 1; t < r.trail.length; t++) {
            ctx.lineTo(r.trail[t].x, r.trail[t].y);
          }
          ctx.strokeStyle = r.secondaryColor;
          ctx.lineWidth = 2.4;
          ctx.globalAlpha = 0.85;
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(r.x, r.y, 3.2, 0, Math.PI * 2);
        ctx.fillStyle = '#FFFBEB';
        ctx.globalAlpha = 1;
        ctx.fill();

        if (r.y <= r.targetY || r.vy >= -0.8) {
          detonateRocket(r);
          rockets.splice(i, 1);
        }
      }

      // Update & draw exploding star sparks
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.trail.push({ x: s.x, y: s.y });
        if (s.trail.length > 6) s.trail.shift();

        s.vx *= s.drag;
        s.vy *= s.drag;
        s.vy += s.gravity;
        s.x += s.vx;
        s.y += s.vy;
        s.alpha -= s.decay;

        if (s.alpha <= 0.02) {
          sparks.splice(i, 1);
          continue;
        }

        const flicker = s.twinkle ? (Math.sin(now * 0.04 + i) > 0 ? 1 : 0.35) : 1;
        const renderAlpha = Math.max(0, Math.min(1, s.alpha * flicker));

        if (s.trail.length > 1) {
          ctx.beginPath();
          ctx.moveTo(s.trail[0].x, s.trail[0].y);
          for (let t = 1; t < s.trail.length; t++) {
            ctx.lineTo(s.trail[t].x, s.trail[t].y);
          }
          ctx.strokeStyle = s.color;
          ctx.lineWidth = s.size * 0.85;
          ctx.globalAlpha = renderAlpha * 0.62;
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fillStyle = s.color;
        ctx.globalAlpha = renderAlpha;
        ctx.fill();
      }

      ctx.globalAlpha = 1;

      if (timeLeft > 0 || rockets.length > 0 || sparks.length > 0) {
        rafId = requestAnimationFrame(frame);
      } else {
        setActive(false);
      }
    };

    rafId = requestAnimationFrame(frame);
    return () => {
      spawnOpeningBlastRef.current = null;
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(rafId);
    };
  }, [active]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50"
    />
  );
};
