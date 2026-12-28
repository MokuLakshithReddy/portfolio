import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Search, ShieldCheck, GitBranch, Wrench, RefreshCw, Play, Pause } from 'lucide-react'
import { MOTION_EASING } from '../data/motionTokens'

interface WorkflowStage {
  id: string
  step: string
  label: string
  icon: React.FC<{ className?: string }>
  summary: string
  signals: string[]
  exampleOutput: string
}

const stages: WorkflowStage[] = [
  {
    id: 'detect',
    step: '01',
    label: 'DETECT',
    icon: Search,
    summary:
      'Combines 26+ structural provider signatures, Shannon entropy calculation, TypeScript compiler AST (ts.createSourceFile), and adversarial string de-concatenation.',
    signals: ['Provider Prefix & Checksum', 'Shannon Entropy H', 'TS Compiler AST / Lexical'],
    exampleOutput: 'Match candidate: ghp_••••3a9b (Assignment: GITHUB_TOKEN in src/config/auth.ts:17)',
  },
  {
    id: 'prove',
    step: '02',
    label: 'PROVE',
    icon: ShieldCheck,
    summary:
      'Builds an explainable multi-signal confidence breakdown and dynamic 0–100 risk score while masking the secret literal to prevent secondary exposure.',
    signals: ['Confidence 99%', 'Risk Score 83/100 [CRITICAL]', 'Placeholder & Test Suppression'],
    exampleOutput: 'Evidence: [+5] Entropy 4.81 bits/char · [+10] Sensitive identifier · [Passed] Not mock',
  },
  {
    id: 'trace',
    step: '03',
    label: 'TRACE',
    icon: GitBranch,
    summary:
      'Traverses Git commit DAG ancestry and remote branch reachability to identify exposure duration even if the secret was deleted from the working tree.',
    signals: ['Commit DAG Parents', 'Branch Reachability', 'Exposure Duration (Days)'],
    exampleOutput: 'Blast Radius: SEVERE · Introduced in commit 8a21f4c · Reachable on origin/main',
  },
  {
    id: 'fix',
    step: '04',
    label: 'FIX',
    icon: Wrench,
    summary:
      'Previews a controlled remediation patch before writing: extracts credentials to .env, updates .gitignore and .env.example, and replaces literals with process.env references.',
    signals: ['Patch Diff Preview', 'Duplicate Key Check', '.env & .gitignore Sync'],
    exampleOutput: 'Patch: - GITHUB_TOKEN="ghp_..."  + GITHUB_TOKEN=process.env.GITHUB_TOKEN ?? ""',
  },
  {
    id: 'rescan',
    step: '05',
    label: 'RESCAN',
    icon: RefreshCw,
    summary:
      'Re-scans modified targets and staged Git diffs to confirm working-tree elimination while surfacing whether historical Git commits still require rotation.',
    signals: ['Delta Comparison', 'Fail-Closed Pre-Commit', 'History Rotation Advisory'],
    exampleOutput: 'Rescan status: 0 active working-tree findings · 1 historical commit requires token rotation',
  },
]

export const SecretLeakWorkflow: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(false)
  const prefersReduced = useReducedMotion()
  const current = stages[activeIndex]

  useEffect(() => {
    if (!isAutoPlaying || prefersReduced) return
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % stages.length)
    }, 2400)
    return () => window.clearInterval(timer)
  }, [isAutoPlaying, prefersReduced])

  const progressPct = ((activeIndex + 1) / stages.length) * 100

  return (
    <div
      className="rounded-xl border border-[#387BFF]/35 bg-[#060A13] p-5 sm:p-6"
      aria-label="Interactive DETECT PROVE TRACE FIX RESCAN workflow explorer"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-3">
        <div className="font-mono-tech text-[11.5px] font-semibold uppercase tracking-wider text-[#67C3FF]">
          Interactive Pipeline // DETECT → PROVE → TRACE → FIX → RESCAN
        </div>
        {!prefersReduced && (
          <button
            type="button"
            onClick={() => setIsAutoPlaying((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.14] bg-black/80 px-3 py-1 font-mono-tech text-[10.5px] text-[#AAB5C4] transition-colors hover:border-[#67C3FF] hover:text-white cursor-pointer"
          >
            {isAutoPlaying ? (
              <>
                <Pause className="h-3 w-3 text-[#67C3FF]" aria-hidden="true" />
                <span>Pause Flow</span>
              </>
            ) : (
              <>
                <Play className="h-3 w-3 text-[#67C3FF]" aria-hidden="true" />
                <span>Step Pipeline</span>
              </>
            )}
          </button>
        )}
      </div>

      {/* Animated Progression Bar */}
      <div className="mb-4 h-[2px] w-full overflow-hidden rounded-full bg-white/[0.08]">
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#387BFF] to-[#67C3FF] transition-all duration-300"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Stage Selector Pipeline */}
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
        {stages.map((stage, idx) => {
          const Icon = stage.icon
          const isActive = idx === activeIndex
          const isReached = idx <= activeIndex
          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => {
                setIsAutoPlaying(false)
                setActiveIndex(idx)
              }}
              aria-pressed={isActive}
              className={`group relative flex flex-col items-start rounded-lg border p-3.5 text-left transition-all duration-200 cursor-pointer ${
                isActive
                  ? 'border-[#67C3FF] bg-[#0B162C] shadow-[0_0_20px_rgba(56,123,255,0.22)]'
                  : isReached
                    ? 'border-[#387BFF]/35 bg-[#080F1E]'
                    : 'border-white/[0.1] bg-black/70 hover:border-[#56A5FF]/40'
              }`}
            >
              <div className="mb-2 flex w-full items-center justify-between">
                <span className="font-mono-tech text-[10.5px] font-semibold text-[#67C3FF]">
                  {stage.step}
                </span>
                <Icon className={`h-4 w-4 transition-colors ${isActive ? 'text-[#67C3FF]' : 'text-[#8D9BAE] group-hover:text-[#AAB5C4]'}`} />
              </div>
              <div className="font-mono-tech text-[13px] font-bold tracking-wide text-white">
                {stage.label}
              </div>
            </button>
          )
        })}
      </div>

      {/* Active Stage Inspection Panel with Smooth AnimatePresence Transition */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={prefersReduced ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
          transition={{ duration: 0.2, ease: MOTION_EASING.entrance }}
          className="mt-4 rounded-lg border border-white/[0.1] bg-black/85 p-4 sm:p-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="font-display text-[19px] font-bold text-white">
              {current.step}. {current.label}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {current.signals.map((sig) => (
                <span
                  key={sig}
                  className="rounded border border-[#387BFF]/30 bg-[#387BFF]/12 px-2 py-0.5 font-mono-tech text-[10.5px] text-[#67C3FF]"
                >
                  {sig}
                </span>
              ))}
            </div>
          </div>

          <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#AAB5C4]">
            {current.summary}
          </p>

          <div className="mt-4 rounded border border-white/[0.08] bg-[#070B13] px-3.5 py-2.5 font-mono-tech text-[12px] text-[#F4F7FC] overflow-x-auto">
            <span className="mr-2 text-[#67C3FF]">$</span>
            {current.exampleOutput}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
