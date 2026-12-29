import React, { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  FlaskConical,
  GraduationCap,
  Lightbulb,
  Palette,
} from 'lucide-react'
import {
  BRAIN_REGIONS,
  SCROLL_STAGES,
  type BrainRegionId,
  type BrainRegionSpec,
} from '../data/brainRegions'
import { MOTION_EASING, MOTION_SYSTEM } from '../data/motionTokens'
import { personalBrand } from '../data/profile'
import { NeuralBrainCanvas } from './neural/NeuralBrainCanvas'
import { CAMERA_KEYFRAMES } from './neural/brainCameraRig'
import type { ProjectedBrainBlueprint } from './neural/brainNetworkBuilder'
import { BrainRegionDossier } from './HeroRegionDossier'
import { NeuralStoryPanel } from './NeuralStoryPanel'
import { MagneticWrap } from './MotionSystem'

gsap.registerPlugin(ScrollTrigger)

const PANEL_ICONS: Record<BrainRegionId, React.FC<{ className?: string }>> = {
  think: Lightbulb,
  create: Palette,
  build: Code2,
  learn: GraduationCap,
  experiment: FlaskConical,
}

interface HomeNeuralExperienceProps {
  activeRegion: BrainRegionId | null
  hoveredRegion: BrainRegionId | null
  onHoverRegion: (id: BrainRegionId | null) => void
  onSelectRegion: (id: BrainRegionId | null) => void
  onBlueprintReady: (blueprint: ProjectedBrainBlueprint) => void
}

const RegionSelectorButton: React.FC<{
  region: BrainRegionSpec
  isActive: boolean
  isHovered: boolean
  onHover: (id: BrainRegionId | null) => void
  onSelect: (id: BrainRegionId | null) => void
  className?: string
  dataHeroPanel?: boolean
}> = ({ region, isActive, isHovered, onHover, onSelect, className = '', dataHeroPanel }) => {
  const Icon = PANEL_ICONS[region.id]
  const emphasized = isActive || isHovered

  return (
    <button
      type="button"
      data-hero-panel={dataHeroPanel ? region.id : undefined}
      onMouseEnter={() => onHover(region.id)}
      onMouseLeave={() => onHover(null)}
      onFocus={() => onHover(region.id)}
      onBlur={() => onHover(null)}
      onClick={() => onSelect(isActive ? null : region.id)}
      aria-pressed={isActive}
      aria-label={`${region.panelTitle}: ${region.panelSubtitle} — activate ${region.regionLabel} brain region`}
      className={`group neural-glass-panel relative overflow-hidden flex items-center gap-2.5 rounded-xl px-3 py-2 text-left transition-all duration-200 cursor-pointer ${
        emphasized
          ? '-translate-y-0.5 border-[#67C3FF]/75'
          : 'hover:border-[#56A5FF]/45 hover:-translate-y-0.5'
      } ${className}`}
      style={{
        boxShadow: emphasized
          ? `0 0 22px ${region.accentGlowHex}38, inset 0 1px 0 rgba(255,255,255,0.08)`
          : 'inset 0 1px 0 rgba(255,255,255,0.04)',
      }}
    >
      <span
        className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border transition-all duration-200 group-hover:scale-105"
        style={{
          borderColor: emphasized ? `${region.accentHex}AA` : 'rgba(168,219,255,0.18)',
          backgroundColor: emphasized ? `${region.accentHex}24` : 'rgba(0,0,0,0.9)',
          color: region.accentHex,
        }}
      >
        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
      </span>
      <span className="min-w-0">
        <span className="flex items-center gap-1.5 font-display text-[12px] font-semibold leading-tight text-white">
          <span>{region.panelTitle}</span>
          {isActive && (
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: region.accentHex, boxShadow: `0 0 8px ${region.accentHex}` }}
              aria-hidden="true"
            />
          )}
        </span>
        <span className="mt-0.5 block text-[10.5px] leading-snug text-[#9AA8BE] lg:hidden">
          {region.panelSubtitle}
        </span>
      </span>
    </button>
  )
}

