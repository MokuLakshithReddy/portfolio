import React from 'react'
import { useReducedMotion } from 'motion/react'
import type { ProjectCaseStudy } from '../data/projects'

export const ProjectVisual: React.FC<{ kind: ProjectCaseStudy['visualKind'] }> = ({ kind }) => {
  const prefersReduced = useReducedMotion()

  if (kind === 'scandium') {
    return (
      <svg viewBox="0 0 420 180" className="h-full w-full" role="img" aria-label="Scandium Assistant local-first desktop architecture diagram">
        <rect width="420" height="180" fill="#04070E" />
        <g opacity="0.2" stroke="#387BFF" strokeWidth="1">
          <path d="M0 45H420M0 90H420M0 135H420" />
          <path d="M70 0V180M140 0V180M210 0V180M280 0V180M350 0V180" />
        </g>

        {/* Left Inputs (Desktop Perception & Audio Layering) */}
        <rect x="20" y="24" width="104" height="32" rx="4" fill="#080F1D" stroke="#2D3A4E" />
        <text x="72" y="44" textAnchor="middle" fill="#AAB5C4" fontFamily="JetBrains Mono, monospace" fontSize="9.5">MIC + LOOPBACK</text>
        <rect x="20" y="74" width="104" height="32" rx="4" fill="#080F1D" stroke="#2D3A4E" />
        <text x="72" y="94" textAnchor="middle" fill="#AAB5C4" fontFamily="JetBrains Mono, monospace" fontSize="9.5">SCREEN (1920PX)</text>
        <rect x="20" y="124" width="104" height="32" rx="4" fill="#080F1D" stroke="#2D3A4E" />
        <text x="72" y="144" textAnchor="middle" fill="#AAB5C4" fontFamily="JetBrains Mono, monospace" fontSize="9.5">LOCAL TF-IDF RAG</text>

        {/* Connector lines */}
        <path d="M124 40H152V90M124 90H158M124 140H152V90" stroke="#387BFF" strokeOpacity="0.65" strokeWidth="1.5" fill="none" />
        <path d="M272 90H300" stroke="#67C3FF" strokeOpacity="0.8" strokeWidth="1.5" fill="none" />

        {!prefersReduced && (
          <g fill="#A8DBFF">
            <circle r="2.2">
              <animateMotion dur="2.3s" repeatCount="indefinite" path="M124 40 H152 V90 H158" />
            </circle>
            <circle r="2.2">
              <animateMotion dur="2.1s" begin="0.7s" repeatCount="indefinite" path="M124 140 H152 V90 H158" />
            </circle>
            <circle r="2.4" fill="#67C3FF">
              <animateMotion dur="1.8s" begin="0.4s" repeatCount="indefinite" path="M272 90 H300" />
            </circle>
          </g>
        )}

        {/* Center Context Engine */}
        <rect x="158" y="46" width="114" height="88" rx="6" fill="#0A1428" stroke="#387BFF" strokeWidth="1.5" />
        <text x="215" y="76" textAnchor="middle" fill="#67C3FF" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="700">IPC + DPAPI</text>
        <text x="215" y="95" textAnchor="middle" fill="#F4F7FC" fontFamily="Space Grotesk, sans-serif" fontSize="11.5" fontWeight="700">CONTEXT FUSION</text>
        <text x="215" y="114" textAnchor="middle" fill="#8D9BAE" fontFamily="JetBrains Mono, monospace" fontSize="8.5">OLLAMA · WHISPER</text>

        {/* Output Layered Modes */}
        <rect x="300" y="34" width="100" height="112" rx="6" fill="#080F1D" stroke="#2D3A4E" />
        <text x="350" y="56" textAnchor="middle" fill="#67C3FF" fontFamily="JetBrains Mono, monospace" fontSize="9">5 MODES</text>
        <text x="350" y="78" textAnchor="middle" fill="#F4F7FC" fontFamily="JetBrains Mono, monospace" fontSize="9">Copilot</text>
        <text x="350" y="94" textAnchor="middle" fill="#AAB5C4" fontFamily="JetBrains Mono, monospace" fontSize="9">Interview</text>
        <text x="350" y="110" textAnchor="middle" fill="#AAB5C4" fontFamily="JetBrains Mono, monospace" fontSize="9">Coding</text>
        <text x="350" y="126" textAnchor="middle" fill="#8D9BAE" fontFamily="JetBrains Mono, monospace" fontSize="9">Sales / Exec</text>
      </svg>
    )
  }

  if (kind === 'secret-leak') {
    const stages = ['DETECT', 'PROVE', 'TRACE', 'FIX', 'RESCAN']
    return (
      <svg viewBox="0 0 420 180" className="h-full w-full" role="img" aria-label="Secret Leak Detector 5-stage pipeline diagram">
        <rect width="420" height="180" fill="#04070E" />
        <g opacity="0.16" stroke="#AAB5C4" strokeWidth="1">
          <path d="M0 90H420" />
        </g>

        {!prefersReduced && (
          <circle cy="84" r="2.6" fill="#A8DBFF">
            <animate attributeName="cx" values="51;363" dur="3.8s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.2;1;1;0.2" dur="3.8s" repeatCount="indefinite" />
          </circle>
        )}

        {stages.map((stage, idx) => {
          const x = 18 + idx * 78
          const isHighlight = idx === 0 || idx === 4
          return (
            <g key={stage}>
              {idx < 4 && (
                <line x1={x + 66} y1="84" x2={x + 78} y2="84" stroke="#387BFF" strokeWidth="1.5" />
              )}
              <rect
                x={x}
                y="54"
                width="66"
                height="60"
                rx="5"
                fill={isHighlight ? '#0B162B' : '#080F1D'}
                stroke={isHighlight ? '#387BFF' : '#2D3A4E'}
                strokeWidth="1.3"
              />
              <text x={x + 33} y="75" textAnchor="middle" fill="#67C3FF" fontFamily="JetBrains Mono, monospace" fontSize="8.5">
                0{idx + 1}
              </text>
              <text x={x + 33} y="94" textAnchor="middle" fill="#F4F7FC" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="700">
                {stage}
              </text>
            </g>
          )
        })}
        <text x="210" y="144" textAnchor="middle" fill="#8D9BAE" fontFamily="JetBrains Mono, monospace" fontSize="9.5">
          AST + ENTROPY + GIT DAG + FAIL-CLOSED PRE-COMMIT HOOK
        </text>
      </svg>
    )
  }

  if (kind === 'iol') {
    return (
      <svg viewBox="0 0 420 180" className="h-full w-full" role="img" aria-label="IOL compiler and bounded VM architecture diagram">
        <rect width="420" height="180" fill="#04070E" />
        {/* .ai source */}
        <rect x="20" y="34" width="96" height="112" rx="5" fill="#080F1D" stroke="#2D3A4E" />
        <text x="68" y="54" textAnchor="middle" fill="#67C3FF" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="700">.AI SOURCE</text>
        <text x="30" y="76" fill="#AAB5C4" fontFamily="JetBrains Mono, monospace" fontSize="8.5">@iol 0.4</text>
        <text x="30" y="92" fill="#8D9BAE" fontFamily="JetBrains Mono, monospace" fontSize="8.5">cap $w</text>
        <text x="30" y="108" fill="#8D9BAE" fontFamily="JetBrains Mono, monospace" fontSize="8.5">%x: @I</text>
        <text x="30" y="124" fill="#8D9BAE" fontFamily="JetBrains Mono, monospace" fontSize="8.5">term.ret</text>

        <path d="M116 90H138" stroke="#387BFF" strokeWidth="1.5" />

        {/* NIR + IFC */}
        <rect x="138" y="42" width="114" height="96" rx="5" fill="#0A1428" stroke="#387BFF" strokeWidth="1.4" />
        <text x="195" y="68" textAnchor="middle" fill="#F4F7FC" fontFamily="Space Grotesk, sans-serif" fontSize="11" fontWeight="700">IOL-NIR</text>
        <text x="195" y="88" textAnchor="middle" fill="#67C3FF" fontFamily="JetBrains Mono, monospace" fontSize="8.5">EFFECT CHAINS</text>
        <text x="195" y="104" textAnchor="middle" fill="#AAB5C4" fontFamily="JetBrains Mono, monospace" fontSize="8.5">DENNING IFC</text>
        <text x="195" y="120" textAnchor="middle" fill="#8D9BAE" fontFamily="JetBrains Mono, monospace" fontSize="8.5">V-01..V-16</text>

        <path d="M252 90H274" stroke="#387BFF" strokeWidth="1.5" />

        {!prefersReduced && (
          <g fill="#A8DBFF">
            <circle r="2.2">
              <animateMotion dur="2.2s" repeatCount="indefinite" path="M116 90 H138" />
            </circle>
            <circle r="2.2" fill="#67C3FF">
              <animateMotion dur="2.2s" begin="0.8s" repeatCount="indefinite" path="M252 90 H274" />
            </circle>
          </g>
        )}

        {/* BIN + VM */}
        <rect x="274" y="34" width="126" height="112" rx="5" fill="#080F1D" stroke="#2D3A4E" />
        <text x="337" y="58" textAnchor="middle" fill="#67C3FF" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="700">IOL-BIN + VM</text>
        <text x="337" y="80" textAnchor="middle" fill="#F4F7FC" fontFamily="JetBrains Mono, monospace" fontSize="8.5">DET-CBOR · ED25519</text>
        <text x="337" y="98" textAnchor="middle" fill="#AAB5C4" fontFamily="JetBrains Mono, monospace" fontSize="8.5">VERIFIER BV-01..10</text>
        <text x="337" y="116" textAnchor="middle" fill="#8D9BAE" fontFamily="JetBrains Mono, monospace" fontSize="8.5">FUEL-BOUNDED VM</text>
      </svg>
    )
  }

  // Clean uniform schematic for supporting projects
  const labels: Record<string, [string, string, string]> = {
    'execution-agent': ['POLICY GATE', 'ISOLATED SANDBOX', 'VERIFIER + HMAC'],
    thinkmate: ['PROBLEM FRAME', '5-STAGE FSM', 'POSTGRES RLS + MCP'],
    orchestrator: ['LLM PLANNER', 'GIT WORKTREE', 'REPAIR VERIFIER'],
    bluecarbon: ['SHA-256 + GIS', 'IPCC ENGINE', 'EVM OUTBOX'],
  }
  const [left, mid, right] = labels[kind] ?? ['INPUT', 'CORE', 'VERIFIED']

  return (
    <svg viewBox="0 0 420 180" className="h-full w-full" role="img" aria-label={`${left} to ${mid} to ${right} architecture schematic`}>
      <rect width="420" height="180" fill="#04070E" />
      <rect x="24" y="58" width="108" height="64" rx="5" fill="#080F1D" stroke="#2D3A4E" />
      <text x="78" y="94" textAnchor="middle" fill="#AAB5C4" fontFamily="JetBrains Mono, monospace" fontSize="9">{left}</text>
      <path d="M132 90H156" stroke="#387BFF" strokeWidth="1.5" />
      <rect x="156" y="52" width="108" height="76" rx="5" fill="#0A1428" stroke="#387BFF" />
      <text x="210" y="94" textAnchor="middle" fill="#F4F7FC" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="700">{mid}</text>
      <path d="M264 90H288" stroke="#387BFF" strokeWidth="1.5" />
      <rect x="288" y="58" width="108" height="64" rx="5" fill="#080F1D" stroke="#2D3A4E" />
      <text x="342" y="94" textAnchor="middle" fill="#67C3FF" fontFamily="JetBrains Mono, monospace" fontSize="9">{right}</text>
    </svg>
  )
}
