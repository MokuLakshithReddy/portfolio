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

const FloatingRegionButton: React.FC<{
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
      className={`group neural-glass-panel relative overflow-hidden flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-left transition-all duration-200 cursor-pointer ${
        emphasized
          ? '-translate-y-0.5 border-[#67C3FF]/75'
          : 'hover:border-[#56A5FF]/45 hover:-translate-y-0.5'
      } ${className}`}
      style={{
        boxShadow: emphasized ? `0 0 26px ${region.accentGlowHex}38` : undefined,
      }}
    >
      <span
        className="inline-flex h-8.5 w-8.5 shrink-0 items-center justify-center rounded-lg border transition-all duration-200 group-hover:scale-105"
        style={{
          borderColor: emphasized ? `${region.accentHex}AA` : 'rgba(168,219,255,0.18)',
          backgroundColor: emphasized ? `${region.accentHex}24` : 'rgba(0,0,0,0.9)',
          color: region.accentHex,
        }}
      >
        <Icon className="h-4 w-4" aria-hidden="true" />
      </span>
      <span className="min-w-0">
        <span className="flex items-center gap-1.5 font-display text-[13px] font-semibold leading-tight text-white">
          <span>{region.panelTitle}</span>
          {isActive && (
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: region.accentHex }}
              aria-hidden="true"
            />
          )}
        </span>
        <span className="mt-0.5 block text-[11px] leading-snug text-[#9AA8BE]">
          {region.panelSubtitle}
        </span>
      </span>
    </button>
  )
}