export const HomeNeuralExperience: React.FC<HomeNeuralExperienceProps> = ({
  activeRegion,
  hoveredRegion,
  onHoverRegion,
  onSelectRegion,
  onBlueprintReady,
}) => {
  const experienceRef = useRef<HTMLDivElement>(null)
  const heroEntranceRef = useRef<HTMLDivElement>(null)
  const scrollTimelineRef = useRef<number>(0)
  const [scrollStageRegion, setScrollStageRegion] = useState<BrainRegionId | null>(null)
  const [inStoryMode, setInStoryMode] = useState<boolean>(false)

  // Track previous scroll stage to clear stale manual override when scrolling to a new stage
  const prevStageRef = useRef<BrainRegionId | null>(null)

  useEffect(() => {
    if (!activeRegion) return
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onSelectRegion(null)
    }
    window.addEventListener('keydown', handleEsc)
    return () => window.removeEventListener('keydown', handleEsc)
  }, [activeRegion, onSelectRegion])

  // Snappy Hero Entrance Choreography
  useEffect(() => {
    const root = heroEntranceRef.current
    if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: MOTION_EASING.gsapEntrance } })
      tl.fromTo(
        '[data-hero-anim="eyebrow"]',
        { y: 10, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.32, clearProps: 'opacity,transform' },
        0,
      )
        .fromTo(
          '[data-hero-anim="line"]',
          { y: 14, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.4,
            stagger: MOTION_SYSTEM.heroEntrance.staggerSec,
            clearProps: 'opacity,transform',
          },
          0.06,
        )
        .fromTo(
          '[data-hero-anim="desc"], [data-hero-anim="motto"]',
          { y: 10, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.36,
            stagger: 0.06,
            clearProps: 'opacity,transform',
          },
          0.18,
        )
        .fromTo(
          '[data-hero-anim="cta"]',
          { y: 10, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.34, clearProps: 'opacity,transform' },
          0.24,
        )
        .fromTo(
          '[data-hero-panel]',
          { y: 8, scale: 0.96, opacity: 0 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.36,
            stagger: 0.04,
            clearProps: 'opacity,transform',
          },
          0.22,
        )
    }, root)

    return () => ctx.revert()
  }, [])

  // Desktop Continuous 5-Stage GSAP ScrollTrigger Choreography
  useEffect(() => {
    const container = experienceRef.current
    if (!container) return

    const mm = gsap.matchMedia()
    mm.add('(min-width: 1024px)', () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

      const st = ScrollTrigger.create({
        trigger: container,
        start: 'top top',
        end: 'bottom bottom',
        scrub: reduced ? false : 0.45,
        onUpdate: (self) => {
          const p = Math.max(0, Math.min(1, self.progress))
          scrollTimelineRef.current = p

          const storyActive = p >= 0.065 && p <= 0.965
          setInStoryMode(storyActive)

          let nextStage: BrainRegionId | null = null
          if (p >= 0.065 && p < 0.25) nextStage = 'think'
          else if (p >= 0.25 && p < 0.44) nextStage = 'build'
          else if (p >= 0.44 && p < 0.63) nextStage = 'create'
          else if (p >= 0.63 && p < 0.81) nextStage = 'learn'
          else if (p >= 0.81 && p < 0.965) nextStage = 'experiment'

          if (nextStage !== prevStageRef.current) {
            prevStageRef.current = nextStage
            setScrollStageRegion(nextStage)
            // Clear manual override smoothly when scrolling enters a new stage
            onSelectRegion(null)
          }
        },
      })

      return () => {
        st.kill()
      }
    })

    return () => {
      mm.revert()
    }
  }, [onSelectRegion])

  const jumpToScrollStage = (stageId: BrainRegionId) => {
    const container = experienceRef.current
    const kf = CAMERA_KEYFRAMES.find((k) => k.key === stageId)
    if (!container || !kf) return

    const rect = container.getBoundingClientRect()
    const totalScrollable = Math.max(1, container.offsetHeight - window.innerHeight)
    const targetY = window.scrollY + rect.top + kf.t * totalScrollable
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: targetY, behavior: reduced ? 'auto' : 'smooth' })
  }

  const storyOnRight =
    inStoryMode &&
    (scrollStageRegion === 'create' ||
      scrollStageRegion === 'learn' ||
      scrollStageRegion === 'experiment')

  return (
    <section
      id="home"
      ref={experienceRef}
      className="relative bg-black lg:min-h-[450vh]"
    >
      {/* Persistent Sticky Viewport on Desktop (lg+): Full-Viewport Single 3D Brain + Synchronized HTML */}
      <div
        ref={heroEntranceRef}
        className="relative mx-auto flex max-w-[1380px] flex-col px-5 pt-6 pb-8 sm:px-8 sm:pt-10 sm:pb-12 lg:sticky lg:top-[68px] lg:h-[calc(100vh-68px)] lg:justify-center lg:px-10 lg:py-4"
      >
        {/* ONE Persistent 3D Neural Brain (Full-viewport on lg+, stacked on mobile/tablet) */}
        <div
          className="relative order-2 mt-6 h-[320px] w-full sm:h-[410px] lg:order-none lg:mt-0 lg:absolute lg:inset-0 lg:z-0 lg:h-full"
          aria-label="Interactive 3D Neural Human Brain Visualization — scroll to explore phases or click regions directly"
        >
          <NeuralBrainCanvas
            activeRegion={activeRegion}
            hoveredRegion={hoveredRegion}
            scrollStageRegion={scrollStageRegion}
            scrollTimelineRef={scrollTimelineRef}
            onHoverRegion={onHoverRegion}
            onSelectRegion={onSelectRegion}
            onBlueprintReady={onBlueprintReady}
          />
        </div>

        {/* Left Edge Vertical Scroll Capsule (Hero state only) */}
        {!inStoryMode && (
          <div className="hidden min-[1340px]:flex absolute -left-2 bottom-20 z-30 flex-col items-center gap-3">
            <button
              type="button"
              onClick={() => jumpToScrollStage('think')}
              aria-label="Scroll to 4-phase neural brain transformation"
              className="group flex flex-col items-center gap-2.5 text-[#8D9BAE] transition-colors hover:text-[#67C3FF] cursor-pointer"
            >
              <span className="[writing-mode:vertical-rl] rotate-180 font-mono-tech text-[10.5px] tracking-[0.14em] uppercase">
                Scroll to explore
              </span>
              <span className="flex h-7 w-4 items-center justify-center rounded-full border border-white/25 transition-colors group-hover:border-[#67C3FF]">
                <span className="h-1.5 w-0.5 rounded-full bg-[#67C3FF] transition-transform duration-300 group-hover:translate-y-1" />
              </span>
            </button>
          </div>
        )}

        <div className="pointer-events-none relative z-20 order-1 grid w-full grid-cols-1 items-center gap-8 lg:order-none lg:grid-cols-12 lg:gap-6">
          {/* Synchronized HTML Content Column (Left in Phase 01-02, Right in Phase 03-04) */}
          <div
            className={`pointer-events-auto relative z-20 transition-all duration-300 ${
              storyOnRight ? 'lg:col-start-8 lg:col-span-5' : 'lg:col-span-5 xl:pl-5'
            }`}
          >
            {!inStoryMode || !scrollStageRegion ? (
              <div>
                <div
                  data-hero-anim="eyebrow"
                  className="inline-flex items-center gap-2.5 rounded-full border border-white/[0.14] bg-black/90 px-3.5 py-1.5 font-mono-tech text-[11px] font-medium uppercase tracking-[0.14em] text-[#C8D4E6]"
                >
                  <span
                    className="h-2 w-2 rounded-full bg-[#387BFF] shadow-[0_0_8px_#387BFF]"
                    aria-hidden="true"
                  />
                  <span>{personalBrand.eyebrow}</span>
                </div>

                <h1 className="mt-5 font-display text-[36px] font-bold leading-[1.06] tracking-[-0.03em] text-white sm:text-[48px] xl:text-[54px]">
                  <span data-hero-anim="line" className="inline-block">
                    I turn ambitious{' '}
                  </span>
                  <br />
                  <span data-hero-anim="line" className="inline-block">
                    ideas into{' '}
                    <span className="bg-gradient-to-r from-[#8BA5FF] via-[#67C3FF] to-[#B09BFF] bg-clip-text text-transparent">
                      working
                    </span>{' '}
                  </span>
                  <br />
                  <span data-hero-anim="line" className="inline-block">
                    products.
                  </span>
                </h1>

                <p
                  data-hero-anim="desc"
                  className="mt-5 max-w-[440px] text-[15.5px] leading-[1.68] text-[#AAB5C4] sm:text-[16.5px]"
                >
                  Building at the intersection of AI, software engineering and experimental technology.
                </p>

                <p
                  data-hero-anim="motto"
                  className="mt-3 font-display text-[15px] italic text-[#93A4BD]"
                >
                  {personalBrand.motto}
                </p>

                <div data-hero-anim="cta" className="mt-7 flex flex-wrap items-center gap-3.5">
                  <MagneticWrap>
                    <Link
                      to="/work"
                      className="group relative overflow-hidden inline-flex min-h-[46px] items-center gap-2 rounded-full bg-white px-6 py-2.5 text-[14px] font-semibold text-[#05070B] shadow-[0_0_24px_rgba(255,255,255,0.14)] transition-all duration-200 hover:bg-[#E7F1FF] hover:shadow-[0_0_28px_rgba(103,195,255,0.3)] no-underline"
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/70 to-transparent transition-transform duration-500 group-hover:translate-x-full"
                      />
                      <span className="relative">Explore My Work</span>
                      <ArrowRight
                        className="relative h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </MagneticWrap>

                  <MagneticWrap strength={0.14}>
                    <Link
                      to="/about"
                      className="group inline-flex min-h-[46px] items-center gap-2 rounded-full border border-white/[0.24] bg-black/90 px-6 py-2.5 text-[14px] font-medium text-[#F4F7FC] transition-all duration-200 hover:border-[#387BFF] no-underline"
                    >
                      <span>Get to Know Me</span>
                    </Link>
                  </MagneticWrap>
                </div>
              </div>
            ) : (
              <NeuralStoryPanel
                activeStageId={scrollStageRegion}
                onJumpStage={jumpToScrollStage}
              />
            )}
          </div>

          {/* Static Region Selector Controls below the brain (hidden in story mode so grid centers cleanly) */}
          {!inStoryMode && (
            <div className="pointer-events-auto relative order-3 lg:order-none lg:col-start-6 lg:col-span-7 lg:self-end lg:pt-[520px]">
              <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-3 lg:flex lg:flex-wrap lg:items-center lg:justify-center lg:gap-2">
                {BRAIN_REGIONS.map((region) => (
                  <RegionSelectorButton
                    key={region.id}
                    region={region}
                    isActive={activeRegion === region.id}
                    isHovered={hoveredRegion === region.id}
                    onHover={onHoverRegion}
                    onSelect={onSelectRegion}
                    className="min-h-[48px] w-full lg:min-h-[40px] lg:w-auto"
                    dataHeroPanel
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Interactive Manual Region Dossier Drawer (revealed when user clicks a region) */}
        <BrainRegionDossier activeRegion={activeRegion} onSelectRegion={onSelectRegion} />
      </div>

      {/* Mobile & Tablet (< lg) Accessible 5-Stage Story Progression Stack without forced pinning */}
      <div className="mx-auto max-w-[1380px] space-y-4 px-5 pb-12 sm:px-8 lg:hidden">
        <div className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.16em] text-[#67C3FF]">
          Five Dimensions of Mind · Tap Any Stage
        </div>
        {SCROLL_STAGES.map((stage) => {
          const isSelected = activeRegion === stage.id
          return (
            <div
              key={stage.id}
              onClick={() => onSelectRegion(isSelected ? null : stage.id)}
              className={`rounded-xl border p-5 transition-colors cursor-pointer ${
                isSelected
                  ? 'border-[#67C3FF]/70 bg-black'
                  : 'border-white/[0.1] bg-black'
              }`}
            >
              <div className="flex items-center justify-between gap-2 font-mono-tech text-[11px]">
                <span style={{ color: stage.accentHex }}>{stage.stageLabel}</span>
                <span className="text-[#77869A]">{stage.categoryLabel}</span>
              </div>
              <h2 className="mt-2 font-display text-[21px] font-bold text-white">
                {stage.headline}
              </h2>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#AAB5C4]">
                {stage.summary}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {stage.featuredItems.map((item) => (
                  <Link
                    key={item.label}
                    to={item.to}
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1 rounded-full border border-white/[0.14] bg-black px-3 py-1 font-mono-tech text-[11px] text-[#F4F7FC] no-underline hover:border-[#67C3FF]"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-3 w-3 text-[#67C3FF]" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
