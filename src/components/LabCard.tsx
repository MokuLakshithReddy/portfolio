import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Cpu } from 'lucide-react'
import type { LabExperiment } from '../data/lab'
import { StatusBadge } from './StatusBadge'
import { LabVisual } from './LabVisual'
import { InteractiveTiltCard } from './MotionSystem'

export const LabCard: React.FC<{ experiment: LabExperiment }> = ({ experiment }) => {
  return (
    <InteractiveTiltCard
      accentRgba="rgba(103, 195, 255, 0.14)"
      className="h-full rounded-xl"
    >
      <article className="group flex h-full flex-col justify-between rounded-xl border border-[#387BFF]/22 bg-[#060911] p-5 sm:p-6 lab-dot-matrix transition-colors duration-200 hover:border-[#67C3FF]/55 hover:shadow-[0_18px_42px_rgba(0,0,0,0.75)]">
        <div>
          <div className="mb-3.5 flex min-h-[46px] flex-wrap items-start justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[#67C3FF]">
              <Cpu className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
              <span>LAB // {experiment.number} · {experiment.domain}</span>
            </span>
            <StatusBadge status={experiment.status} className="shrink-0 whitespace-nowrap !text-[10px] !px-2 !py-0.5" />
          </div>

          {/* Distinct Hardware Schematic Frame with Depth Parallax */}
          <Link
            to={`/lab/${experiment.slug}`}
            className="mb-4 block overflow-hidden rounded-lg border border-[#387BFF]/22 bg-black/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#67C3FF]"
            aria-label={`Inspect ${experiment.title} experiment`}
          >
            <div className="aspect-[380/160] w-full transition-transform duration-300 ease-out group-hover:scale-[1.03]">
              <LabVisual kind={experiment.visualKind} />
            </div>
          </Link>

          <h3 className="font-display text-[21px] font-bold tracking-tight text-white group-hover:text-[#67C3FF] transition-colors">
            <Link to={`/lab/${experiment.slug}`} className="no-underline text-inherit">
              {experiment.title}
            </Link>
          </h3>

          <p className="mt-2 text-[14px] leading-relaxed text-[#AAB5C4]">
            {experiment.shortDescription}
          </p>

          {/* Honest Current Progress Preview */}
          <div className="mt-4 rounded-lg border border-white/[0.08] bg-black/85 p-3">
            <div className="font-mono-tech text-[10.5px] font-semibold uppercase tracking-wider text-[#8D9BAE]">
              Current Progress
            </div>
            <p className="mt-1 text-[13px] leading-snug text-[#AAB5C4]">
              {experiment.currentProgress[0]}
            </p>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-white/[0.08] pt-3.5">
          <span className="font-mono-tech text-[11px] text-[#8D9BAE]">
            {experiment.tags.slice(0, 2).join(' · ')}
          </span>
          <Link
            to={`/lab/${experiment.slug}`}
            className="inline-flex items-center gap-1 font-mono-tech text-[12px] font-semibold text-[#67C3FF] transition-colors hover:text-white"
          >
            <span>Inspect Experiment</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </Link>
        </div>
      </article>
    </InteractiveTiltCard>
  )
}
