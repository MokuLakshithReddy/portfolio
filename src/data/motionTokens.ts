/**
 * Centralized motion & choreography system for "The Mind of a Builder".
 *
 * Calibrated strictly to Section 4 & Section 13 budgets:
 * - Micro interaction:   100–160ms
 * - Hover transition:    180–280ms
 * - Panel transition:    250–400ms
 * - Section reveal:      450–700ms
 * - Camera transition:   700–1100ms
 * - Major scene reveal:  900–1400ms
 */

export const MOTION_TIMING = {
  microFeedbackMs: 140,
  hoverResponseMs: 220,
  panelTransitionMs: 320,
  sectionRevealMs: 560,
  cameraFocusMs: 850,
  majorSceneMs: 1100,
  ambientDriftSpeed: 0.08,
} as const

export const MOTION_EASING = {
  entrance: [0.22, 1, 0.36, 1] as const,
  exit: [0.4, 0, 1, 1] as const,
  smooth: [0.25, 0.1, 0.25, 1] as const,
  springSnappy: { type: 'spring' as const, stiffness: 420, damping: 32 },
  springSoft: { type: 'spring' as const, stiffness: 260, damping: 28 },
  gsapEntrance: 'power3.out',
  gsapCamera: 'power2.out',
  gsapDraw: 'power2.inOut',
} as const

export const MOTION_SYSTEM = {
  micro: {
    duration: 0.14,
    ease: MOTION_EASING.entrance,
  },
  hover: {
    duration: 0.22,
    ease: MOTION_EASING.entrance,
  },
  focus: {
    duration: 0.18,
    ease: MOTION_EASING.entrance,
  },
  panel: {
    duration: 0.32,
    ease: MOTION_EASING.entrance,
  },
  pageTransition: {
    duration: 0.24,
    ease: MOTION_EASING.entrance,
  },
  sectionReveal: {
    duration: 0.56,
    distance: 18,
    stagger: 0.07,
    ease: MOTION_EASING.entrance,
  },
  heroEntrance: {
    sceneFadeSec: 0.45,
    brainRevealSec: 1.05,
    connectorDrawSec: 0.65,
    staggerSec: 0.065,
  },
  camera: {
    dampingLambda: 4.4,
    focusDurationMs: 850,
    parallaxStrength: 0.15,
    dragMaxYaw: 0.65,
    dragMaxPitch: 0.36,
    dragReturnLambda: 2.8,
  },
  neural: {
    idleSignalBoost: 1.0,
    hoverSignalBoost: 1.38,
    regionFocusSignalBoost: 1.65,
    flashDecayLambda: 4.5,
  },
  scrollChoreography: {
    scrubSmoothing: 0.6,
  },
  cardTilt: {
    maxRotateDeg: 4.5,
    spotlightRadiusPx: 260,
  },
} as const
