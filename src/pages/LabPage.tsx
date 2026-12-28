import React, { useEffect } from 'react'
import { Layout } from '../components/Layout'
import { LabCard } from '../components/LabCard'
import { labExperiments } from '../data/lab'
import { updatePageMetadata } from '../utils/seo'

export const LabPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    updatePageMetadata({
      title: 'The Engineering Lab — Lakshith Reddy',
      description:
        'Hands-on exploration beyond software: NightSight smart visor, mobile-controlled robotics, Smart Object Detection, and Physical AI.',
      canonicalPath: '/lab',
    })
  }, [])

  return (
    <Layout>
      <section className="border-b border-white/[0.08] bg-black neural-backdrop py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="mb-3 flex items-center gap-2.5 font-mono-tech text-[12px] font-semibold uppercase tracking-[0.14em] text-[#56A5FF]">
            <span className="h-[1px] w-5 bg-[#387BFF]" aria-hidden="true" />
            <span>The Engineering Lab</span>
          </div>
          <h1 className="max-w-3xl font-display text-[36px] font-bold leading-[1.08] tracking-[-0.03em] text-[#F1F3F6] sm:text-[50px]">
            Experiments, prototypes and what I&apos;m exploring.
          </h1>
          <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-[#AAB5C4]">
            Hands-on exploration beyond regular software development. A space for hardware, robotics, computer vision and new ideas.
          </p>

          {/* Status Legend */}
          <div className="mt-8 flex flex-wrap items-center gap-3 rounded-lg border border-[#387BFF]/20 bg-[#101722]/90 px-4 py-3 font-mono-tech text-[11.5px] text-[#AAB5C4]">
            <span className="font-semibold text-[#F1F3F6]">Status Honesty Policy:</span>
            <span>Early concepts are marked Exploring or Prototype — never presented as shipped products.</span>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {labExperiments.map((experiment) => (
              <LabCard key={experiment.slug} experiment={experiment} />
            ))}
          </div>
        </div>
      </section>
    </Layout>
  )
}
