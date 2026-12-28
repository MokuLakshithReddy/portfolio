import React from 'react'
import { AlertTriangle, ArrowRight, CheckCircle2, ShieldAlert } from 'lucide-react'
import type { ProjectCaseStudy } from '../../data/projects'
import { ArchitectureDiagram } from '../ArchitectureDiagram'
import { ScrollReveal } from '../MotionSystem'

export const CaseStudyValidationAndRisks: React.FC<{ project: ProjectCaseStudy }> = ({ project }) => {
  return (
    <>
      <ScrollReveal amount={0.08}>
        <section>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-mono-tech text-[12px] font-semibold uppercase tracking-[0.14em] text-[#67C3FF]">
              08 // Validation &amp; Testing Evidence
            </h2>
            <span className="font-mono-tech text-[11.5px] text-[#8D9BAE]">{project.validation.date}</span>
          </div>

          <div className="mt-4 rounded-xl border border-white/[0.1] bg-[#070B13] p-6 sm:p-8">
            <p className="text-[15px] leading-relaxed text-[#F4F7FC]">{project.validation.summary}</p>

            <div className="mt-6 grid grid-cols-2 gap-3.5 lg:grid-cols-4">
              {project.validation.metrics.map((metric) => (
                <div key={metric.label} className="rounded-lg border border-white/[0.08] bg-[#04070E] p-4 transition-colors hover:border-[#387BFF]/35">
                  <div className="font-display text-[24px] font-bold text-[#67C3FF]">{metric.value}</div>
                  <div className="mt-1 text-[13px] font-semibold text-[#F4F7FC]">{metric.label}</div>
                  <div className="mt-1 font-mono-tech text-[10.5px] text-[#8D9BAE]">{metric.note}</div>
                </div>
              ))}
            </div>

            <div className="mt-6 divide-y divide-white/[0.06] rounded-lg border border-white/[0.08] bg-[#04070E]">
              {project.validation.checks.map((check) => (
                <div key={check.name} className="flex flex-col justify-between gap-1 px-4 py-3 sm:flex-row sm:items-center">
                  <span className="text-[13.5px] font-medium text-[#F4F7FC]">{check.name}</span>
                  <span className="font-mono-tech text-[12px] text-emerald-300">{check.result}</span>
                </div>
              ))}
            </div>

            <div className="mt-5 flex items-start gap-2.5 rounded-lg border border-amber-400/25 bg-amber-400/8 p-4 text-[13px] leading-relaxed text-amber-200/90">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
              <span>{project.validation.caveat}</span>
            </div>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal amount={0.08}>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <section className="rounded-xl border border-amber-400/25 bg-[#070B13] p-6">
            <h2 className="flex items-center gap-2 font-mono-tech text-[12px] font-semibold uppercase tracking-[0.14em] text-amber-300">
              <AlertTriangle className="h-4 w-4" aria-hidden="true" />
              <span>09 // Known Limitations</span>
            </h2>
            <ul className="mt-4 space-y-2.5 text-[14px] leading-relaxed text-[#AAB5C4]">
              {project.limitations.map((lim) => (
                <li key={lim} className="flex items-start gap-2">
                  <span className="text-amber-300" aria-hidden="true">•</span>
                  <span>{lim}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-xl border border-[#387BFF]/35 bg-[#070B13] p-6">
            <h2 className="flex items-center gap-2 font-mono-tech text-[12px] font-semibold uppercase tracking-[0.14em] text-[#67C3FF]">
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
              <span>10 // What&apos;s Next</span>
            </h2>
            <ul className="mt-4 space-y-2.5 text-[14px] leading-relaxed text-[#AAB5C4]">
              {project.whatsNext.map((next) => (
                <li key={next} className="flex items-start gap-2">
                  <span className="text-[#67C3FF]" aria-hidden="true">→</span>
                  <span>{next}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </ScrollReveal>
    </>
  )
}

export const CaseStudyCoreSections: React.FC<{ project: ProjectCaseStudy }> = ({ project }) => {
  return (
    <>
      <ScrollReveal amount={0.08}>
        <section>
          <h2 className="font-mono-tech text-[12px] font-semibold uppercase tracking-[0.14em] text-[#67C3FF]">
            04 // My Contribution
          </h2>
          <div className="mt-4 rounded-xl border border-white/[0.1] bg-[#070B13] p-6 sm:p-8">
            <ul className="space-y-3 text-[15px] leading-relaxed text-[#AAB5C4]">
              {project.contribution.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#387BFF]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal amount={0.08}>
        <section>
          <h2 className="mb-4 font-mono-tech text-[12px] font-semibold uppercase tracking-[0.14em] text-[#67C3FF]">
            05 // System Architecture
          </h2>
          <ArchitectureDiagram summary={project.architecture.summary} layers={project.architecture.layers} />
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            {project.architecture.subsystems.map((sub) => (
              <div key={sub.title} className="rounded-xl border border-white/[0.08] bg-[#070B13] p-5 transition-colors hover:border-[#387BFF]/35">
                <h3 className="font-display text-[17px] font-bold text-[#F4F7FC]">{sub.title}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-[#AAB5C4]">{sub.description}</p>
              </div>
            ))}
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal amount={0.08}>
        <section>
          <h2 className="font-mono-tech text-[12px] font-semibold uppercase tracking-[0.14em] text-[#67C3FF]">
            06 // Engineering Decisions &amp; Trade-Offs
          </h2>
          <div className="mt-4 space-y-4">
            {project.decisions.map((dec) => (
              <div key={dec.title} className="rounded-xl border border-white/[0.1] bg-[#070B13] p-6">
                <h3 className="font-display text-[18px] font-bold text-[#F4F7FC]">{dec.title}</h3>
                <div className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div className="rounded-lg border border-white/[0.08] bg-[#04070E] p-4">
                    <div className="font-mono-tech text-[10.5px] uppercase tracking-wider text-[#67C3FF]">Choice</div>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#F4F7FC]">{dec.choice}</p>
                  </div>
                  <div className="rounded-lg border border-white/[0.08] bg-[#04070E] p-4">
                    <div className="font-mono-tech text-[10.5px] uppercase tracking-wider text-[#8D9BAE]">Trade-Off</div>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#AAB5C4]">{dec.tradeoff}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal amount={0.08}>
        <section>
          <h2 className="font-mono-tech text-[12px] font-semibold uppercase tracking-[0.14em] text-[#67C3FF]">
            07 // Engineering Challenges
          </h2>
          <div className="mt-4 space-y-4">
            {project.challenges.map((ch) => (
              <div key={ch.challenge} className="rounded-xl border border-white/[0.1] bg-[#070B13] p-6">
                <h3 className="font-display text-[17px] font-bold text-[#F4F7FC]">{ch.challenge}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-[#AAB5C4]">{ch.approach}</p>
              </div>
            ))}
          </div>
        </section>
      </ScrollReveal>
    </>
  )
}
