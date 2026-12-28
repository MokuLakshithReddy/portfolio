import React, { useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Layout } from '../components/Layout'
import { ProjectCard } from '../components/ProjectCard'
import { LabCard } from '../components/LabCard'
import { projects, type WorkCategory } from '../data/projects'
import { labExperiments } from '../data/lab'
import { updatePageMetadata } from '../utils/seo'

type FilterOption = 'All' | WorkCategory | 'Hardware'

const filters: FilterOption[] = [
  'All',
  'AI Products',
  'Developer Tools',
  'Experimental Engineering',
  'Hardware',
]

export const WorkPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const rawCategory = searchParams.get('category') as FilterOption | null
  const selectedFilter: FilterOption =
    rawCategory && filters.includes(rawCategory) ? rawCategory : 'All'

  const handleSelectFilter = (filter: FilterOption) => {
    if (filter === 'All') {
      setSearchParams({}, { replace: true })
    } else {
      setSearchParams({ category: filter }, { replace: true })
    }
  }

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    updatePageMetadata({
      title: 'Work — Lakshith Reddy',
      description:
        'Products, developer tools, experimental language runtimes, and hardware prototypes built by Lakshith Reddy.',
      canonicalPath: '/work',
    })
  }, [])

  const filteredProjects =
    selectedFilter === 'Hardware'
      ? []
      : selectedFilter === 'All'
        ? projects
        : projects.filter((p) => p.filterCategory === selectedFilter)

  const showHardware = selectedFilter === 'All' || selectedFilter === 'Hardware'

  return (
    <Layout>
      <section className="border-b border-white/[0.08] bg-black neural-backdrop py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="mb-3 flex items-center gap-2.5 font-mono-tech text-[12px] font-semibold uppercase tracking-[0.14em] text-[#56A5FF]">
            <span className="h-[1px] w-5 bg-[#387BFF]" aria-hidden="true" />
            <span>Selected Portfolio Index</span>
          </div>
          <h1 className="max-w-3xl font-display text-[36px] font-bold leading-[1.08] tracking-[-0.03em] text-[#F1F3F6] sm:text-[50px]">
            Products, tools and systems I&apos;ve built.
          </h1>
          <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-[#AAB5C4]">
            A collection of projects, experiments and engineering work that reflect how I think, build and solve problems.
          </p>

          {/* Category Filters synced with URL search params */}
          <div
            role="group"
            aria-label="Filter work by category"
            className="mt-8 flex flex-wrap gap-2"
          >
            {filters.map((filter) => {
              const isActive = filter === selectedFilter
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => handleSelectFilter(filter)}
                  aria-pressed={isActive}
                  className={`min-h-[44px] rounded-lg border px-4 py-2 font-mono-tech text-[12px] font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'border-[#2463EB] bg-[#2463EB] text-white'
                      : 'border-[#AAB5C4]/16 bg-[#101722] text-[#AAB5C4] hover:border-[#387BFF]/45 hover:text-[#F1F3F6]'
                  }`}
                >
                  {filter}
                </button>
              )
            })}
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          {filteredProjects.length > 0 && (
            <div>
              <div className="mb-6 flex items-center justify-between font-mono-tech text-[12px] text-[#8D9BAE]">
                <span>SOFTWARE SYSTEMS &amp; TOOLS</span>
                <span>{filteredProjects.length} case studies</span>
              </div>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {filteredProjects.map((project) => (
                  <ProjectCard key={project.slug} project={project} />
                ))}
              </div>
            </div>
          )}

          {showHardware && (
            <div className={filteredProjects.length > 0 ? 'mt-16 border-t border-[#AAB5C4]/10 pt-14' : ''}>
              <div className="mb-6 flex items-center justify-between font-mono-tech text-[12px] text-[#8D9BAE]">
                <span>HARDWARE &amp; PHYSICAL AI LAB</span>
                <span>{labExperiments.length} experiments</span>
              </div>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {labExperiments.map((experiment) => (
                  <LabCard key={experiment.slug} experiment={experiment} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </Layout>
  )
}
