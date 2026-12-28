import React from 'react'
import { useReducedMotion } from 'motion/react'
import type { LabExperiment } from '../data/lab'

export const LabVisual: React.FC<{ kind: LabExperiment['visualKind'] }> = ({ kind }) => {
  const prefersReduced = useReducedMotion()

  if (kind === 'nightsight') {
    return (
      <svg viewBox="0 0 380 160" className="h-full w-full" role="img" aria-label="NightSight optical enhancement schematic">
        <rect width="380" height="160" fill="#04070E" />
        {/* Optical Visor Arc */}
        <path d="M56 88 C100 42, 280 42, 324 88 C280 118, 100 118, 56 88 Z" fill="#080F1D" stroke="#387BFF" strokeWidth="1.4" />
        <path d="M84 86 C125 56, 255 56, 296 86" fill="none" stroke="#67C3FF" strokeOpacity="0.48" strokeDasharray="4 4" />
        {/* Sensor target reticle */}
        <circle cx="190" cy="84" r="22" fill="none" stroke="#67C3FF" strokeWidth="1.2" />
        {!prefersReduced && (
          <circle cx="190" cy="84" r="22" fill="none" stroke="#A8DBFF" strokeWidth="1" strokeOpacity="0.5">
            <animate attributeName="r" values="14;28;14" dur="3.4s" repeatCount="indefinite" />
            <animate attributeName="stroke-opacity" values="0.7;0.05;0.7" dur="3.4s" repeatCount="indefinite" />
          </circle>
        )}
        <line x1="160" y1="84" x2="220" y2="84" stroke="#387BFF" strokeOpacity="0.65" strokeWidth="1" />
        <line x1="190" y1="54" x2="190" y2="114" stroke="#387BFF" strokeOpacity="0.65" strokeWidth="1" />
        <text x="190" y="142" textAnchor="middle" fill="#8D9BAE" fontFamily="JetBrains Mono, monospace" fontSize="9.5">
          LOW-LIGHT SENSOR · EDGE CONTRAST · VISOR OPTICS
        </text>
      </svg>
    )
  }

  if (kind === 'robotics') {
    return (
      <svg viewBox="0 0 380 160" className="h-full w-full" role="img" aria-label="Mobile-controlled robotics chassis schematic">
        <rect width="380" height="160" fill="#04070E" />
        {/* Chassis Outline */}
        <rect x="130" y="42" width="120" height="72" rx="8" fill="#080F1D" stroke="#387BFF" strokeWidth="1.4" />
        {/* Wheels */}
        <rect x="112" y="50" width="14" height="22" rx="3" fill="#0F1B33" stroke="#67C3FF" />
        <rect x="112" y="88" width="14" height="22" rx="3" fill="#0F1B33" stroke="#67C3FF" />
        <rect x="254" y="50" width="14" height="22" rx="3" fill="#0F1B33" stroke="#67C3FF" />
        <rect x="254" y="88" width="14" height="22" rx="3" fill="#0F1B33" stroke="#67C3FF" />
        {/* Sensor waves */}
        <path d="M168 30 Q190 18 212 30" fill="none" stroke="#67C3FF" strokeOpacity="0.7" strokeWidth="1.3">
          {!prefersReduced && <animate attributeName="stroke-opacity" values="0.2;0.9;0.2" dur="2.2s" repeatCount="indefinite" />}
        </path>
        <path d="M158 22 Q190 6 222 22" fill="none" stroke="#387BFF" strokeOpacity="0.45" strokeWidth="1.2">
          {!prefersReduced && <animate attributeName="stroke-opacity" values="0.15;0.75;0.15" dur="2.2s" begin="0.4s" repeatCount="indefinite" />}
        </path>
        <text x="190" y="76" textAnchor="middle" fill="#F4F7FC" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="700">MCU + DRIVER</text>
        <text x="190" y="94" textAnchor="middle" fill="#67C3FF" fontFamily="JetBrains Mono, monospace" fontSize="8.5">TELEMETRY LOOP</text>
        <text x="190" y="142" textAnchor="middle" fill="#8D9BAE" fontFamily="JetBrains Mono, monospace" fontSize="9.5">
          MOBILE COMMAND LINK · ACTUATION · PROXIMITY
        </text>
      </svg>
    )
  }

  if (kind === 'vision') {
    return (
      <svg viewBox="0 0 380 160" className="h-full w-full" role="img" aria-label="Smart object detection bounding-box schematic">
        <rect width="380" height="160" fill="#04070E" />
        {!prefersReduced && (
          <line x1="56" y1="20" x2="324" y2="20" stroke="#67C3FF" strokeOpacity="0.22" strokeWidth="1">
            <animate attributeName="y1" values="20;118;20" dur="4.2s" repeatCount="indefinite" />
            <animate attributeName="y2" values="20;118;20" dur="4.2s" repeatCount="indefinite" />
          </line>
        )}
        <rect x="64" y="28" width="96" height="86" fill="none" stroke="#387BFF" strokeWidth="1.5" strokeDasharray="6 3" />
        <rect x="64" y="14" width="66" height="14" fill="#387BFF" />
        <text x="97" y="24" textAnchor="middle" fill="#FFFFFF" fontFamily="JetBrains Mono, monospace" fontSize="8" fontWeight="700">PERSON 0.91</text>

        <rect x="208" y="46" width="104" height="68" fill="none" stroke="#67C3FF" strokeWidth="1.3" strokeDasharray="5 3" />
        <rect x="208" y="32" width="76" height="14" fill="#101B30" stroke="#67C3FF" strokeWidth="0.8" />
        <text x="246" y="42" textAnchor="middle" fill="#F4F7FC" fontFamily="JetBrains Mono, monospace" fontSize="8">TRIGGER ZONE</text>

        <text x="190" y="142" textAnchor="middle" fill="#8D9BAE" fontFamily="JetBrains Mono, monospace" fontSize="9.5">
          LIVE FRAME STREAM · HYSTERESIS · EVENT TRIGGER
        </text>
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 380 160" className="h-full w-full" role="img" aria-label="Physical AI simulation and control loop schematic">
      <rect width="380" height="160" fill="#04070E" />
      <rect x="34" y="48" width="92" height="54" rx="4" fill="#080F1D" stroke="#2D3A4E" />
      <text x="80" y="79" textAnchor="middle" fill="#AAB5C4" fontFamily="JetBrains Mono, monospace" fontSize="9">SIM WORLD</text>
      <path d="M126 75H148" stroke="#387BFF" strokeWidth="1.5" />
      <rect x="148" y="48" width="84" height="54" rx="4" fill="#0D1628" stroke="#387BFF" />
      <text x="190" y="79" textAnchor="middle" fill="#F4F7FC" fontFamily="JetBrains Mono, monospace" fontSize="9" fontWeight="700">POLICY</text>
      <path d="M232 75H254" stroke="#387BFF" strokeWidth="1.5" />
      <rect x="254" y="48" width="92" height="54" rx="4" fill="#080F1D" stroke="#2D3A4E" />
      <text x="300" y="79" textAnchor="middle" fill="#67C3FF" fontFamily="JetBrains Mono, monospace" fontSize="9">SAFETY GATE</text>
      {!prefersReduced && (
        <circle r="2.2" fill="#A8DBFF">
          <animateMotion dur="2.6s" repeatCount="indefinite" path="M126 75 L254 75" />
        </circle>
      )}
      <text x="190" y="142" textAnchor="middle" fill="#8D9BAE" fontFamily="JetBrains Mono, monospace" fontSize="9.5">
        OBSERVATION · BOUNDED ACTION · SIM-TO-REAL
      </text>
    </svg>
  )
}
