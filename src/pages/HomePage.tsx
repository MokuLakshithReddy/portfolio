import React, { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { Layout } from '../components/Layout'
import { HeroNeuralSection } from '../components/HeroNeuralSection'
import { ExploreMindSection } from '../components/ExploreMindSection'
import { SectionHeading } from '../components/SectionHeading'
import { ProjectCard } from '../components/ProjectCard'
import { EngineeringApproachSection } from '../components/EngineeringApproachSection'
import { LabCard } from '../components/LabCard'
import { NotesSection } from '../components/NotesSection'
import { ScrollReveal } from '../components/MotionSystem'
import type { BrainRegionId } from '../data/brainRegions'
import type { ProjectedBrainBlueprint } from '../components/neural/brainNetworkBuilder'
import { flagshipProjects } from '../data/projects'
import { labExperiments } from '../data/lab'
import { updatePageMetadata } from '../utils/seo'

export const HomePage: React.FC = () => {
  const [activeRegion, setActiveRegion] = useState<BrainRegionId | null>(null)
  const [hoveredRegion, setHoveredRegion] = useState<BrainRegionId | null>(null)
  const [blueprint, setBlueprint] = useState<ProjectedBrainBlueprint | null>(null)
  const scrollProgressRef = useRef<number>(0)

  useEffect(() => {
    updatePageMetadata({
      title: 'Lakshith Reddy — The Mind of a Builder | Interactive Neural Portfolio',
      description:
        'I turn ambitious ideas into working products. Interactive 3D neural portfolio spanning AI software, developer tooling, compiler research, and hardware experiments.',
      canonicalPath: '/',
    })
  }, [])

  return (
    <Layout>
      {/* SECTION B — MAIN INTERACTIVE NEURAL BRAIN HERO */}
      <HeroNeuralSection
        activeRegion={activeRegion}
        hoveredRegion={hoveredRegion}
        scrollProgressRef={scrollProgressRef}
        onHoverRegion={setHoveredRegion}
        onSelectRegion={setActiveRegion}
        onBlueprintReady={setBlueprint}
      />

      {/* PART 9 & 10 — EXPLORE MY MIND: THREE DIMENSIONS. ONE MIND. */}
      <ExploreMindSection blueprint={blueprint} scrollProgressRef={scrollProgressRef} />

      {/* SECTION 3 — SELECTED WORK */}
      <section id="selected-work" className="border-t border-white/[0.08] bg-black py-20 sm:py-24">
        <ScrollReveal className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12" amount={0.05}>
          <SectionHeading
            eyebrow="01 // Selected Work"
            title="Building beyond the ordinary."
            description="Three flagship engineering builds spanning desktop AI assistance, developer security tooling, and machine-native language runtime design."
            action={
              <Link
                to="/work"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.18] bg-[#080C14] px-4 py-2 font-mono-tech text-[12px] font-medium text-[#F4F7FC] transition-colors hover:border-[#387BFF] hover:text-[#67C3FF] no-underline"
              >
                <span>View All Work</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            }
          />

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {flagshipProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* SECTION 4 — ENGINEERING APPROACH */}
      <EngineeringApproachSection />

      {/* SECTION 5 — THE ENGINEERING LAB */}
      <section id="lab" className="border-t border-white/[0.08] bg-black py-20 sm:py-24">
        <ScrollReveal className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12" amount={0.05}>
          <SectionHeading
            eyebrow="03 // The Engineering Lab"
            title="Curiosity doesn't stop at software."
            description="Hands-on experiments across low-light optics, mobile-controlled robotics, real-time computer vision, and Physical AI simulation—presented with honest prototype status."
            action={
              <Link
                to="/lab"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.18] bg-[#080C14] px-4 py-2 font-mono-tech text-[12px] font-medium text-[#F4F7FC] transition-colors hover:border-[#387BFF] hover:text-[#67C3FF] no-underline"
              >
                <span>Explore The Lab</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            }
          />

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {labExperiments.map((experiment) => (
              <LabCard key={experiment.slug} experiment={experiment} />
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* SECTION 6 — BUILD NOTES */}
      <NotesSection />

      {/* SECTION 7 — PERSONAL PHILOSOPHY */}
      <section className="border-t border-white/[0.08] bg-black neural-backdrop py-20 sm:py-28">
        <ScrollReveal className="mx-auto max-w-5xl px-5 text-center sm:px-8 lg:px-12" amount={0.1}>
          <div className="mb-4 font-mono-tech text-[12px] font-semibold uppercase tracking-[0.2em] text-[#67C3FF]">
            05 // Personal Philosophy
          </div>

          <h2 className="font-display text-[36px] font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-[52px] lg:text-[60px]">
            Think disruptive.
            <br />
            <span className="bg-gradient-to-r from-[#67C3FF] via-[#387BFF] to-[#A78BFA] bg-clip-text text-transparent">
              Build relentlessly.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-[15.5px] leading-relaxed text-[#AAB5C4] sm:text-[17px]">
            Ideas matter when they survive contact with real systems, real edge cases, and real users. Every build is an opportunity to bridge ambitious product thinking with disciplined engineering.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-white px-6 py-3 font-mono-tech text-[12.5px] font-semibold uppercase tracking-wider text-[#05070B] transition-colors hover:bg-[#E7F1FF] no-underline"
            >
              <span>Start a Conversation</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/about"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-white/[0.22] bg-[#080C14] px-6 py-3 font-mono-tech text-[12.5px] font-semibold uppercase tracking-wider text-[#F4F7FC] transition-colors hover:border-[#387BFF] hover:text-[#67C3FF] no-underline"
            >
              <span>About Lakshith</span>
            </Link>
          </div>
        </ScrollReveal>
      </section>
    </Layout>
  )
}
