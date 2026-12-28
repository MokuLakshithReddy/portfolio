import React from 'react'
import { useReducedMotion } from 'motion/react'

/**
 * Restrained ambient neural background layer for black surfaces.
 * Keeps contrast clean behind typography while adding subtle depth and occasional
 * peripheral filament impulses. Disabled smoothly under prefers-reduced-motion.
 */
export const AmbientNeuralField: React.FC = () => {
  const prefersReduced = useReducedMotion()

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden opacity-45"
    >
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
      >
        <defs>
          <radialGradient id="amb-glow-top" cx="72%" cy="18%" r="48%">
            <stop offset="0%" stopColor="#387BFF" stopOpacity="0.11" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="amb-glow-bot" cx="18%" cy="82%" r="42%">
            <stop offset="0%" stopColor="#8A5CFF" stopOpacity="0.07" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="1440" height="900" fill="url(#amb-glow-top)" />
        <rect width="1440" height="900" fill="url(#amb-glow-bot)" />

        {/* Peripheral low-contrast neural filaments — never obscuring center prose */}
        <g stroke="#387BFF" strokeOpacity="0.14" strokeWidth="1" fill="none">
          <path id="amb-path-1" d="M-40 160 C 120 120, 210 210, 340 155" />
          <path id="amb-path-2" d="M1140 80 C 1240 155, 1340 110, 1480 185" />
          <path id="amb-path-3" d="M-30 740 C 110 700, 185 785, 310 740" />
          <path id="amb-path-4" d="M1180 790 C 1290 735, 1370 810, 1490 760" />
        </g>

        <g fill="#67C3FF" fillOpacity="0.32">
          <circle cx="340" cy="155" r="2" />
          <circle cx="1140" cy="80" r="2" />
          <circle cx="310" cy="740" r="2" />
          <circle cx="1180" cy="790" r="2" />
        </g>

        {!prefersReduced && (
          <g fill="#A8DBFF" fillOpacity="0.55">
            <circle r="1.6">
              <animateMotion dur="7s" repeatCount="indefinite">
                <mpath href="#amb-path-1" />
              </animateMotion>
            </circle>
            <circle r="1.6">
              <animateMotion dur="8.5s" begin="2s" repeatCount="indefinite">
                <mpath href="#amb-path-2" />
              </animateMotion>
            </circle>
            <circle r="1.5">
              <animateMotion dur="9.2s" begin="1s" repeatCount="indefinite">
                <mpath href="#amb-path-3" />
              </animateMotion>
            </circle>
          </g>
        )}
      </svg>
    </div>
  )
}
