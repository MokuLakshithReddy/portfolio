import React from 'react'
import type { ProjectStatus } from '../data/projects'
import type { LabStatus } from '../data/lab'

type StatusType = ProjectStatus | LabStatus | string

const statusStyles: Record<string, string> = {
  'Published Tool': 'border-emerald-500/35 bg-emerald-500/10 text-emerald-300',
  'Active Build': 'border-[#387BFF]/40 bg-[#387BFF]/12 text-[#56A5FF]',
  'Proof of Concept': 'border-amber-400/35 bg-amber-400/10 text-amber-300',
  'Research Prototype': 'border-sky-400/35 bg-sky-400/10 text-sky-300',
  'Experimental': 'border-purple-400/35 bg-purple-400/10 text-purple-300',
  'Exploring': 'border-[#56A5FF]/35 bg-[#387BFF]/10 text-[#56A5FF]',
  'Prototype': 'border-amber-400/35 bg-amber-400/10 text-amber-300',
  'Testing': 'border-emerald-400/35 bg-emerald-400/10 text-emerald-300',
  'Paused': 'border-[#8D9BAE]/35 bg-[#202B3A]/60 text-[#AAB5C4]',
  'Completed': 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300',
}

export const StatusBadge: React.FC<{ status: StatusType; className?: string }> = ({
  status,
  className = '',
}) => {
  const tone = statusStyles[status] ?? 'border-[#AAB5C4]/20 bg-[#202B3A] text-[#AAB5C4]'

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded border px-2.5 py-1 font-mono-tech text-[11px] font-medium tracking-wide uppercase ${tone} ${className}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
      {status}
    </span>
  )
}
