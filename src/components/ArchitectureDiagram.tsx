import React, { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import type { ArchitectureLayer } from '../data/projects'
import { MOTION_EASING } from '../data/motionTokens'

interface ArchitectureDiagramProps {
  summary: string
  layers: ArchitectureLayer[]
}

export const ArchitectureDiagram: React.FC<ArchitectureDiagramProps> = ({ summary, layers }) => {
  const [selectedLayerIdx, setSelectedLayerIdx] = useState(0)
  const prefersReduced = useReducedMotion()

  return (
    <div className="rounded-xl border border-white/[0.1] bg-[#060A13] p-5 sm:p-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-3.5">
        <p className="max-w-2xl text-[14px] leading-relaxed text-[#AAB5C4]">
          {summary}
        </p>
        <span className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-wider text-[#67C3FF]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#387BFF]" aria-hidden="true" />
          Interactive Architecture
        </span>
      </div>

      {/* Progressive Layered System Flow */}
      <div className="space-y-2.5">
        {layers.map((layer, idx) => {
          const isSelected = idx === selectedLayerIdx
          const isPassed = idx <= selectedLayerIdx
          return (
            <motion.div
              key={layer.name}
              className="relative"
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.42, delay: idx * 0.06, ease: MOTION_EASING.entrance }}
            >
              <button
                type="button"
                onClick={() => setSelectedLayerIdx(idx)}
                aria-expanded={isSelected}
                className={`w-full rounded-lg border p-4 text-left transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? 'border-[#387BFF]/65 bg-[#0A1326] shadow-[0_0_24px_rgba(56,123,255,0.16)]'
                    : 'border-white/[0.08] bg-black/80 hover:border-[#56A5FF]/40'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`rounded px-2 py-0.5 font-mono-tech text-[11px] font-semibold transition-colors ${
                        isSelected
                          ? 'bg-[#2463EB] text-white'
                          : 'bg-[#0F1726] text-[#67C3FF]'
                      }`}
                    >
                      L0{idx + 1}
                    </span>
                    <h3 className="font-display text-[16px] font-bold text-[#F4F7FC]">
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
                      className={`rounded border px-3 py-2.5 transition-colors ${
                        isSelected
                          ? 'border-[#387BFF]/30 bg-black/90'
                          : 'border-white/[0.08] bg-black/70'
                      }`}
                    >
                      <div className="font-mono-tech text-[12px] font-semibold text-[#F4F7FC]">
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
                <div className="relative flex justify-center py-1" aria-hidden="true">
                  <div className="relative h-5 w-[1.5px] overflow-hidden bg-white/[0.12]">
                    <div
                      className={`h-full w-full transition-colors duration-300 ${
                        isPassed ? 'bg-[#67C3FF]' : 'bg-[#387BFF]/45'
                      }`}
                    />
                    {!prefersReduced && (
                      <motion.span
                        className="absolute left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#A8DBFF]"
                        animate={{ y: [-2, 18] }}
                        transition={{
                          duration: 1.4,
                          repeat: Infinity,
                          delay: idx * 0.25,
                          ease: 'easeInOut',
                        }}
                      />
                    )}
                  </div>
                </div>
              )}
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
