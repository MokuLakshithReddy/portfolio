import React from 'react'
import { motion, useReducedMotion } from 'motion/react'
import type { CapabilityLedgerRow, CodeBlockExample } from '../../data/projects'
import { MOTION_EASING } from '../../data/motionTokens'

interface CaseStudySpecSectionProps {
  codeExamples: CodeBlockExample[]
  capabilityLedger?: CapabilityLedgerRow[]
}

export const CaseStudySpecSection: React.FC<CaseStudySpecSectionProps> = ({
  codeExamples,
  capabilityLedger,
}) => {
  const prefersReduced = useReducedMotion()

  return (
    <section id="iol-specification" className="space-y-6">
      <h2 className="font-mono-tech text-[12px] font-semibold uppercase tracking-[0.14em] text-[#67C3FF]">
        Actual Language Syntax &amp; Implementation Ledger
      </h2>

      {codeExamples.map((ex, idx) => (
        <motion.div
          key={ex.title}
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.44, delay: idx * 0.05, ease: MOTION_EASING.entrance }}
          className="overflow-hidden rounded-xl border border-white/[0.1] bg-[#060A13]"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] bg-[#090F1E] px-5 py-3">
            <span className="font-mono-tech text-[12px] font-semibold text-[#F4F7FC]">{ex.title}</span>
            <span className="rounded border border-[#387BFF]/35 bg-[#387BFF]/12 px-2 py-0.5 font-mono-tech text-[10.5px] uppercase text-[#67C3FF]">
              {ex.language}
            </span>
          </div>
          <pre className="overflow-x-auto p-5 font-mono-tech text-[12.5px] leading-relaxed text-[#F4F7FC]">
            <code>{ex.code}</code>
          </pre>
          <div className="border-t border-white/[0.08] px-5 py-2.5 text-[12.5px] text-[#8D9BAE]">
            {ex.caption}
          </div>
        </motion.div>
      ))}

      {capabilityLedger && (
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.45, ease: MOTION_EASING.entrance }}
          className="overflow-hidden rounded-xl border border-white/[0.1] bg-[#070B13]"
        >
          <div className="border-b border-white/[0.08] bg-[#090F1E] px-5 py-3.5 font-mono-tech text-[12px] font-semibold uppercase tracking-wider text-[#67C3FF]">
            Specification vs. Implemented vs. Planned Status Ledger
          </div>
          <div className="divide-y divide-white/[0.06]">
            {capabilityLedger.map((row) => (
              <div key={row.component} className="flex flex-col justify-between gap-2 px-5 py-3.5 sm:flex-row sm:items-center">
                <div>
                  <div className="text-[14px] font-semibold text-[#F4F7FC]">{row.component}</div>
                  <div className="text-[12.5px] text-[#AAB5C4]">{row.scope}</div>
                </div>
                <span
                  className={`w-fit shrink-0 rounded border px-2.5 py-0.5 font-mono-tech text-[11px] uppercase ${
                    row.status === 'Implemented'
                      ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-300'
                      : row.status === 'Mock-Tested'
                        ? 'border-amber-400/35 bg-amber-400/10 text-amber-300'
                        : 'border-[#8D9BAE]/35 bg-[#0F1726] text-[#AAB5C4]'
                  }`}
                >
                  {row.status}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </section>
  )
}
