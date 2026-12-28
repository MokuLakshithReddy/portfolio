import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, BookOpen } from 'lucide-react'
import { engineeringNotes, noteCategories } from '../data/notes'
import { SectionHeading } from './SectionHeading'
import { NoteCard } from './NoteCard'
import { ScrollReveal } from './MotionSystem'

export const NotesSection: React.FC = () => {
  const recentNotes = engineeringNotes.slice(0, 3)

  return (
    <section id="notes" className="border-t border-white/[0.08] bg-[#03050A] py-20 sm:py-24">
      <ScrollReveal className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12" amount={0.08}>
        <SectionHeading
          eyebrow="04 // Build Notes"
          title="Ideas, learnings and engineering stories."
          description="Technical notes, architectural trade-offs, and lessons recorded straight from active builds."
          action={
            <Link
              to="/notes"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.18] bg-[#080C14] px-4 py-2 font-mono-tech text-[12px] font-medium text-[#F4F7FC] transition-colors hover:border-[#387BFF] hover:text-[#67C3FF] no-underline"
            >
              <span>Open Journal</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          }
        />

        {recentNotes.length > 0 ? (
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {recentNotes.map((note) => (
              <NoteCard key={note.slug} note={note} />
            ))}
          </div>
        ) : (
          <div className="mt-12 rounded-xl border border-white/[0.1] bg-[#070B13] p-7 sm:p-9">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded border border-[#387BFF]/30 bg-[#387BFF]/10 px-2.5 py-1 font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[#56A5FF]">
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  Journal Ready · Zero Fabricated Posts
                </div>
                <h3 className="mt-4 font-display text-[24px] font-bold tracking-tight text-[#F1F3F6]">
                  Build notes are written from real engineering milestones—not filler.
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#AAB5C4]">
                  No standalone blog essays have been published yet. Rather than inventing placeholder articles or synthetic dates, technical breakdowns currently live inside each flagship project&apos;s architecture and validation case study.
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {noteCategories.map((cat) => (
                    <span
                      key={cat}
                      className="rounded border border-[#AAB5C4]/12 bg-[#101722] px-2.5 py-1 font-mono-tech text-[11px] text-[#8D9BAE]"
                    >
                      {cat}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-lg border border-[#AAB5C4]/12 bg-[#0B0F16] p-5 lg:col-span-5">
                <div className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[#56A5FF]">
                  Read Existing Technical Breakdowns
                </div>
                <div className="mt-3.5 space-y-2.5">
                  {[
                    { title: 'Scandium Assistant — Local-first audio & DPAPI isolation', to: '/projects/scandium-assistant' },
                    { title: 'Secret Leak Detector — DETECT → PROVE → TRACE → FIX → RESCAN', to: '/projects/secret-leak-detector' },
                    { title: 'IOL — Designing a verifiable block-SSA runtime in Rust', to: '/projects/iol' },
                  ].map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      className="flex items-center justify-between gap-3 rounded-lg border border-[#AAB5C4]/10 bg-[#101722] px-3.5 py-2.5 text-[13px] text-[#AAB5C4] transition-colors hover:border-[#387BFF]/45 hover:text-[#F1F3F6] no-underline"
                    >
                      <span>{item.title}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#56A5FF]" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </ScrollReveal>
    </section>
  )
}
