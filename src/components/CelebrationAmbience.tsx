import React, { useEffect, useRef } from 'react';

export const CelebrationAmbience: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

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

    const sparks = Array.from({ length: 58 }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: i % 5 === 0 ? Math.random() * 2.4 + 1.4 : Math.random() * 1.4 + 0.5,
      vx: (Math.random() - 0.5) * 0.22,
      vy: -Math.random() * 0.32 - 0.08,
      baseAlpha: i % 5 === 0 ? 0.45 : 0.28,
      phase: Math.random() * Math.PI * 2,
      tint: i % 6 === 0 ? '253, 230, 138' : i % 9 === 0 ? '251, 146, 60' : '245, 196, 81',
    }));

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    let rafId = 0;
    let tick = 0;
    const draw = () => {
      tick += 0.02;
      ctx.clearRect(0, 0, width, height);

      for (const s of sparks) {
        if (!prefersReducedMotion) {
          s.x += s.vx;
          s.y += s.vy;
          if (s.y < -12) s.y = height + 12;
          if (s.x < -12) s.x = width + 12;
          if (s.x > width + 12) s.x = -12;
        }
        const twinkle = prefersReducedMotion
          ? s.baseAlpha
          : s.baseAlpha * (0.65 + 0.35 * Math.sin(tick + s.phase));

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${s.tint}, ${twinkle})`;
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

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-75"
    />
  );
};
