import React, { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Cpu, AlertTriangle, Compass } from 'lucide-react'
import { Layout } from '../components/Layout'
import { StatusBadge } from '../components/StatusBadge'
import { LabVisual } from '../components/LabVisual'
import { labExperiments } from '../data/lab'
import { updatePageMetadata } from '../utils/seo'

export const LabExperimentPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>()
  const experiment = labExperiments.find((item) => item.slug === slug)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    updatePageMetadata({
      title: experiment
        ? `${experiment.title} — Engineering Lab | Lakshith Reddy`
        : 'Experiment Not Found — Lakshith Reddy',
      description: experiment
        ? experiment.shortDescription
        : 'The requested Engineering Lab experiment could not be found.',
      canonicalPath: slug ? `/lab/${slug}` : '/lab',
    })
  }, [experiment, slug])

  if (!experiment) {
    return (
      <Layout>
        <div className="mx-auto flex max-w-2xl flex-col items-center px-5 py-28 text-center">
          <h1 className="font-display text-[36px] font-bold text-[#F1F3F6]">Experiment Not Found</h1>
          <p className="mt-3 text-[15px] text-[#AAB5C4]">
            The requested Engineering Lab record does not exist.
          </p>
          <Link
            to="/lab"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#2463EB] px-5 py-2.5 text-[14px] font-semibold text-white no-underline hover:bg-[#1D5CE0]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to The Lab</span>
          </Link>
        </div>
      </Layout>
    )
  }

  return (
    <Layout>
      <article className="mx-auto max-w-4xl px-5 py-12 sm:px-8 sm:py-16">
        <Link
          to="/lab"
          className="inline-flex items-center gap-2 font-mono-tech text-[12.5px] font-medium text-[#AAB5C4] transition-colors hover:text-[#56A5FF] no-underline"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to The Engineering Lab</span>
        </Link>

        {/* Header */}
        <header className="mt-8 border-b border-[#AAB5C4]/12 pb-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 font-mono-tech text-[12px] font-semibold uppercase tracking-wider text-[#56A5FF]">
              <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
              LAB // {experiment.number} · {experiment.domain}
            </span>
            <StatusBadge status={experiment.status} />
          </div>

          <h1 className="mt-4 font-display text-[36px] font-bold tracking-[-0.03em] text-[#F1F3F6] sm:text-[48px]">
            {experiment.title}
          </h1>

          <p className="mt-3 text-[16.5px] leading-relaxed text-[#AAB5C4]">
            {experiment.overview}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {experiment.tags.map((tag) => (
              <span
                key={tag}
                className="rounded border border-[#AAB5C4]/14 bg-[#171E29] px-2.5 py-1 font-mono-tech text-[11px] text-[#AAB5C4]"
              >
                {tag}
              </span>
            ))}
          </div>
        </header>

        {/* Honest Blueprint Schematic */}
        <div className="mt-8 overflow-hidden rounded-xl border border-[#387BFF]/25 bg-[#0B0F16] p-4 lab-dot-matrix">
          <div className="mb-2 flex items-center justify-between font-mono-tech text-[10.5px] uppercase tracking-wider text-[#8D9BAE]">
            <span>Experimental System Diagram (Non-Photo Schematic)</span>
            <span className="text-[#56A5FF]">{experiment.status}</span>
          </div>
          <div className="aspect-[380/160] w-full overflow-hidden rounded-lg border border-[#AAB5C4]/10">
            <LabVisual kind={experiment.visualKind} />
          </div>
        </div>

        {/* Details Sections */}
        <div className="mt-10 space-y-8">
          <section className="rounded-xl border border-[#AAB5C4]/14 bg-[#171E29] p-6">
            <h2 className="font-mono-tech text-[12px] font-semibold uppercase tracking-wider text-[#56A5FF]">
              01 // Hypothesis
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#F1F3F6]">
              {experiment.hypothesis}
            </p>
          </section>

          <section className="rounded-xl border border-[#AAB5C4]/14 bg-[#171E29] p-6">
            <h2 className="font-mono-tech text-[12px] font-semibold uppercase tracking-wider text-[#56A5FF]">
              02 // Verified Current Progress
            </h2>
            <ul className="mt-4 space-y-2.5 text-[14.5px] leading-relaxed text-[#AAB5C4]">
              {experiment.currentProgress.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#387BFF]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-xl border border-[#AAB5C4]/14 bg-[#171E29] p-6">
            <h2 className="font-mono-tech text-[12px] font-semibold uppercase tracking-wider text-[#56A5FF]">
              03 // System Pipeline Focus
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {experiment.architectureFocus.map((block, idx) => (
                <div key={block} className="rounded-lg border border-[#AAB5C4]/10 bg-[#101722] px-4 py-3">
                  <div className="font-mono-tech text-[10.5px] text-[#8D9BAE]">STAGE 0{idx + 1}</div>
                  <div className="mt-1 font-display text-[15px] font-semibold text-[#F1F3F6]">{block}</div>
                </div>
              ))}
            </div>
          </section>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <section className="rounded-xl border border-amber-400/25 bg-[#101722] p-6">
              <div className="flex items-center gap-2 font-mono-tech text-[12px] font-semibold uppercase tracking-wider text-amber-300">
                <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                <span>04 // Constraints &amp; Unknowns</span>
              </div>
              <ul className="mt-3.5 space-y-2.5 text-[14px] leading-relaxed text-[#AAB5C4]">
                {experiment.constraints.map((c) => (
                  <li key={c} className="flex items-start gap-2">
                    <span className="text-amber-300">•</span>
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-xl border border-[#387BFF]/25 bg-[#101722] p-6">
              <div className="flex items-center gap-2 font-mono-tech text-[12px] font-semibold uppercase tracking-wider text-[#56A5FF]">
                <Compass className="h-4 w-4" aria-hidden="true" />
                <span>05 // Next Exploration Steps</span>
              </div>
              <ul className="mt-3.5 space-y-2.5 text-[14px] leading-relaxed text-[#AAB5C4]">
                {experiment.nextSteps.map((step) => (
                  <li key={step} className="flex items-start gap-2">
                    <span className="text-[#56A5FF]">→</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </article>
    </Layout>
  )
}
