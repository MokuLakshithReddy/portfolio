import React, { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Check } from 'lucide-react'
import { engineeringPrinciples } from '../data/profile'
import { MOTION_SYSTEM } from '../data/motionTokens'
import { SectionHeading } from './SectionHeading'
import { ScrollReveal } from './MotionSystem'

gsap.registerPlugin(ScrollTrigger)

export const EngineeringApproachSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const lineFillRef = useRef<HTMLDivElement>(null)
  const [activeStep, setActiveStep] = useState(0)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setActiveStep(2)
      if (lineFillRef.current) lineFillRef.current.style.transform = 'scaleX(1)'
      return
    }

    let lastStep = -1
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el,
        start: 'top 72%',
        end: 'bottom 58%',
        scrub: MOTION_SYSTEM.scrollChoreography.scrubSmoothing,
        onUpdate: (self) => {
          const p = Math.max(0, Math.min(1, self.progress))
          if (lineFillRef.current) {
            lineFillRef.current.style.transform = `scaleX(${p})`
          }
          const next = p < 0.34 ? 0 : p < 0.68 ? 1 : 2
          if (next !== lastStep) {
            lastStep = next
            setActiveStep(next)
          }
        },
      })
    }, el)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="approach"
      ref={sectionRef}
      className="border-t border-white/[0.08] bg-[#03050A] py-20 sm:py-24"
    >
      <ScrollReveal className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12" amount={0.08}>
        <SectionHeading
          eyebrow="02 // Engineering Approach"
          title="Engineering with purpose."
          description="How I move from raw ideas to systems that handle edge cases, respect security boundaries, and earn trust through verification."
        />

        {/* Connected Scroll-Driven Progress Path (Desktop md+) */}
        <div className="mt-10 hidden md:block">
          <div className="relative mx-auto flex max-w-5xl items-center justify-between px-4">
            <div className="absolute left-4 right-4 top-1/2 h-[2px] -translate-y-1/2 bg-white/[0.08]" />
            <div
              ref={lineFillRef}
              className="absolute left-4 right-4 top-1/2 h-[2px] -translate-y-1/2 origin-left bg-gradient-to-r from-[#387BFF] via-[#67C3FF] to-[#A78BFA] will-change-transform"
              style={{ transform: 'scaleX(0)' }}
            />
            {engineeringPrinciples.map((p, idx) => {
              const isCompleted = idx < activeStep
              const isCurrent = idx === activeStep
              return (
                <button
                  key={p.number}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  aria-label={`Inspect stage ${p.number}: ${p.title}`}
                  className={`relative z-10 inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono-tech text-[11px] font-semibold transition-all duration-300 cursor-pointer ${
                    isCurrent
                      ? 'border-[#67C3FF] bg-[#0A162B] text-white shadow-[0_0_18px_rgba(56,123,255,0.35)]'
                      : isCompleted
                        ? 'border-[#387BFF]/60 bg-[#070E1C] text-[#67C3FF]'
                        : 'border-white/[0.12] bg-black text-[#77869A] hover:text-[#AAB5C4]'
                  }`}
                >
                  {isCompleted ? (
                    <Check className="h-3.5 w-3.5 text-[#67C3FF]" aria-hidden="true" />
                  ) : (
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${isCurrent ? 'bg-[#67C3FF]' : 'bg-[#77869A]'}`}
                      aria-hidden="true"
                    />
                  )}
                  <span>{p.number}</span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {engineeringPrinciples.map((principle, idx) => {
            const isActivated = idx <= activeStep
            const isCurrent = idx === activeStep
            return (
              <div
                key={principle.number}
                onMouseEnter={() => setActiveStep(idx)}
                className={`group relative flex flex-col justify-between rounded-xl border p-6 sm:p-7 transition-all duration-300 ${
                  isCurrent
                    ? 'border-[#387BFF]/65 bg-[#080F1E] shadow-[0_0_28px_rgba(56,123,255,0.16)]'
                    : isActivated
                      ? 'border-[#387BFF]/30 bg-[#070B13]'
                      : 'border-white/[0.1] bg-[#060911]'
                }`}
              >
                <div>
                  <div className="mb-5 flex items-center justify-between">
                    <span
                      className={`font-mono-tech text-[13px] font-bold transition-colors ${
                        isActivated ? 'text-[#67C3FF]' : 'text-[#56A5FF]/70'
                      }`}
                    >
                      {principle.number}
                    </span>
                    <span
                      className={`rounded border px-2.5 py-0.5 font-mono-tech text-[10.5px] transition-colors ${
                        isCurrent
                          ? 'border-[#387BFF]/45 bg-[#387BFF]/15 text-[#67C3FF]'
                          : 'border-white/[0.1] bg-black/60 text-[#8D9BAE]'
                      }`}
                    >
                      STEP {idx + 1} / 3
                    </span>
                  </div>

                  <h3 className="font-display text-[22px] font-bold tracking-tight text-white">
                    {principle.title}
                  </h3>

                  <p className="mt-3 text-[14.5px] leading-relaxed text-[#AAB5C4]">
                    {principle.summary}
                  </p>

                  <p className="mt-3 text-[13.5px] leading-relaxed text-[#8D9BAE]">
                    {principle.details}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/[0.08] pt-4 font-mono-tech text-[11px] text-[#AAB5C4]">
                  <span>{principle.artifactLabel}</span>
                  {idx < 2 && (
                    <span
                      className={`hidden md:inline transition-transform duration-200 ${
                        isActivated ? 'text-[#67C3FF] translate-x-0.5' : 'text-[#387BFF]/60'
                      }`}
                      aria-hidden="true"
                    >
                      →
                    </span>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </ScrollReveal>
    </section>
  )
}
