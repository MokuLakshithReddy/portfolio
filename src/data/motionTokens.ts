/**
 * Centralized motion & choreography tokens for "The Mind of a Builder".
 * Matches Part 13 (Motion Design System) timing budgets while ensuring
 * reduced-motion users receive immediate, comfortable state feedback.
 */
export const MOTION_TIMING = {
  microFeedbackMs: 140,
  hoverResponseMs: 220,
  panelTransitionMs: 320,
  majorEntranceMs: 550,
  cameraFocusMs: 850,
  ambientDriftSpeed: 0.08,
} as const

export const MOTION_EASING = {
  entrance: [0.22, 1, 0.36, 1] as const,
  exit: [0.4, 0, 1, 1] as const,
  springSnappy: { type: 'spring' as const, stiffness: 420, damping: 32 },
  gsapEntrance: 'power3.out',
  gsapCamera: 'power2.out',
} as const
