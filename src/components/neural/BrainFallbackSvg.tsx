import React from 'react'
import { BRAIN_REGIONS, type BrainRegionId } from '../../data/brainRegions'

interface BrainFallbackSvgProps {
  activeRegion: BrainRegionId | null
  hoveredRegion: BrainRegionId | null
  onHoverRegion: (id: BrainRegionId | null) => void
  onSelectRegion: (id: BrainRegionId) => void
  compact?: boolean
}

const REGION_SVGS: Record<BrainRegionId, { cx: number; cy: number; r: number }> = {
  think: { cx: 196, cy: 170, r: 22 },
  build: { cx: 256, cy: 192, r: 24 },
  create: { cx: 342, cy: 158, r: 24 },
  learn: { cx: 356, cy: 238, r: 20 },
  experiment: { cx: 298, cy: 292, r: 18 },
}

export const BrainFallbackSvg: React.FC<BrainFallbackSvgProps> = ({
  activeRegion,
  hoveredRegion,
  onHoverRegion,
  onSelectRegion,
  compact = false,
}) => {
  const focus = hoveredRegion ?? activeRegion

  return (
    <svg
      viewBox="0 0 540 420"
      className={compact ? 'h-full w-full' : 'h-full w-full select-none'}
      role="img"
      aria-label="Anatomical neural brain network illustration with interactive portfolio regions"
    >
      <defs>
        <radialGradient id="brain-fallback-halo" cx="52%" cy="48%" r="48%">
          <stop offset="0%" stopColor="#387BFF" stopOpacity="0.28" />
          <stop offset="52%" stopColor="#8A5CFF" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="amber-hot" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFB156" stopOpacity="0.9" />
          <stop offset="45%" stopColor="#FFB156" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#FFB156" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="276" cy="202" r="196" fill="url(#brain-fallback-halo)" />

      {/* Subtle orbital rings */}
      <ellipse
        cx="275"
        cy="206"
        rx="224"
        ry="68"
        transform="rotate(-8 275 206)"
        fill="none"
        stroke="#56A5FF"
        strokeOpacity="0.25"
        strokeWidth="1"
      />
      <ellipse
        cx="275"
        cy="214"
        rx="186"
        ry="52"
        transform="rotate(9 275 214)"
        fill="none"
        stroke="#387BFF"
        strokeOpacity="0.16"
        strokeWidth="1"
      />

      {/* Cortical hemisphere silhouette */}
      <path
        d="M148 214 C138 158, 174 108, 240 96 C298 86, 368 108, 396 164 C412 198, 404 244, 372 264 C354 275, 336 274, 326 286 C318 308, 304 334, 294 334 C284 334, 286 306, 284 282 C264 278, 244 268, 224 256 C188 264, 156 244, 148 214 Z"
        fill="#050A14"
        fillOpacity="0.65"
        stroke="#67C3FF"
        strokeOpacity="0.55"
        strokeWidth="1.5"
      />

      {/* Cerebellum & sulcus folds */}
      <path
        d="M276 266 C296 292, 334 294, 366 268 M180 176 C210 144, 260 132, 314 148 M194 218 C236 200, 290 202, 344 226 M228 124 C252 152, 272 196, 274 244 M304 118 C326 146, 338 192, 336 244"
        fill="none"
        stroke="#56A5FF"
        strokeOpacity="0.48"
        strokeWidth="1.2"
      />

      {/* Synaptic amber junction */}
      <circle cx="348" cy="232" r="34" fill="url(#amber-hot)" />

      {/* Interactive Region Synapses */}
      {BRAIN_REGIONS.map((region) => {
        const pt = REGION_SVGS[region.id]
        const isSelected = focus === region.id
        return (
          <g
            key={region.id}
            className="cursor-pointer"
            onMouseEnter={() => onHoverRegion(region.id)}
            onMouseLeave={() => onHoverRegion(null)}
            onClick={() => onSelectRegion(region.id)}
          >
            <circle
              cx={pt.cx}
              cy={pt.cy}
              r={isSelected ? pt.r + 6 : pt.r}
              fill={region.accentHex}
              fillOpacity={isSelected ? 0.24 : 0.08}
              stroke={region.accentHex}
              strokeOpacity={isSelected ? 0.9 : 0.4}
              strokeWidth={isSelected ? 1.5 : 1}
            />
            <circle cx={pt.cx} cy={pt.cy} r={isSelected ? 5.5 : 4} fill={region.accentHex} />
          </g>
        )
      })}
    </svg>
  )
}
