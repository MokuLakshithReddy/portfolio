import React, { useEffect } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, ChevronLeft, ChevronRight, Globe, Lock } from 'lucide-react'
import { Layout } from '../components/Layout'
import { SecretLeakWorkflow } from '../components/SecretLeakWorkflow'
import { CaseStudyHeader } from '../components/case-study/CaseStudyHeader'
import { CaseStudySpecSection } from '../components/case-study/CaseStudySpecSection'
import {
  CaseStudyCoreSections,
  CaseStudyValidationAndRisks,
} from '../components/case-study/CaseStudySections'
import { getProjectBySlug, projects } from '../data/projects'
import { updatePageMetadata } from '../utils/seo'

export const CaseStudyPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>()
  const navigate = useNavigate()
  const project = getProjectBySlug(slug)

  const currentIndex = project ? projects.findIndex((p) => p.slug === project.slug) : -1
  const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : null
  const nextProject =
    currentIndex >= 0 && currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    updatePageMetadata({
      title: project ? `${project.title} — Lakshith Reddy` : 'Case Study Not Found — Lakshith Reddy',
      description: project
        ? project.subtitle.slice(0, 155)
        : 'The requested engineering case study could not be found.',
      canonicalPath: project ? `/projects/${project.slug}` : '/work',
    })
  }, [project])

  if (!project) {
    return (
      <Layout>
        <div className="mx-auto flex max-w-2xl flex-col items-center px-5 py-28 text-center">
          <h1 className="font-display text-[38px] font-bold text-[#F1F3F6]">Case Study Not Found</h1>
          <p className="mt-3 text-[15px] text-[#AAB5C4]">
            The requested project engineering case study could not be located.
          </p>
          <Link
            to="/work"
            className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2463EB] px-5 py-2.5 text-[14px] font-semibold text-white no-underline hover:bg-[#1D5CE0]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Return to Work</span>
          </Link>
        </div>
      </Layout>
    )
  }

  return (
    <Layout>
      <div className="border-b border-white/[0.08] bg-[#05080F]/90">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-5 py-3.5 sm:px-8">
          <div className="flex items-center gap-2.5 font-mono-tech text-[12px]">
            <Link to="/work" className="inline-flex items-center gap-1.5 text-[#AAB5C4] hover:text-[#56A5FF] no-underline">
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>All Work</span>
            </Link>
            <span className="text-[#8D9BAE]" aria-hidden="true">/</span>
            <span className="text-[#F1F3F6]">
              {project.number} · {project.title}
            </span>
          </div>

          <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11.5px] text-[#AAB5C4]">
            {project.sourceVisibility === 'Public Repository' ? (
              <>
                <Globe className="h-3.5 w-3.5 text-[#56A5FF]" aria-hidden="true" />
                Public Repository
              </>
            ) : (
              <>
                <Lock className="h-3.5 w-3.5 text-[#8D9BAE]" aria-hidden="true" />
                {project.sourceVisibility}
              </>
            )}
          </span>
        </div>
      </div>

      <article className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
        <CaseStudyHeader project={project} />

        <div className="mt-12 space-y-14">
          <section>
            <h2 className="font-mono-tech text-[12px] font-semibold uppercase tracking-[0.14em] text-[#56A5FF]">
              02 // The Problem
            </h2>
            <div className="mt-4 rounded-xl border border-[#AAB5C4]/14 bg-[#171E29] p-6 sm:p-8">
              <p className="text-[15.5px] leading-relaxed text-[#F1F3F6]">{project.problem.overview}</p>
              <ul className="mt-5 space-y-2.5 text-[14.5px] text-[#AAB5C4]">
                {project.problem.frictionPoints.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#387BFF]" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 border-l-2 border-[#387BFF] bg-[#101722] px-4 py-3 text-[14px] text-[#AAB5C4]">
                <span className="font-mono-tech text-[11px] font-semibold uppercase text-[#56A5FF]">Core Insight: </span>
                {project.problem.coreInsight}
              </div>
            </div>
          </section>

          <section>
            <h2 className="font-mono-tech text-[12px] font-semibold uppercase tracking-[0.14em] text-[#56A5FF]">
              03 // The Idea
            </h2>
            <div className="mt-4 rounded-xl border border-[#AAB5C4]/14 bg-[#171E29] p-6 sm:p-8">
              <p className="text-[15.5px] leading-relaxed text-[#F1F3F6]">{project.idea.summary}</p>
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {project.idea.principles.map((p, idx) => (
                  <div key={p} className="rounded-lg border border-[#AAB5C4]/10 bg-[#101722] p-4">
                    <div className="font-mono-tech text-[11px] font-semibold text-[#56A5FF]">
                      PRINCIPLE 0{idx + 1}
                    </div>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#AAB5C4]">{p}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {project.slug === 'secret-leak-detector' && (
            <section>
              <h2 className="mb-4 font-mono-tech text-[12px] font-semibold uppercase tracking-[0.14em] text-[#56A5FF]">
                Core Workflow // DETECT → PROVE → TRACE → FIX → RESCAN
              </h2>
              <SecretLeakWorkflow />
            </section>
          )}

          {project.codeExamples && project.codeExamples.length > 0 && (
            <CaseStudySpecSection
              codeExamples={project.codeExamples}
              capabilityLedger={project.capabilityLedger}
            />
          )}

          <CaseStudyCoreSections project={project} />
          <CaseStudyValidationAndRisks project={project} />
        </div>

        <nav aria-label="Case study pagination" className="mt-14 flex flex-col justify-between gap-4 border-t border-[#AAB5C4]/12 pt-8 sm:flex-row">
          {prevProject ? (
            <button
              type="button"
              onClick={() => navigate(`/projects/${prevProject.slug}`)}
              className="flex min-h-[44px] items-center gap-3 rounded-xl border border-[#AAB5C4]/14 bg-[#171E29] px-5 py-3.5 text-left transition-colors hover:border-[#387BFF]/50 cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4 text-[#56A5FF]" aria-hidden="true" />
              <div>
                <div className="font-mono-tech text-[10.5px] text-[#8D9BAE]">Previous Case Study</div>
                <div className="font-display text-[15px] font-bold text-[#F1F3F6]">{prevProject.title}</div>
              </div>
            </button>
          ) : (
            <div />
          )}

          {nextProject && (
            <button
              type="button"
              onClick={() => navigate(`/projects/${nextProject.slug}`)}
              className="flex min-h-[44px] items-center justify-end gap-3 rounded-xl border border-[#AAB5C4]/14 bg-[#171E29] px-5 py-3.5 text-right transition-colors hover:border-[#387BFF]/50 cursor-pointer"
            >
              <div>
                <div className="font-mono-tech text-[10.5px] text-[#8D9BAE]">Next Case Study</div>
                <div className="font-display text-[15px] font-bold text-[#F1F3F6]">{nextProject.title}</div>
              </div>
              <ChevronRight className="h-4 w-4 text-[#56A5FF]" aria-hidden="true" />
            </button>
          )}
        </nav>
      </article>
    </Layout>
  )
}
