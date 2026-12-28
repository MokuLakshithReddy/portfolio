import React from 'react'
import { ExternalLink } from 'lucide-react'
import type { ProjectCaseStudy } from '../../data/projects'
import { StatusBadge } from '../StatusBadge'
import { ProjectVisual } from '../ProjectVisual'

export const CaseStudyHeader: React.FC<{ project: ProjectCaseStudy }> = ({ project }) => {
  return (
    <header className="border-b border-[#AAB5C4]/12 pb-10">
      <div className="flex flex-wrap items-center gap-2.5">
        <span className="font-mono-tech text-[11.5px] font-semibold uppercase tracking-wider text-[#56A5FF]">
          01 // Project Introduction · {project.categoryLabel}
        </span>
        <StatusBadge status={project.status} />
      </div>

      <h1 className="mt-4 font-display text-[36px] font-bold leading-[1.08] tracking-[-0.03em] text-[#F1F3F6] sm:text-[50px]">
        {project.title}
      </h1>

      <p className="mt-4 max-w-3xl text-[17px] leading-relaxed text-[#AAB5C4]">
        {project.subtitle}
      </p>

      <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Role', value: project.metadata.role },
          { label: 'Runtime', value: project.metadata.runtime },
          { label: 'Platform', value: project.metadata.platform },
          { label: 'Distribution', value: project.metadata.distribution },
        ].map((meta) => (
          <div key={meta.label} className="rounded-lg border border-white/[0.08] bg-[#070B13] p-3.5 transition-colors hover:border-[#387BFF]/35">
            <div className="font-mono-tech text-[10.5px] uppercase tracking-wider text-[#8D9BAE]">
              {meta.label}
            </div>
            <div className="mt-1 text-[13px] font-medium text-[#F4F7FC]">{meta.value}</div>
          </div>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded border border-white/[0.09] bg-[#070B13] px-2.5 py-1 font-mono-tech text-[11px] text-[#AAB5C4]"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap gap-2.5">
          {project.links.map((link) =>
            link.url.startsWith('#') ? (
              <a
                key={link.label}
                href={link.url}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#387BFF]/40 bg-[#387BFF]/12 px-4 py-2 font-mono-tech text-[12px] font-medium text-[#67C3FF] no-underline hover:bg-[#387BFF]/20"
              >
                <span>{link.label}</span>
              </a>
            ) : (
              <a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-4 py-2 font-mono-tech text-[12px] font-medium no-underline transition-colors ${
                  link.type === 'primary' || link.type === 'github'
                    ? 'bg-white text-[#05070B] hover:bg-[#E7F1FF]'
                    : 'border border-white/[0.18] bg-[#070B13] text-[#F4F7FC] hover:border-[#387BFF]'
                }`}
              >
                <span>{link.label}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ),
          )}
        </div>
      </div>

      <div className="mt-8 overflow-hidden rounded-xl border border-white/[0.1] bg-[#04070E] p-4">
        <div className="mb-2 font-mono-tech text-[10.5px] uppercase tracking-wider text-[#8D9BAE]">
          Architectural Representation (Not a Simulated Screenshot)
        </div>
        <div className="aspect-[420/180] max-h-[260px] w-full overflow-hidden rounded-lg border border-[#AAB5C4]/10">
          <ProjectVisual kind={project.visualKind} />
        </div>
      </div>
    </header>
  )
}
