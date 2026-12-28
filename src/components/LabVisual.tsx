import React from 'react'
import type { LabExperiment } from '../data/lab'

export const LabVisual: React.FC<{ kind: LabExperiment['visualKind'] }> = ({ kind }) => {
  if (kind === 'nightsight') {
    return (
      <svg viewBox="0 0 380 160" className="h-full w-full" role="img" aria-label="NightSight optical enhancement schematic">
        <rect width="380" height="160" fill="#0B0F16" />
        {/* Optical Visor Arc */}
        <path d="M56 88 C100 42, 280 42, 324 88 C280 118, 100 118, 56 88 Z" fill="#101722" stroke="#387BFF" strokeWidth="1.4" />
        <path d="M84 86 C125 56, 255 56, 296 86" fill="none" stroke="#56A5FF" strokeOpacity="0.45" strokeDasharray="4 4" />
        {/* Sensor target reticle */}
        <circle cx="190" cy="84" r="22" fill="none" stroke="#56A5FF" strokeWidth="1.2" />
        <line x1="160" y1="84" x2="220" y2="84" stroke="#387BFF" strokeOpacity="0.6" strokeWidth="1" />
        <line x1="190" y1="54" x2="190" y2="114" stroke="#387BFF" strokeOpacity="0.6" strokeWidth="1" />
        <text x="190" y="142" textAnchor="middle" fill="#8D9BAE" fontFamily="JetBrains Mono, monospace" fontSize="9.5">
          LOW-LIGHT SENSOR · EDGE CONTRAST · VISOR OPTICS
        </text>
      </svg>
    )
  }

  if (kind === 'robotics') {
    return (
      <svg viewBox="0 0 380 160" className="h-full w-full" role="img" aria-label="Mobile-controlled robotics chassis schematic">
        <rect width="380" height="160" fill="#0B0F16" />
        {/* Chassis Outline */}
        <rect x="130" y="42" width="120" height="72" rx="8" fill="#101722" stroke="#387BFF" strokeWidth="1.4" />
        {/* Wheels */}
        <rect x="112" y="50" width="14" height="22" rx="3" fill="#202B3A" stroke="#56A5FF" />
        <rect x="112" y="88" width="14" height="22" rx="3" fill="#202B3A" stroke="#56A5FF" />
        <rect x="254" y="50" width="14" height="22" rx="3" fill="#202B3A" stroke="#56A5FF" />
        <rect x="254" y="88" width="14" height="22" rx="3" fill="#202B3A" stroke="#56A5FF" />
        {/* Sensor waves */}
        <path d="M168 30 Q190 18 212 30" fill="none" stroke="#56A5FF" strokeOpacity="0.7" strokeWidth="1.3" />
        <path d="M158 22 Q190 6 222 22" fill="none" stroke="#387BFF" strokeOpacity="0.45" strokeWidth="1.2" />
        <text x="190" y="76" textAnchor="middle" fill="#F1F3F6" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="700">MCU + DRIVER</text>
        <text x="190" y="94" textAnchor="middle" fill="#56A5FF" fontFamily="JetBrains Mono, monospace" fontSize="8.5">TELEMETRY LOOP</text>
        <text x="190" y="142" textAnchor="middle" fill="#8D9BAE" fontFamily="JetBrains Mono, monospace" fontSize="9.5">
          MOBILE COMMAND LINK · ACTUATION · PROXIMITY
        </text>
      </svg>
    )
  }

  if (kind === 'vision') {
    return (
      <svg viewBox="0 0 380 160" className="h-full w-full" role="img" aria-label="Smart object detection bounding-box schematic">
        <rect width="380" height="160" fill="#0B0F16" />
        <rect x="64" y="28" width="96" height="86" fill="none" stroke="#387BFF" strokeWidth="1.5" strokeDasharray="6 3" />
        <rect x="64" y="14" width="66" height="14" fill="#387BFF" />
        <text x="97" y="24" textAnchor="middle" fill="#FFFFFF" fontFamily="JetBrains Mono, monospace" fontSize="8" fontWeight="700">PERSON 0.91</text>

        <rect x="208" y="46" width="104" height="68" fill="none" stroke="#56A5FF" strokeWidth="1.3" strokeDasharray="5 3" />
        <rect x="208" y="32" width="76" height="14" fill="#202B3A" stroke="#56A5FF" strokeWidth="0.8" />
        <text x="246" y="42" textAnchor="middle" fill="#F1F3F6" fontFamily="JetBrains Mono, monospace" fontSize="8">TRIGGER ZONE</text>

        <text x="190" y="142" textAnchor="middle" fill="#8D9BAE" fontFamily="JetBrains Mono, monospace" fontSize="9.5">
          LIVE FRAME STREAM · HYSTERESIS · EVENT TRIGGER
        </text>
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 380 160" className="h-full w-full" role="img" aria-label="Physical AI simulation and control loop schematic">
      <rect width="380" height="160" fill="#0B0F16" />
      <rect x="34" y="48" width="92" height="54" rx="4" fill="#101722" stroke="#2D3A4E" />
      <text x="80" y="79" textAnchor="middle" fill="#AAB5C4" fontFamily="JetBrains Mono, monospace" fontSize="9">SIM WORLD</text>
      <path d="M126 75H148" stroke="#387BFF" strokeWidth="1.5" />
      <rect x="148" y="48" width="84" height="54" rx="4" fill="#171E29" stroke="#387BFF" />
      <text x="190" y="79" textAnchor="middle" fill="#F1F3F6" fontFamily="JetBrains Mono, monospace" fontSize="9" fontWeight="700">POLICY</text>
      <path d="M232 75H254" stroke="#387BFF" strokeWidth="1.5" />
      <rect x="254" y="48" width="92" height="54" rx="4" fill="#101722" stroke="#2D3A4E" />
      <text x="300" y="79" textAnchor="middle" fill="#56A5FF" fontFamily="JetBrains Mono, monospace" fontSize="9">SAFETY GATE</text>
      <text x="190" y="142" textAnchor="middle" fill="#8D9BAE" fontFamily="JetBrains Mono, monospace" fontSize="9.5">
        OBSERVATION · BOUNDED ACTION · SIM-TO-REAL
      </text>
    </svg>
  )
}
