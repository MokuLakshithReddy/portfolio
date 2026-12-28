import React from 'react'
import { ArrowUpRight, Mail } from 'lucide-react'
import { personalBrand } from '../data/profile'

export const ContactChannelsCard: React.FC = () => {
  return (
    <div className="space-y-5 md:col-span-2">
      <div className="rounded-xl border border-white/[0.1] bg-[#070B13] p-6">
        <h3 className="font-display text-[18px] font-bold text-[#F4F7FC]">
          Direct Channels
        </h3>

        <div className="mt-5 space-y-3 font-mono-tech text-[12.5px]">
          <a
            href={`mailto:${personalBrand.email}`}
            className="flex items-center justify-between gap-3 rounded-lg border border-white/[0.08] bg-black/80 px-3.5 py-3 text-[#AAB5C4] transition-colors hover:border-[#387BFF]/55 hover:text-white no-underline"
          >
            <span className="flex min-w-0 items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-[#67C3FF]" aria-hidden="true" />
              <span className="truncate">{personalBrand.email}</span>
            </span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#8D9BAE]" aria-hidden="true" />
          </a>

          <a
            href={personalBrand.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-3 rounded-lg border border-white/[0.08] bg-black/80 px-3.5 py-3 text-[#AAB5C4] transition-colors hover:border-[#387BFF]/55 hover:text-white no-underline"
          >
            <span className="truncate">github.com/MokuLakshithReddy</span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#8D9BAE]" aria-hidden="true" />
          </a>

          <a
            href={personalBrand.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-3 rounded-lg border border-white/[0.08] bg-black/80 px-3.5 py-3 text-[#AAB5C4] transition-colors hover:border-[#387BFF]/55 hover:text-white no-underline"
          >
            <span className="truncate">linkedin.com/in/lakshith-reddy</span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#8D9BAE]" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="rounded-xl border border-[#387BFF]/30 bg-[#060A13] p-5 text-[13.5px] leading-relaxed text-[#AAB5C4]">
        <div className="mb-1.5 font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[#67C3FF]">
          Current Focus
        </div>
        Open to AI engineering internships, builder collaborations, and technical product conversations.
      </div>
    </div>
  )
}
