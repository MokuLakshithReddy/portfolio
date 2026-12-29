import React from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { SCROLL_STAGES, type BrainRegionId } from '../data/brainRegions'
import { MOTION_EASING } from '../data/motionTokens'

interface NeuralStoryPanelProps {
  activeStageId: BrainRegionId
  onJumpStage: (id: BrainRegionId) => void
}

export const NeuralStoryPanel: React.FC<NeuralStoryPanelProps> = ({
  activeStageId,
  onJumpStage,
}) => {
  const prefersReduced = useReducedMotion()
  const stage = SCROLL_STAGES.find((s) => s.id === activeStageId) ?? SCROLL_STAGES[0]

  const phaseBanner =
    stage.id === 'think'
      ? 'PHASE 01 · THINK. BUILD. CREATE.'
      : stage.id === 'build'
        ? 'PHASE 02 · Ideas become systems.'
        : stage.id === 'create' || stage.id === 'learn'
          ? 'PHASE 03 · Different sides of one mind.'
          : 'PHASE 04 · Every idea leaves a signal.'

  return (
    <div className="flex flex-col justify-center">
      {/* 5-Stage Progress Navigation Pills */}
      <div
        role="tablist"
        aria-label="Cinematic brain exploration stages"
        className="mb-6 flex flex-wrap items-center gap-1.5"
      >
        {SCROLL_STAGES.map((s) => {
          const isCurrent = s.id === stage.id
          return (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={isCurrent}
              onClick={() => onJumpStage(s.id)}
              className={`rounded-full border px-3 py-1 font-mono-tech text-[10.5px] font-semibold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                isCurrent
                  ? 'border-[#67C3FF]/70 bg-black text-white shadow-[0_0_16px_rgba(56,123,255,0.28)]'
                  : 'border-white/[0.12] bg-black/80 text-[#77869A] hover:border-white/30 hover:text-[#AAB5C4]'
              }`}
            >
              <span style={{ color: isCurrent ? s.accentHex : undefined }}>{s.index}</span>{' '}
              <span>{s.id.toUpperCase()}</span>
            </button>
          )
        })}
      </div>

      {/* Synchronized Stage Story Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={stage.id}
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: 0.28, ease: MOTION_EASING.entrance }}
          className="neural-glass-panel rounded-2xl p-6 sm:p-7"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2 font-mono-tech text-[11.5px] font-semibold uppercase tracking-[0.16em]">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: stage.accentHex }}
                aria-hidden="true"
              />
              <span style={{ color: stage.accentHex }}>{stage.stageLabel}</span>
            </div>
            <span className="font-mono-tech text-[10.5px] uppercase tracking-wider text-[#8D9BAE]">
              {stage.categoryLabel}
            </span>
          </div>

          <div className="mt-2 font-mono-tech text-[10.5px] uppercase tracking-[0.14em] text-[#77869A]">
            {phaseBanner}
          </div>

          <h2 className="mt-3.5 font-display text-[28px] font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-[34px]">
            {stage.headline}
          </h2>

          <p className="mt-2 font-mono-tech text-[12px] text-[#67C3FF]">{stage.tagline}</p>

          <p className="mt-3.5 text-[14.5px] leading-relaxed text-[#AAB5C4]">
            {stage.summary}
          </p>

          <ul className="mt-4 space-y-2 text-[13.5px] text-[#D7E0EE]">
            {stage.points.map((pt) => (
              <li key={pt} className="flex items-start gap-2.5">
                <span
                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                  style={{ backgroundColor: stage.accentHex }}
                  aria-hidden="true"
                />
                <span>{pt}</span>
              </li>
            ))}
          </ul>

          {stage.metaphorNote && (
            <p className="mt-3.5 font-mono-tech text-[10.5px] text-[#77869A]">
              {stage.metaphorNote}
            </p>
          )}

          <div className="mt-5 flex flex-wrap gap-2 border-t border-white/[0.08] pt-4">
            {stage.featuredItems.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                className="inline-flex min-h-[38px] items-center gap-2 rounded-full border border-white/[0.14] bg-black px-3.5 py-1.5 font-mono-tech text-[11.5px] text-[#F4F7FC] transition-colors hover:border-[#67C3FF] hover:text-white no-underline"
              >
                <span>{item.label}</span>
                {item.note && <span className="text-[#77869A]">· {item.note}</span>}
                <ArrowUpRight className="h-3.5 w-3.5 text-[#67C3FF]" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
