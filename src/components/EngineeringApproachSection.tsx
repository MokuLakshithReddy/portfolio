import React from 'react'
import { engineeringPrinciples } from '../data/profile'
import { SectionHeading } from './SectionHeading'
import { ScrollReveal } from './MotionSystem'

export const EngineeringApproachSection: React.FC = () => {
  return (
    <section
      id="approach"
      className="border-t border-white/[0.08] bg-[#03050A] py-20 sm:py-24"
    >
      <ScrollReveal className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12" amount={0.08}>
        <SectionHeading
          eyebrow="02 // Engineering Approach"
          title="Engineering with purpose."
          description="How I move from raw ideas to systems that handle edge cases, respect security boundaries, and earn trust through verification."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {engineeringPrinciples.map((principle, idx) => (
            <div
              key={principle.number}
              className="group relative flex flex-col justify-between rounded-xl border border-white/[0.1] bg-[#070B13] p-6 sm:p-7 transition-all duration-200 hover:border-[#387BFF]/55"
            >
              <div>
                <div className="mb-5 flex items-center justify-between">
                  <span className="font-mono-tech text-[13px] font-bold text-[#56A5FF]">
                    {principle.number}
                  </span>
                  <span className="rounded border border-[#AAB5C4]/12 bg-[#101722] px-2.5 py-0.5 font-mono-tech text-[10.5px] text-[#8D9BAE]">
                    STEP {idx + 1} / 3
                  </span>
                </div>

                <h3 className="font-display text-[22px] font-bold tracking-tight text-[#F1F3F6]">
                  {principle.title}
                </h3>

                <p className="mt-3 text-[14.5px] leading-relaxed text-[#AAB5C4]">
                  {principle.summary}
                </p>

                <p className="mt-3 text-[13.5px] leading-relaxed text-[#8D9BAE]">
                  {principle.details}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#AAB5C4]/10 pt-4 font-mono-tech text-[11px] text-[#AAB5C4]">
                <span>{principle.artifactLabel}</span>
                {idx < 2 && (
                  <span className="hidden md:inline text-[#387BFF]" aria-hidden="true">
                    →
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </section>
  )
}