function renderConnectorLayer(
  regions: BrainRegionSpec[],
  highlightedId: BrainRegionId | null,
  reducedMotion: boolean,
  adaptRightPanels: boolean,
) {
  return regions.map((region, idx) => {
    const isHighlighted = highlightedId === region.id
    const isRight = adaptRightPanels && (region.id === 'create' || region.id === 'learn')
    const sx = isRight ? 74 : region.panelLayout.lineStart[0]
    const sy = region.panelLayout.lineStart[1]
    const bx = isRight ? 66 : region.panelLayout.lineBend[0]
    const by = region.panelLayout.lineBend[1]
    const [ex, ey] = region.panelLayout.lineEnd
    const pathD = `M ${sx} ${sy} L ${bx} ${by} L ${ex} ${ey}`

    return (
      <g key={region.id}>
        <path
          data-connector-path
          pathLength={100}
          d={pathD}
          fill="none"
          stroke={region.accentHex}
          strokeOpacity={isHighlighted ? 0.95 : 0.44}
          strokeWidth={isHighlighted ? 0.38 : 0.22}
          strokeDasharray="100"
          className="transition-all duration-200"
        />
        {!reducedMotion && (
          <circle
            r={isHighlighted ? 0.72 : 0.45}
            fill="#FFFFFF"
            fillOpacity={isHighlighted ? 0.95 : 0.75}
          >
            <animateMotion
              dur={isHighlighted ? '1.35s' : `${2.4 + idx * 0.35}s`}
              begin={`${idx * 0.3}s`}
              repeatCount="indefinite"
              path={pathD}
            />
          </circle>
        )}
        <circle
          cx={ex}
          cy={ey}
          r={isHighlighted ? 1.05 : 0.65}
          fill={region.accentHex}
          fillOpacity={isHighlighted ? 1 : 0.78}
          className="transition-all duration-200"
        />
      </g>
    )
  })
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

  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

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
          '[data-connector-path]',
          { strokeDashoffset: 100 },
          {
            strokeDashoffset: 0,
            duration: 0.48,
            stagger: 0.04,
            ease: MOTION_EASING.gsapDraw,
            clearProps: 'strokeDashoffset',
          },
          0.16,
        )
        .fromTo(
          '[data-hero-panel], [data-hero-anim="waveform"]',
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

  const desktopPanelPositions: Record<BrainRegionId, string> = {
    think: 'xl:absolute xl:left-0 xl:top-[9%] xl:z-20 xl:w-[196px]',
    create: 'xl:absolute xl:right-2 xl:min-[1360px]:right-[154px] xl:top-[4%] xl:z-20 xl:w-[196px]',
    build: 'xl:absolute xl:left-1 xl:bottom-[20%] xl:z-20 xl:w-[196px]',
    learn: 'xl:absolute xl:right-2 xl:min-[1360px]:right-[154px] xl:bottom-[19%] xl:z-20 xl:w-[196px]',
    experiment: 'xl:absolute xl:left-[47%] xl:-translate-x-1/2 xl:bottom-[2%] xl:z-20 xl:w-[206px]',
  }

  const highlightedId = hoveredRegion ?? activeRegion ?? scrollStageRegion

  return (
    <section
      id="home"
      ref={experienceRef}
      className="relative bg-black lg:min-h-[430vh]"
    >
      {/* Persistent Sticky Viewport on Desktop (lg+): One single 3D Brain & Synchronized Left Column */}
      <div
        ref={heroEntranceRef}
        className="relative mx-auto max-w-[1380px] px-5 pt-6 pb-8 sm:px-8 sm:pt-10 sm:pb-12 lg:sticky lg:top-[68px] lg:flex lg:h-[calc(100vh-68px)] lg:flex-col lg:justify-center lg:px-10 lg:py-4"
      >
        {/* Left Edge Vertical Scroll Capsule (Hero state only) */}
        {!inStoryMode && (
          <div className="hidden min-[1340px]:flex absolute -left-2 bottom-20 z-30 flex-col items-center gap-3">
            <button
              type="button"
              onClick={() => jumpToScrollStage('think')}
              aria-label="Scroll to 5-stage neural mind exploration"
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

        <div className="grid w-full grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-6">
          {/* LEFT COLUMN: Switches cleanly between Hero Introduction and 5-Stage Neural Story Panel */}
          <div className="relative z-20 lg:col-span-5 xl:pl-5">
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

          {/* RIGHT COLUMN: ONE Persistent 3D Interactive Neural Brain Stage */}
          <div className="relative lg:col-span-7">
            <div
              className="relative h-[300px] w-full sm:h-[390px] lg:h-[520px] xl:h-[560px]"
              aria-label="Interactive 3D Neural Human Brain Visualization — scroll to explore stages or click regions directly"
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

              {/* Hero Overlay Connectors + Panels (fade out seamlessly when scrolling into 5 stages) */}
              <div
                className={`pointer-events-none transition-opacity duration-300 ${
                  inStoryMode ? 'opacity-0' : 'opacity-100'
                }`}
              >
                <svg
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="hidden min-[1360px]:block absolute inset-0 z-10 h-full w-full"
                >
                  {renderConnectorLayer(BRAIN_REGIONS, highlightedId, prefersReduced, false)}
                </svg>

                <svg
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="hidden xl:block min-[1360px]:hidden absolute inset-0 z-10 h-full w-full"
                >
                  {renderConnectorLayer(BRAIN_REGIONS, highlightedId, prefersReduced, true)}
                </svg>

                <div className={inStoryMode ? 'hidden' : 'hidden xl:contents pointer-events-auto'}>
                  {BRAIN_REGIONS.map((region) => (
                    <FloatingRegionButton
                      key={region.id}
                      region={region}
                      isActive={activeRegion === region.id}
                      isHovered={hoveredRegion === region.id}
                      onHover={onHoverRegion}
                      onSelect={onSelectRegion}
                      className={`${desktopPanelPositions[region.id]} pointer-events-auto`}
                      dataHeroPanel
                    />
                  ))}
                </div>

                {/* Low-Weight Waveform Telemetry Micro-Panel */}
                <div
                  data-hero-anim="waveform"
                  aria-hidden="true"
                  className="hidden min-[1360px]:flex neural-glass-panel absolute right-0 top-[27%] z-10 w-[138px] flex-col rounded-xl p-3 opacity-90"
                >
                  <svg viewBox="0 0 116 28" className="h-7 w-full">
                    <path
                      d="M0 15 H18 L24 9 L29 21 L36 4 L43 24 L49 11 L56 17 L64 6 L72 22 L79 13 L86 16 L94 11 L101 18 L116 15"
                      fill="none"
                      stroke="#67C3FF"
                      strokeOpacity="0.82"
                      strokeWidth="1.25"
                    />
                    {!prefersReduced && (
                      <circle r="1.8" fill="#FFFFFF" fillOpacity="0.9">
                        <animateMotion
                          dur="3.2s"
                          repeatCount="indefinite"
                          path="M0 15 H18 L24 9 L29 21 L36 4 L43 24 L49 11 L56 17 L64 6 L72 22 L79 13 L86 16 L94 11 L101 18 L116 15"
                        />
                      </circle>
                    )}
                  </svg>
                  <div className="mt-1.5 text-[11px] font-medium leading-tight text-[#DCE6F5]">
                    A Mind
                    <br />
                    of Possibilities.
                  </div>
                  <div className="mt-2 h-[2px] w-full overflow-hidden rounded-full bg-white/[0.08]">
                    <div className="h-full w-1/3 rounded-full bg-[#387BFF]" />
                  </div>
                </div>
              </div>
            </div>

            {/* Responsive Tap Region Controls (< XL breakpoints) */}
            <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:grid-cols-3 xl:hidden">
              {BRAIN_REGIONS.map((region) => (
                <FloatingRegionButton
                  key={region.id}
                  region={region}
                  isActive={activeRegion === region.id}
                  isHovered={hoveredRegion === region.id}
                  onHover={onHoverRegion}
                  onSelect={onSelectRegion}
                  className="min-h-[54px] w-full"
                />
              ))}
            </div>
          </div>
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
