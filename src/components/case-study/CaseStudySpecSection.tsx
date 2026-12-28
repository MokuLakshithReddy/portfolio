import React from 'react'
import type { CapabilityLedgerRow, CodeBlockExample } from '../../data/projects'

interface CaseStudySpecSectionProps {
  codeExamples: CodeBlockExample[]
  capabilityLedger?: CapabilityLedgerRow[]
}

export const CaseStudySpecSection: React.FC<CaseStudySpecSectionProps> = ({
  codeExamples,
  capabilityLedger,
}) => {
  return (
    <section id="iol-specification" className="space-y-6">
      <h2 className="font-mono-tech text-[12px] font-semibold uppercase tracking-[0.14em] text-[#56A5FF]">
        Actual Language Syntax &amp; Implementation Ledger
      </h2>

      {codeExamples.map((ex) => (
        <div key={ex.title} className="overflow-hidden rounded-xl border border-[#AAB5C4]/14 bg-[#101722]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#AAB5C4]/10 bg-[#171E29] px-5 py-3">
            <span className="font-mono-tech text-[12px] font-semibold text-[#F1F3F6]">{ex.title}</span>
            <span className="rounded border border-[#387BFF]/30 bg-[#387BFF]/10 px-2 py-0.5 font-mono-tech text-[10.5px] uppercase text-[#56A5FF]">
              {ex.language}
            </span>
          </div>
          <pre className="overflow-x-auto p-5 font-mono-tech text-[12.5px] leading-relaxed text-[#F1F3F6] scrollbar-thin">
            <code>{ex.code}</code>
          </pre>
          <div className="border-t border-[#AAB5C4]/10 px-5 py-2.5 text-[12.5px] text-[#8D9BAE]">
            {ex.caption}
          </div>
        </div>
      ))}

      {capabilityLedger && (
        <div className="overflow-hidden rounded-xl border border-[#AAB5C4]/14 bg-[#171E29]">
          <div className="border-b border-[#AAB5C4]/10 px-5 py-3.5 font-mono-tech text-[12px] font-semibold uppercase tracking-wider text-[#56A5FF]">
            Specification vs. Implemented vs. Planned Status Ledger
          </div>
          <div className="divide-y divide-[#AAB5C4]/10">
            {capabilityLedger.map((row) => (
              <div key={row.component} className="flex flex-col justify-between gap-2 px-5 py-3.5 sm:flex-row sm:items-center">
                <div>
                  <div className="text-[14px] font-semibold text-[#F1F3F6]">{row.component}</div>
                  <div className="text-[12.5px] text-[#AAB5C4]">{row.scope}</div>
                </div>
                <span
                  className={`w-fit shrink-0 rounded border px-2.5 py-0.5 font-mono-tech text-[11px] uppercase ${
                    row.status === 'Implemented'
                      ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-300'
                      : row.status === 'Mock-Tested'
                        ? 'border-amber-400/35 bg-amber-400/10 text-amber-300'
                        : 'border-[#8D9BAE]/35 bg-[#202B3A] text-[#AAB5C4]'
                  }`}
                >
                  {row.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  )
}
