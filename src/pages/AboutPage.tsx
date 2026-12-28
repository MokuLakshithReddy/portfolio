import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, GraduationCap, Briefcase, GitPullRequest, Trophy, Database } from 'lucide-react'
import { Layout } from '../components/Layout'
import { GitHubContributions } from '../components/GitHubContributions'
import {
  experiences,
  identityPillars,
  openSourceActivity,
  personalBrand,
  verifiedSkills,
} from '../data/profile'
import { updatePageMetadata } from '../utils/seo'

export const AboutPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    updatePageMetadata({
      title: 'About — Lakshith Reddy',
      description:
        'AI & ML undergraduate at Malla Reddy Vishwavidyapeeth (2029), product builder, systems engineer, and open-source contributor.',
      canonicalPath: '/about',
    })
  }, [])

  return (
    <Layout>
      {/* Header & Personal Story */}
      <section className="border-b border-white/[0.08] bg-black neural-backdrop py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="mb-3 flex items-center gap-2.5 font-mono-tech text-[12px] font-semibold uppercase tracking-[0.14em] text-[#56A5FF]">
            <span className="h-[1px] w-5 bg-[#387BFF]" aria-hidden="true" />
            <span>About</span>
          </div>
          <h1 className="max-w-3xl font-display text-[36px] font-bold leading-[1.08] tracking-[-0.03em] text-[#F1F3F6] sm:text-[50px]">
            Building useful technology from first principles.
          </h1>
          <p className="mt-5 max-w-3xl text-[16.5px] leading-[1.75] text-[#AAB5C4]">
            I&apos;m Lakshith Reddy, an undergraduate student pursuing a B.Tech in Artificial Intelligence &amp; Machine Learning at Malla Reddy Vishwavidyapeeth (expected graduation 2029). Across software, developer tools, AI systems, and early hardware prototypes, my goal is straightforward: turn ambitious ideas into working products grounded in honest engineering—and eventually build a technology company around meaningful problems.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={personalBrand.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2463EB] px-5 py-2.5 font-mono-tech text-[12.5px] font-semibold text-white no-underline hover:bg-[#1D5CE0]"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={personalBrand.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#AAB5C4]/20 bg-[#101722] px-5 py-2.5 font-mono-tech text-[12.5px] font-semibold text-[#F1F3F6] no-underline hover:border-[#387BFF]/50"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <Link
              to="/contact"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#AAB5C4]/20 bg-[#101722] px-5 py-2.5 font-mono-tech text-[12.5px] font-semibold text-[#56A5FF] no-underline hover:border-[#387BFF]/50"
            >
              <span>Get in Touch</span>
            </Link>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-20 px-5 py-16 sm:px-8 lg:px-12">
        {/* Three Identities */}
        <section>
          <h2 className="mb-8 font-mono-tech text-[12px] font-semibold uppercase tracking-[0.14em] text-[#56A5FF]">
            01 // How I Operate
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {identityPillars.map((pillar) => (
              <div key={pillar.number} className="rounded-xl border border-[#AAB5C4]/14 bg-[#171E29] p-6">
                <div className="font-mono-tech text-[12px] font-bold text-[#56A5FF]">
                  {pillar.number} // {pillar.title.toUpperCase()}
                </div>
                <h3 className="mt-2 font-display text-[22px] font-bold text-[#F1F3F6]">{pillar.title}</h3>
                <p className="mt-3 text-[14.5px] leading-relaxed text-[#AAB5C4]">{pillar.summary}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Education & Experience */}
        <section className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="mb-5 flex items-center gap-2 font-mono-tech text-[12px] font-semibold uppercase tracking-[0.14em] text-[#56A5FF]">
              <GraduationCap className="h-4 w-4" aria-hidden="true" />
              <span>02 // Education</span>
            </h2>
            <div className="rounded-xl border border-[#AAB5C4]/14 bg-[#171E29] p-6">
              <span className="inline-block rounded border border-[#387BFF]/35 bg-[#387BFF]/10 px-2.5 py-0.5 font-mono-tech text-[11px] text-[#56A5FF]">
                Expected Graduation: {personalBrand.education.expectedGraduation}
              </span>
              <h3 className="mt-4 font-display text-[20px] font-bold text-[#F1F3F6]">
                {personalBrand.education.degree}
              </h3>
              <div className="mt-1 font-mono-tech text-[13px] text-[#56A5FF]">
                {personalBrand.education.institution}
              </div>
              <p className="mt-4 text-[14px] leading-relaxed text-[#AAB5C4]">
                {personalBrand.education.focus}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <h2 className="mb-5 flex items-center gap-2 font-mono-tech text-[12px] font-semibold uppercase tracking-[0.14em] text-[#56A5FF]">
              <Briefcase className="h-4 w-4" aria-hidden="true" />
              <span>03 // Selected Experience</span>
            </h2>
            <div className="space-y-4">
              {experiences.map((exp) => (
                <div key={`${exp.role}-${exp.organization}`} className="rounded-xl border border-[#AAB5C4]/14 bg-[#171E29] p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="font-display text-[18px] font-bold text-[#F1F3F6]">{exp.role}</h3>
                      <div className="font-mono-tech text-[12.5px] text-[#56A5FF]">{exp.organization}</div>
                    </div>
                    <span className="rounded border border-[#AAB5C4]/14 bg-[#101722] px-2.5 py-1 font-mono-tech text-[11px] text-[#AAB5C4]">
                      {exp.period}
                    </span>
                  </div>
                  <ul className="mt-3.5 space-y-2 text-[14px] text-[#AAB5C4]">
                    {exp.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <span className="text-[#387BFF]" aria-hidden="true">›</span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Verified Skills */}
        <section>
          <h2 className="mb-6 font-mono-tech text-[12px] font-semibold uppercase tracking-[0.14em] text-[#56A5FF]">
            04 // Technical Foundations
          </h2>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {verifiedSkills.map((group) => (
              <div key={group.title} className="rounded-xl border border-[#AAB5C4]/14 bg-[#171E29] p-6">
                <h3 className="font-display text-[18px] font-bold text-[#F1F3F6]">{group.title}</h3>
                <p className="mt-1 font-mono-tech text-[11.5px] text-[#8D9BAE]">{group.subtitle}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded border border-[#AAB5C4]/12 bg-[#101722] px-2.5 py-1 font-mono-tech text-[11.5px] text-[#AAB5C4]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Open Source & Milestones */}
        <section>
          <h2 className="mb-6 font-mono-tech text-[12px] font-semibold uppercase tracking-[0.14em] text-[#56A5FF]">
            05 // Open-Source Activity &amp; Milestones
          </h2>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="rounded-xl border border-[#AAB5C4]/14 bg-[#171E29] p-6">
              <div className="flex items-center gap-2 font-mono-tech text-[11.5px] font-semibold text-[#56A5FF]">
                <GitPullRequest className="h-4 w-4" aria-hidden="true" />
                <span>Merged Contributions</span>
              </div>
              <h3 className="sr-only">Merged Open-Source Pull Requests</h3>
              <ul className="mt-4 space-y-2.5 text-[13.5px] text-[#AAB5C4]">
                {openSourceActivity.mergedContributions.map((c) => (
                  <li key={c.project} className="rounded-lg border border-[#AAB5C4]/10 bg-[#101722] px-3 py-2">
                    <strong className="text-[#F1F3F6]">{c.project}</strong> — {c.summary}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-[#AAB5C4]/14 bg-[#171E29] p-6">
              <div className="flex items-center gap-2 font-mono-tech text-[11.5px] font-semibold text-amber-300">
                <Trophy className="h-4 w-4" aria-hidden="true" />
                <span>Competition</span>
              </div>
              <h3 className="mt-4 font-display text-[18px] font-bold text-[#F1F3F6]">
                {openSourceActivity.hackathon.title}
              </h3>
              <p className="mt-2.5 text-[14px] leading-relaxed text-[#AAB5C4]">
                {openSourceActivity.hackathon.detail}
              </p>
            </div>

            <div className="rounded-xl border border-[#AAB5C4]/14 bg-[#171E29] p-6">
              <div className="flex items-center gap-2 font-mono-tech text-[11.5px] font-semibold text-[#56A5FF]">
                <Database className="h-4 w-4" aria-hidden="true" />
                <span>Reference Corpus</span>
              </div>
              <h3 className="mt-4 font-display text-[18px] font-bold text-[#F1F3F6]">
                {openSourceActivity.xerjCorpus.title}
              </h3>
              <p className="mt-2.5 text-[14px] leading-relaxed text-[#AAB5C4]">
                {openSourceActivity.xerjCorpus.detail}
              </p>
              <a
                href={openSourceActivity.xerjCorpus.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 font-mono-tech text-[12px] font-semibold text-[#56A5FF] hover:text-[#F1F3F6]"
              >
                <span>View Contributor Profile</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="mt-8">
            <GitHubContributions />
          </div>
        </section>
      </div>
    </Layout>
  )
}
