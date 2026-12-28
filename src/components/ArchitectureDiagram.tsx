import React, { useState } from 'react'
import type { ArchitectureLayer } from '../data/projects'

interface ArchitectureDiagramProps {
  summary: string
  layers: ArchitectureLayer[]
}

export const ArchitectureDiagram: React.FC<ArchitectureDiagramProps> = ({ summary, layers }) => {
  const [selectedLayerIdx, setSelectedLayerIdx] = useState(0)

  return (
    <div className="rounded-xl border border-[#AAB5C4]/14 bg-[#101722] p-5 sm:p-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-[#AAB5C4]/10 pb-3.5">
        <p className="max-w-2xl text-[14px] leading-relaxed text-[#AAB5C4]">
          {summary}
        </p>
        <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[#56A5FF]">
          Interactive Architecture
        </span>
      </div>

      {/* Layered System Flow */}
      <div className="space-y-3">
        {layers.map((layer, idx) => {
          const isSelected = idx === selectedLayerIdx
          return (
            <div key={layer.name} className="relative">
              <button
                type="button"
                onClick={() => setSelectedLayerIdx(idx)}
                aria-expanded={isSelected}
                className={`w-full rounded-lg border p-4 text-left transition-all cursor-pointer ${
                  isSelected
                    ? 'border-[#387BFF]/60 bg-[#171E29]'
                    : 'border-[#AAB5C4]/12 bg-[#0B0F16]/80 hover:border-[#AAB5C4]/30'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="rounded bg-[#202B3A] px-2 py-0.5 font-mono-tech text-[11px] font-semibold text-[#56A5FF]">
                      L0{idx + 1}
                    </span>
                    <h3 className="font-display text-[16px] font-bold text-[#F1F3F6]">
                      {layer.name}
                    </h3>
                  </div>
                  <span className="font-mono-tech text-[11px] text-[#8D9BAE]">
                    {layer.description}
                  </span>
                </div>

                <div className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                  {layer.nodes.map((node) => (
                    <div
                      key={node.label}
                      className="rounded border border-[#AAB5C4]/10 bg-[#0B0F16] px-3 py-2.5"
                    >
                      <div className="font-mono-tech text-[12px] font-semibold text-[#F1F3F6]">
                        {node.label}
                      </div>
                      <div className="mt-1 text-[12px] leading-snug text-[#8D9BAE]">
                        {node.detail}
                      </div>
                    </div>
                  ))}
                </div>
              </button>

              {idx < layers.length - 1 && (
                <div className="flex justify-center py-1" aria-hidden="true">
                  <div className="h-3 w-[1.5px] bg-[#387BFF]/50" />
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
