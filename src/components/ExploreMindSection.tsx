import React, { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight } from 'lucide-react'
import { DIMENSION_CARDS, type DimensionCardSpec } from '../data/brainRegions'
import { MOTION_SYSTEM } from '../data/motionTokens'
import { BrainDimensionCanvas } from './neural/BrainDimensionCanvas'
import type { ProjectedBrainBlueprint } from './neural/brainNetworkBuilder'

gsap.registerPlugin(ScrollTrigger)

interface ExploreMindSectionProps {
  blueprint: ProjectedBrainBlueprint | null
  scrollProgressRef: React.MutableRefObject<number>
}

export const ExploreMindSection: React.FC<ExploreMindSectionProps> = ({
  blueprint,
  scrollProgressRef,
}) => {
  const sectionRef = useRef<HTMLElement>(null)
  const progressBarRef = useRef<HTMLDivElement>(null)
  const [hoveredDimension, setHoveredDimension] = useState<DimensionCardSpec['id'] | null>(null)
  const [scrollStage, setScrollStage] = useState<number>(0)

  useEffect(() => {
    const sectionEl = sectionRef.current
    if (!sectionEl) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) return

    let lastStage = -1
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionEl,
        start: 'top 82%',
        end: 'bottom 25%',
        scrub: MOTION_SYSTEM.scrollChoreography.scrubSmoothing,
        onUpdate: (self) => {
          const p = Math.max(0, Math.min(1, self.progress))
          scrollProgressRef.current = p

          if (progressBarRef.current) {
            progressBarRef.current.style.transform = `scaleX(${Math.max(0.18, p)})`
          }

          const nextStage = p < 0.34 ? 0 : p < 0.68 ? 1 : 2
          if (nextStage !== lastStage) {
            lastStage = nextStage
            setScrollStage(nextStage)
          }
        },
      })
    }, sectionEl)

    return () => {
      ctx.revert()
    }
  }, [scrollProgressRef])

  const activeCardIdx = hoveredDimension
    ? DIMENSION_CARDS.findIndex((c) => c.id === hoveredDimension)
    : scrollStage

  return (
    <section
      id="explore-mind"
      ref={sectionRef}
      className="relative bg-black pb-16 pt-4 sm:pb-20"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        <div className="rounded-2xl border border-white/[0.1] bg-[#04060B]/95 p-5 shadow-[0_24px_60px_rgba(0,0,0,0.8)] sm:p-7">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
            {/* Sticky Left Editorial Intro within Natural Scroll Frame */}
            <div className="flex flex-col justify-between lg:col-span-3 lg:sticky lg:top-24 lg:self-start">
              <div>
                <div className="inline-flex items-center gap-2 font-mono-tech text-[12px] font-medium text-[#67C3FF]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#387BFF]" aria-hidden="true" />
                  <span>Explore My Mind</span>
                </div>

                <h2 className="mt-3 font-display text-[26px] font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-[30px]">
                  Three Dimensions.
                  <br />
                  One Mind.
                </h2>

                <p className="mt-3 text-[13.5px] leading-relaxed text-[#9AA8BE]">
                  Think. Build. Create. — a journey through the different sides of my mind.
                </p>

                {/* Interactive Stage Pills */}
                <div className="mt-4 flex flex-wrap gap-1.5" role="group" aria-label="Preview mind dimension">
                  {DIMENSION_CARDS.map((card, i) => {
                    const isCurr = activeCardIdx === i
                    return (
                      <button
                        key={card.id}
                        type="button"
                        onMouseEnter={() => setHoveredDimension(card.id)}
                        onMouseLeave={() => setHoveredDimension(null)}
                        onClick={() => {
                          setScrollStage(i)
                          setHoveredDimension(card.id)
                        }}
                        className={`rounded-md border px-2 py-1 font-mono-tech text-[10px] transition-colors cursor-pointer ${
                          isCurr
                            ? 'border-[#56A5FF]/65 bg-[#0C1830] text-white'
                            : 'border-white/[0.08] bg-black/60 text-[#77869A] hover:text-[#AAB5C4]'
                        }`}
                      >
                        {card.number} {card.title.replace('.', '')}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Scroll-driven progression rail */}
              <div className="mt-6">
                <div className="mb-2 flex items-center justify-between font-mono-tech text-[10.5px] uppercase tracking-wider text-[#77869A]">
                  <span>Mind Angle</span>
                  <span className="text-[#67C3FF]">
                    0{activeCardIdx + 1} · {DIMENSION_CARDS[activeCardIdx]?.title.replace('.', '')}
                  </span>
                </div>
                <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/[0.08]">
                  <div
                    ref={progressBarRef}
                    className="h-full w-full origin-left bg-gradient-to-r from-[#387BFF] via-[#67C3FF] to-[#A78BFA] transition-transform duration-150"
                    style={{ transform: 'scaleX(0.24)' }}
                  />
                </div>
              </div>
            </div>

            {/* 3 Dimension Cards: Think, Build, Create */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:col-span-9">
              {DIMENSION_CARDS.map((card, idx) => {
                const isActiveStage = hoveredDimension ? hoveredDimension === card.id : scrollStage === idx
                return (
                  <Link
                    key={card.id}
                    to={card.to}
                    onMouseEnter={() => setHoveredDimension(card.id)}
                    onMouseLeave={() => setHoveredDimension(null)}
                    className={`group relative flex min-h-[214px] items-center justify-between gap-3 overflow-hidden rounded-xl border p-4 transition-all duration-300 no-underline ${
                      isActiveStage
                        ? '-translate-y-0.5 border-[#387BFF]/60 bg-[#070B14] shadow-[0_0_32px_rgba(56,123,255,0.2)]'
                        : 'border-white/[0.1] bg-[#05070D] hover:-translate-y-0.5 hover:border-[#56A5FF]/45'
                    }`}
                  >
                    {/* Neural Brain View Canvas (Side / Top / Posterior-Oblique) */}
                    <div className="relative h-[150px] w-[43%] shrink-0 transition-transform duration-300 group-hover:scale-[1.04]">
                      <BrainDimensionCanvas
                        spec={card}
                        blueprint={blueprint}
                        isHovered={hoveredDimension === card.id}
                        isStageActive={isActiveStage}
                      />
                    </div>

                    {/* Dimension Copy & Arrow Pill */}
                    <div className="relative z-10 flex h-full flex-1 flex-col justify-between py-2">
                      <div>
                        <div className="flex items-center gap-2 font-mono-tech text-[11px] font-medium text-[#77869A]">
                          <span
                            className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-white/[0.16]"
                            aria-hidden="true"
                          >
                            <span
                              className="h-1 w-1 rounded-full transition-transform duration-200 group-hover:scale-125"
                              style={{ backgroundColor: card.secondaryHex ?? card.accentHex }}
                            />
                          </span>
                          <span>{card.number}</span>
                        </div>

                        <h3 className="mt-2 font-display text-[22px] font-bold tracking-tight text-white transition-colors group-hover:text-[#67C3FF]">
                          {card.title}
                        </h3>

                        <p className="mt-1 text-[12.5px] leading-snug text-[#A9B5C7]">
                          {card.subtitle}
                        </p>
                      </div>

                      <div className="mt-4 flex items-center justify-between gap-2">
                        <span className="font-mono-tech text-[10px] font-medium uppercase tracking-wider text-[#67C3FF] whitespace-nowrap">
                          {card.linkLabel}
                        </span>
                        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/[0.2] bg-black/80 text-white transition-all duration-200 group-hover:border-[#67C3FF] group-hover:bg-[#387BFF] group-hover:translate-x-0.5">
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                      </div>
                    </div>
                  </Link>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
