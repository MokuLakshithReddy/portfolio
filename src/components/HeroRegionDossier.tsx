import React from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react'
import { BRAIN_REGIONS, BRAIN_REGION_MAP, type BrainRegionId } from '../data/brainRegions'
import { MOTION_EASING } from '../data/motionTokens'

interface BrainRegionDossierProps {
  activeRegion: BrainRegionId | null
  onSelectRegion: (id: BrainRegionId | null) => void
}

export const BrainRegionDossier: React.FC<BrainRegionDossierProps> = ({
  activeRegion,
  onSelectRegion,
}) => {
  const region = activeRegion ? BRAIN_REGION_MAP[activeRegion] : null
  const currentIdx = activeRegion ? BRAIN_REGIONS.findIndex((r) => r.id === activeRegion) : -1

  const cycleRegion = (delta: number) => {
    if (currentIdx < 0) return
    const nextIdx = (currentIdx + delta + BRAIN_REGIONS.length) % BRAIN_REGIONS.length
    onSelectRegion(BRAIN_REGIONS[nextIdx].id)
  }

  return (
    <AnimatePresence mode="wait">
      {region && (
        <motion.aside
          key={region.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 8 }}
          transition={{ duration: 0.28, ease: MOTION_EASING.entrance }}
          aria-label={`${region.regionSubtitle} brain region details`}
          className="mt-5 rounded-xl border border-[#56A5FF]/28 bg-[#060A13]/95 p-5 shadow-[0_16px_48px_rgba(0,0,0,0.75)] backdrop-blur-md"
        >
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/[0.08] pb-3.5">
            <div>
              <div className="flex flex-wrap items-center gap-2 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.14em]">
                <span
                  className="inline-block h-2 w-2 rounded-full"
                  style={{ backgroundColor: region.accentHex }}
                  aria-hidden="true"
                />
                <span style={{ color: region.accentHex }}>{region.regionCode}</span>
                <span className="text-[#77869A]" aria-hidden="true">·</span>
                <span className="text-[#AAB5C4]">{region.anatomicalZone}</span>
              </div>
              <h2 className="mt-1.5 font-display text-[22px] font-bold tracking-tight text-white">
                {region.regionLabel} — {region.regionSubtitle}
              </h2>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => cycleRegion(-1)}
                aria-label="Previous brain region"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.12] bg-black/70 text-[#AAB5C4] transition-colors hover:border-[#387BFF] hover:text-white cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => cycleRegion(1)}
                aria-label="Next brain region"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.12] bg-black/70 text-[#AAB5C4] transition-colors hover:border-[#387BFF] hover:text-white cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onSelectRegion(null)}
                aria-label="Reset brain focus"
                className="inline-flex h-9 items-center gap-1 rounded-lg border border-white/[0.12] bg-black/70 px-2.5 font-mono-tech text-[11px] text-[#AAB5C4] transition-colors hover:border-[#387BFF] hover:text-white cursor-pointer"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Reset View</span>
              </button>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="text-[14.5px] leading-relaxed text-[#AAB5C4]">
                {region.description}
              </p>
              <ul className="mt-3 space-y-1.5 text-[13px] text-[#D1D9E6]">
                {region.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ backgroundColor: region.accentHex }}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col justify-between gap-3 rounded-lg border border-white/[0.08] bg-black/70 p-4 lg:col-span-5">
              <div>
                <div className="font-mono-tech text-[10.5px] uppercase tracking-wider text-[#77869A]">
                  Connected Work &amp; Modules
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {region.featuredItems.map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-white/[0.1] bg-[#0B111E] px-2 py-0.5 font-mono-tech text-[11px] text-[#AAB5C4]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-1 flex flex-col gap-2">
                {region.links.map((linkItem) => (
                  <Link
                    key={linkItem.to}
                    to={linkItem.to}
                    className="inline-flex min-h-[40px] items-center justify-between gap-2 rounded-lg border border-[#387BFF]/35 bg-[#0D1629] px-3.5 py-2 font-mono-tech text-[12px] font-medium text-[#F4F7FC] transition-colors hover:border-[#67C3FF] hover:bg-[#132240] hover:text-white no-underline"
                  >
                    <span>{linkItem.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#67C3FF]" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  )
}
