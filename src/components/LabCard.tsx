import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Cpu } from 'lucide-react'
import type { LabExperiment } from '../data/lab'
import { StatusBadge } from './StatusBadge'
import { LabVisual } from './LabVisual'

export const LabCard: React.FC<{ experiment: LabExperiment }> = ({ experiment }) => {
  return (
    <article className="group flex flex-col justify-between rounded-xl border border-[#387BFF]/22 bg-[#060911] p-5 sm:p-6 lab-dot-matrix transition-all duration-200 hover:-translate-y-1 hover:border-[#67C3FF]/55 hover:shadow-[0_16px_38px_rgba(0,0,0,0.65)]">
      <div>
        <div className="mb-3.5 flex min-h-[46px] flex-wrap items-start justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[#56A5FF]">
            <Cpu className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>LAB // {experiment.number} · {experiment.domain}</span>
          </span>
          <StatusBadge status={experiment.status} className="shrink-0 whitespace-nowrap !text-[10px] !px-2 !py-0.5" />
        </div>

        {/* Distinct Hardware Schematic Frame */}
        <Link
          to={`/lab/${experiment.slug}`}
          className="mb-4 block overflow-hidden rounded-lg border border-[#387BFF]/20 bg-[#0B0F16]"
          aria-label={`Inspect ${experiment.title} experiment`}
        >
          <div className="aspect-[380/160] w-full transition-transform duration-300 group-hover:scale-[1.02]">
            <LabVisual kind={experiment.visualKind} />
          </div>
        </Link>

        <h3 className="font-display text-[21px] font-bold tracking-tight text-[#F1F3F6] group-hover:text-[#56A5FF] transition-colors">
          <Link to={`/lab/${experiment.slug}`} className="no-underline text-inherit">
            {experiment.title}
          </Link>
        </h3>

        <p className="mt-2 text-[14px] leading-relaxed text-[#AAB5C4]">
          {experiment.shortDescription}
        </p>

        {/* Honest Current Progress Preview */}
        <div className="mt-4 rounded-lg border border-[#AAB5C4]/10 bg-[#0B0F16]/85 p-3">
          <div className="font-mono-tech text-[10.5px] font-semibold uppercase tracking-wider text-[#8D9BAE]">
            Current Progress
          </div>
          <p className="mt-1 text-[13px] leading-snug text-[#AAB5C4]">
            {experiment.currentProgress[0]}
          </p>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-[#AAB5C4]/10 pt-3.5">
        <span className="font-mono-tech text-[11px] text-[#8D9BAE]">
          {experiment.tags.slice(0, 2).join(' · ')}
        </span>
        <Link
          to={`/lab/${experiment.slug}`}
          className="inline-flex items-center gap-1 font-mono-tech text-[12px] font-semibold text-[#56A5FF] transition-colors hover:text-[#F1F3F6]"
        >
          <span>Inspect Experiment</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  )
}
