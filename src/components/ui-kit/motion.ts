'use sync external store';
import type { Transition } from 'motion/react';

export const spring = {
  fast: { type: 'spring', duration: 0.08, bounce: 0 },
  moderate: { type: 'spring', duration: 0.16, bounce: 0 },
  slow: { type: 'spring', duration: 0.24, bounce: 0.12 },
  bouncy: { type: 'spring', duration: 0.55, bounce: 0.38 },
  bouncyOpen: { type: 'spring', duration: 0.58, bounce: 0.32 },
  bouncyIcon: { type: 'spring', duration: 0.42, bounce: 0.28 },
} satisfies Record<string, Transition>;

export const exit = {
  fast: { duration: 0.06, ease: 'easeIn' },
  moderate: { duration: 0.12, ease: 'easeIn' },
  slow: { duration: 0.16, ease: 'easeIn' },
} satisfies Record<string, Transition>;

export const draw = {
  in: { duration: 0.08, ease: 'easeOut' },
  out: { duration: 0.04, ease: 'easeIn' },
} satisfies Record<string, Transition>;

export const fade = {
  in: { duration: 0.06, ease: 'easeOut' },
  out: { duration: 0.04, ease: 'easeIn' },
  bouncyText: { duration: 0.18, ease: 'easeOut' },
} satisfies Record<string, Transition>;

export const instant: Transition = { duration: 0 };

export function useReducedMotion(): boolean {
  return useSyncExternalStore(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    () => false
  );
}
