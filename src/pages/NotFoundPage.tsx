import { Link } from 'react-router-dom'
import { ArrowLeft, Compass } from 'lucide-react'
import { Layout } from '../components/Layout'

export function NotFoundPage() {
  return (
    <Layout>
      <div className="flex min-h-[70vh] flex-col items-center justify-center px-6 py-20 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#387BFF]/35 bg-[#387BFF]/10 px-3.5 py-1.5 font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#56A5FF]">
          <Compass className="h-3.5 w-3.5" />
          404 · Route Not Found
        </div>
        <h1 className="mt-6 font-display text-5xl font-bold tracking-tight text-[#F1F3F6] sm:text-7xl">
          Wrong turn.
        </h1>
        <p className="mx-auto mt-4 max-w-md text-[15px] leading-relaxed text-[#AAB5C4]">
          This route does not exist or may have moved. Head back to the portfolio overview or browse Work.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-lg bg-[#2463EB] px-5 py-2.5 font-mono-tech text-xs font-semibold uppercase tracking-wider text-white no-underline hover:bg-[#1D5CE0]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back Home</span>
          </Link>
          <Link
            to="/work"
            className="inline-flex items-center gap-2 rounded-lg border border-[#AAB5C4]/20 bg-[#101722] px-5 py-2.5 font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#F1F3F6] no-underline hover:border-[#387BFF]/50"
          >
            <span>Explore Work</span>
          </Link>
        </div>
      </div>
    </Layout>
  )
}

export default NotFoundPage
