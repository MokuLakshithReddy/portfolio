import React, { useEffect } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { motion, useScroll } from 'motion/react'
import { ArrowLeft, ArrowUpRight, BookOpen, Clock } from 'lucide-react'
import { Layout } from '../components/Layout'
import { NoteCard } from '../components/NoteCard'
import { ScrollReveal } from '../components/MotionSystem'
import {
  calculateReadingTime,
  engineeringNotes,
  noteCategories,
  type NoteCategory,
} from '../data/notes'
import { updatePageMetadata } from '../utils/seo'

type NoteFilter = 'All' | NoteCategory

export const NotesPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>()
  const [searchParams, setSearchParams] = useSearchParams()
  const { scrollYProgress } = useScroll()
  const rawCategory = searchParams.get('category') as NoteFilter | null
  const validCategories: NoteFilter[] = ['All', ...noteCategories]
  const selectedCategory: NoteFilter =
    rawCategory && validCategories.includes(rawCategory) ? rawCategory : 'All'

  const handleSelectCategory = (cat: NoteFilter) => {
    if (cat === 'All') {
      setSearchParams({}, { replace: true })
    } else {
      setSearchParams({ category: cat }, { replace: true })
    }
  }

  const activeNote = slug ? engineeringNotes.find((n) => n.slug === slug) : undefined

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    updatePageMetadata({
      title: activeNote ? `${activeNote.title} — Notes | Lakshith Reddy` : 'Build Notes — Lakshith Reddy',
      description: activeNote
        ? activeNote.summary
        : 'Engineering notes, product thinking, and lessons learned by Lakshith Reddy.',
      canonicalPath: slug ? `/notes/${slug}` : '/notes',
    })
  }, [activeNote, slug])

  if (slug && activeNote) {
    const readingTime = calculateReadingTime(activeNote.blocks)
    const headings = activeNote.blocks
      .map((b, idx) => (b.type === 'heading' ? { id: `heading-${idx}`, text: b.text } : null))
      .filter((h): h is { id: string; text: string } => h !== null)

    return (
      <Layout>
        <motion.div
          aria-hidden="true"
          className="fixed left-0 top-[68px] z-30 h-[2px] w-full origin-left bg-[#67C3FF]"
          style={{ scaleX: scrollYProgress, transformOrigin: '0% 50%' }}
        />
        <article className="mx-auto max-w-3xl px-5 py-14 sm:px-8">
          <Link
            to="/notes"
            className="inline-flex items-center gap-2 font-mono-tech text-[12.5px] text-[#AAB5C4] hover:text-[#67C3FF] no-underline"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>All Build Notes</span>
          </Link>

          <header className="mt-8 border-b border-white/[0.1] pb-6">
            <div className="flex flex-wrap items-center gap-3 font-mono-tech text-[12px]">
              <span className="rounded border border-[#387BFF]/35 bg-[#387BFF]/12 px-2.5 py-0.5 text-[#67C3FF]">
                {activeNote.category}
              </span>
              <time className="text-[#8D9BAE]" dateTime={activeNote.publishedAt}>
                {activeNote.publishedAt}
              </time>
              <span className="inline-flex items-center gap-1 text-[#8D9BAE]">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {readingTime} min read
              </span>
            </div>
            <h1 className="mt-4 font-display text-[34px] font-bold leading-[1.12] text-white sm:text-[44px]">
              {activeNote.title}
            </h1>
          </header>

          {headings.length > 1 && (
            <nav aria-label="Article sections" className="mt-6 flex flex-wrap gap-2">
              {headings.map((h) => (
                <a
                  key={h.id}
                  href={`#${h.id}`}
                  className="rounded-full border border-white/[0.1] bg-[#070B13] px-3 py-1 font-mono-tech text-[11px] text-[#AAB5C4] hover:border-[#387BFF]/50 hover:text-white no-underline"
                >
                  {h.text}
                </a>
              ))}
            </nav>
          )}

          <div className="mt-8 space-y-5 text-[16px] leading-[1.75] text-[#AAB5C4]">
            {activeNote.blocks.map((block, idx) => {
              if (block.type === 'heading') {
                return (
                  <h2 id={`heading-${idx}`} key={idx} className="scroll-mt-24 pt-4 font-display text-[22px] font-bold text-white">
                    {block.text}
                  </h2>
                )
              }
              if (block.type === 'code') {
                return (
                  <pre key={idx} className="overflow-x-auto rounded-xl border border-white/[0.1] bg-[#060A13] p-4 font-mono-tech text-[13px] text-[#F4F7FC]">
                    <code>{block.code}</code>
                  </pre>
                )
              }
              if (block.type === 'list') {
                return (
                  <ul key={idx} className="list-disc space-y-2 pl-5">
                    {block.items.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                )
              }
              return <p key={idx}>{block.text}</p>
            })}
          </div>
        </article>
      </Layout>
    )
  }

  const filteredNotes =
    selectedCategory === 'All'
      ? engineeringNotes
      : engineeringNotes.filter((n) => n.category === selectedCategory)

  return (
    <Layout>
      <section className="border-b border-white/[0.08] bg-black neural-backdrop py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="mb-3 flex items-center gap-2.5 font-mono-tech text-[12px] font-semibold uppercase tracking-[0.14em] text-[#56A5FF]">
            <span className="h-[1px] w-5 bg-[#387BFF]" aria-hidden="true" />
            <span>Technical Journal</span>
          </div>
          <h1 className="max-w-3xl font-display text-[36px] font-bold leading-[1.08] tracking-[-0.03em] text-[#F1F3F6] sm:text-[50px]">
            Ideas, learnings and engineering stories.
          </h1>
          <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-[#AAB5C4]">
            A dedicated writing space for architectural trade-offs, AI systems debugging, product thinking, and hardware lessons.
          </p>

          <div role="group" aria-label="Filter notes by category" className="mt-8 flex flex-wrap gap-2">
            {validCategories.map((cat) => {
              const isActive = selectedCategory === cat
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleSelectCategory(cat)}
                  aria-pressed={isActive}
                  className={`min-h-[44px] rounded-lg border px-4 py-2 font-mono-tech text-[12px] font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'border-[#2463EB] bg-[#2463EB] text-white'
                      : 'border-[#AAB5C4]/16 bg-[#101722] text-[#AAB5C4] hover:border-[#387BFF]/45 hover:text-[#F1F3F6]'
                  }`}
                >
                  {cat}
                </button>
              )
            })}
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          {filteredNotes.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredNotes.map((note) => (
                <NoteCard key={note.slug} note={note} />
              ))}
            </div>
          ) : (
            <ScrollReveal amount={0.08}>
              <div role="status" className="rounded-xl border border-white/[0.1] bg-[#070B13] p-8 sm:p-10">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 rounded border border-[#387BFF]/30 bg-[#387BFF]/10 px-3 py-1 font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[#56A5FF]">
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  No Standalone Notes Published Yet
                </div>
                <h2 className="mt-4 font-display text-[26px] font-bold text-[#F1F3F6]">
                  Honest documentation over synthetic blog filler.
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-[#AAB5C4]">
                  Standalone articles will appear here as I finish write-ups from ongoing systems and Lab work. In the meantime, complete architectural breakdowns, decisions, and limitations are documented inside the flagship case studies.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    to="/work"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white px-5 py-2.5 font-mono-tech text-[12.5px] font-semibold text-[#05070B] no-underline hover:bg-[#E7F1FF]"
                  >
                    <span>Explore Case Studies</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    to="/lab"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/[0.2] bg-[#070B13] px-5 py-2.5 font-mono-tech text-[12.5px] font-semibold text-[#F4F7FC] no-underline hover:border-[#387BFF]"
                  >
                    <span>Visit The Lab</span>
                  </Link>
                </div>
              </div>
              </div>
            </ScrollReveal>
          )}
        </div>
      </section>
    </Layout>
  )
}
