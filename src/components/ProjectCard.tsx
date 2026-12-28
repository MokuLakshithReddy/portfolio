import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, ExternalLink, Lock, Globe } from 'lucide-react'
import type { ProjectCaseStudy } from '../data/projects'
import { StatusBadge } from './StatusBadge'
import { ProjectVisual } from './ProjectVisual'
import { InteractiveTiltCard } from './MotionSystem'

interface ProjectCardProps {
  project: ProjectCaseStudy
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const repoOrPrimaryExternal = project.links.find(
    (l) => l.type === 'github' || l.type === 'primary' || l.type === 'external',
  )

  return (
    <InteractiveTiltCard
      accentRgba="rgba(56, 123, 255, 0.16)"
      className="h-full rounded-xl"
    >
      <article className="group flex h-full flex-col justify-between rounded-xl border border-white/[0.1] bg-[#070B13] p-6 transition-colors duration-200 hover:border-[#387BFF]/55 hover:bg-[#0A101D] hover:shadow-[0_18px_42px_rgba(0,0,0,0.72)]">
        <div>
          {/* Top Metadata Row */}
          <div className="mb-4 flex min-h-[46px] flex-wrap items-start justify-between gap-2">
            <div className="flex items-center gap-1.5 font-mono-tech text-[11px]">
              <span className="shrink-0 font-semibold text-[#67C3FF]">{project.number}</span>
              <span className="shrink-0 text-[#8D9BAE]">—</span>
              <span className="font-medium uppercase tracking-wider text-[#AAB5C4]">
                {project.categoryLabel}
              </span>
            </div>
            <StatusBadge status={project.status} className="shrink-0 whitespace-nowrap !text-[10px] !px-2 !py-0.5" />
          </div>

          {/* Honest Technical Architecture Preview with Depth Layer */}
          <Link
            to={`/projects/${project.slug}`}
            className="mb-5 block overflow-hidden rounded-lg border border-white/[0.08] bg-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#67C3FF]"
            aria-label={`View ${project.title} architecture and case study`}
          >
            <div className="aspect-[420/180] w-full transition-transform duration-300 ease-out group-hover:scale-[1.03]">
              <ProjectVisual kind={project.visualKind} />
            </div>
          </Link>

          {/* Title & Description */}
          <h3 className="font-display text-[22px] font-bold tracking-tight text-white transition-colors group-hover:text-[#67C3FF]">
            <Link to={`/projects/${project.slug}`} className="no-underline text-inherit">
              {project.title}
            </Link>
          </h3>

          <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#AAB5C4]">
            {project.shortDescription}
          </p>

          {/* Verified Tech Tags */}
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.technologies.slice(0, 5).map((tech) => (
              <span
                key={tech}
                className="rounded border border-white/[0.09] bg-black/75 px-2.5 py-0.5 font-mono-tech text-[11px] text-[#AAB5C4] transition-colors group-hover:border-[#387BFF]/25"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
          <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] text-[#8D9BAE]">
            {project.sourceVisibility === 'Public Repository' ? (
              <>
                <Globe className="h-3.5 w-3.5 text-[#67C3FF]" aria-hidden="true" />
                Public Repo
              </>
            ) : (
              <>
                <Lock className="h-3.5 w-3.5 text-[#8D9BAE]" aria-hidden="true" />
                {project.sourceVisibility}
              </>
            )}
          </span>

          <div className="flex items-center gap-4">
            {repoOrPrimaryExternal && (
              <a
                href={repoOrPrimaryExternal.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono-tech text-[12px] text-[#AAB5C4] transition-colors hover:text-white"
              >
                <span>{repoOrPrimaryExternal.type === 'github' ? 'Repo' : 'Release'}</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            )}
            <Link
              to={`/projects/${project.slug}`}
              className="inline-flex items-center gap-1.5 font-mono-tech text-[12.5px] font-semibold text-[#67C3FF] transition-colors hover:text-white"
            >
              <span>Case Study</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </article>
    </InteractiveTiltCard>
  )
}
