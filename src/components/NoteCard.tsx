import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Clock } from 'lucide-react'
import { calculateReadingTime, type EngineeringNote } from '../data/notes'

export const NoteCard: React.FC<{ note: EngineeringNote }> = ({ note }) => {
  const readingTime = calculateReadingTime(note.blocks)

  return (
    <article className="group flex flex-col justify-between rounded-xl border border-white/[0.1] bg-[#070B13] p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#387BFF]/55">
      <div>
        <div className="mb-3 flex items-center justify-between gap-2 font-mono-tech text-[11px]">
          <span className="rounded border border-[#387BFF]/30 bg-[#387BFF]/10 px-2.5 py-0.5 text-[#56A5FF]">
            {note.category}
          </span>
          <span className="inline-flex items-center gap-1 text-[#8D9BAE]">
            <Clock className="h-3 w-3" aria-hidden="true" />
            {readingTime} min read
          </span>
        </div>

        <h3 className="font-display text-[20px] font-bold leading-snug text-[#F1F3F6] group-hover:text-[#56A5FF] transition-colors">
          <Link to={`/notes/${note.slug}`} className="no-underline text-inherit">
            {note.title}
          </Link>
        </h3>

        <p className="mt-2.5 text-[14px] leading-relaxed text-[#AAB5C4]">
          {note.summary}
        </p>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-[#AAB5C4]/10 pt-3.5 font-mono-tech text-[12px]">
        <time className="text-[#8D9BAE]" dateTime={note.publishedAt}>
          {note.publishedAt}
        </time>
        <Link
          to={`/notes/${note.slug}`}
          className="inline-flex items-center gap-1 font-semibold text-[#56A5FF] hover:text-[#F1F3F6]"
        >
          Read note
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  )
}
