import React, { useState } from 'react'
import { Search, ShieldCheck, GitBranch, Wrench, RefreshCw } from 'lucide-react'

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
  const current = stages[activeIndex]

  return (
    <div
      className="rounded-xl border border-[#387BFF]/30 bg-[#101722] p-5 sm:p-6"
      aria-label="Interactive DETECT PROVE TRACE FIX RESCAN workflow explorer"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#AAB5C4]/10 pb-3">
        <div className="font-mono-tech text-[11.5px] font-semibold uppercase tracking-wider text-[#56A5FF]">
          Interactive Pipeline // DETECT → PROVE → TRACE → FIX → RESCAN
        </div>
        <div className="font-mono-tech text-[11px] text-[#8D9BAE]">
          Select any stage to inspect mechanics
        </div>
      </div>

      {/* Stage Selector Pipeline */}
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
        {stages.map((stage, idx) => {
          const Icon = stage.icon
          const isActive = idx === activeIndex
          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-pressed={isActive}
              className={`group relative flex flex-col items-start rounded-lg border p-3.5 text-left transition-all cursor-pointer ${
                isActive
                  ? 'border-[#387BFF] bg-[#171E29] shadow-[0_0_0_1px_rgba(56,123,255,0.4)]'
                  : 'border-[#AAB5C4]/12 bg-[#0B0F16]/70 hover:border-[#56A5FF]/40 hover:bg-[#171E29]/70'
              }`}
            >
              <div className="mb-2 flex w-full items-center justify-between">
                <span className="font-mono-tech text-[10.5px] font-semibold text-[#56A5FF]">
                  {stage.step}
                </span>
                <Icon className={`h-4 w-4 ${isActive ? 'text-[#387BFF]' : 'text-[#8D9BAE] group-hover:text-[#AAB5C4]'}`} />
              </div>
              <div className="font-mono-tech text-[13px] font-bold tracking-wide text-[#F1F3F6]">
                {stage.label}
              </div>
            </button>
          )
        })}
      </div>

      {/* Active Stage Inspection Panel */}
      <div className="mt-4 rounded-lg border border-[#AAB5C4]/12 bg-[#0B0F16] p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="font-display text-[19px] font-bold text-[#F1F3F6]">
            {current.step}. {current.label}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {current.signals.map((sig) => (
              <span
                key={sig}
                className="rounded border border-[#387BFF]/25 bg-[#387BFF]/10 px-2 py-0.5 font-mono-tech text-[10.5px] text-[#56A5FF]"
              >
                {sig}
              </span>
            ))}
          </div>
        </div>

        <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#AAB5C4]">
          {current.summary}
        </p>

        <div className="mt-4 rounded border border-[#AAB5C4]/10 bg-[#101722] px-3.5 py-2.5 font-mono-tech text-[12px] text-[#F1F3F6] overflow-x-auto">
          <span className="mr-2 text-[#56A5FF]">$</span>
          {current.exampleOutput}
        </div>
      </div>
    </div>
  )
}
