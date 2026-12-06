import { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';

export const ROYAL_FIREWORKS_EVENT = 'royal-fireworks-start';

export interface FireworksEventDetail {
  durationMs: number;
}

const ROYAL_CONFETTI_COLORS = [
  '#F5C451',
  '#FEF08A',
  '#F59E0B',
  '#EF4444',
  '#10B981',
  '#60A5FA',
  '#FFF8E7',
];

export function triggerRoyalFireworks(durationMs = 10000): void {
  if (typeof window === 'undefined') return;

  window.dispatchEvent(
    new CustomEvent<FireworksEventDetail>(ROYAL_FIREWORKS_EVENT, {
      detail: { durationMs },
    })
  );

  // Instant celebratory dual-cannon confetti burst on trigger
  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;
  if (prefersReducedMotion) return;

  confetti({
    particleCount: 80,
    angle: 60,
    spread: 70,
    origin: { x: 0.1, y: 0.72 },
    colors: ROYAL_CONFETTI_COLORS,
  });
  confetti({
    particleCount: 80,
    angle: 120,
    spread: 70,
    origin: { x: 0.9, y: 0.72 },
    colors: ROYAL_CONFETTI_COLORS,
  });
}

export function useFireworksCountdown(): number {
  const [secondsLeft, setSecondsLeft] = useState(0);

  useEffect(() => {
    let endAt = 0;
    let intervalId: number | null = null;

    const updateRemaining = () => {
      const remainingMs = endAt - Date.now();
      if (remainingMs <= 0) {
        setSecondsLeft(0);
        if (intervalId !== null) {
          window.clearInterval(intervalId);
          intervalId = null;
        }
      } else {
        setSecondsLeft(Math.ceil(remainingMs / 1000));
      }
    };

    const handleStart = (event: Event) => {
      const custom = event as CustomEvent<FireworksEventDetail>;
      const duration = custom.detail?.durationMs ?? 10000;
      endAt = Date.now() + duration;
      updateRemaining();
      if (intervalId !== null) {
        window.clearInterval(intervalId);
      }
      intervalId = window.setInterval(updateRemaining, 250);
    };

    window.addEventListener(ROYAL_FIREWORKS_EVENT, handleStart);
    return () => {
      window.removeEventListener(ROYAL_FIREWORKS_EVENT, handleStart);
      if (intervalId !== null) {
        window.clearInterval(intervalId);
      }
    };
  }, []);

  return secondsLeft;
}
