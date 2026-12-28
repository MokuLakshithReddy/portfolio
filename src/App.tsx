import { Suspense, lazy } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { HomePage } from './pages/HomePage'
import { ScrollProgress } from './components/MotionSystem'
import { CommandPalette } from './components/CommandPalette'

const WorkPage = lazy(() => import('./pages/WorkPage').then((m) => ({ default: m.WorkPage })))
const CaseStudyPage = lazy(() => import('./pages/CaseStudyPage').then((m) => ({ default: m.CaseStudyPage })))
const LabPage = lazy(() => import('./pages/LabPage').then((m) => ({ default: m.LabPage })))
const LabExperimentPage = lazy(() => import('./pages/LabExperimentPage').then((m) => ({ default: m.LabExperimentPage })))
const NotesPage = lazy(() => import('./pages/NotesPage').then((m) => ({ default: m.NotesPage })))
const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })))
const ContactPage = lazy(() => import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })))

function RouteFallback() {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-label="Loading page"
      className="min-h-screen bg-[#0B0F16] px-5 py-16 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-7xl space-y-6">
        <div className="h-4 w-40 animate-pulse rounded bg-[#171E29]" />
        <div className="h-12 w-full max-w-xl animate-pulse rounded-lg bg-[#171E29]" />
        <div className="h-5 w-full max-w-2xl animate-pulse rounded bg-[#101722]" />
        <div className="grid grid-cols-1 gap-6 pt-6 md:grid-cols-3">
          <div className="h-64 animate-pulse rounded-xl border border-[#AAB5C4]/10 bg-[#171E29]" />
          <div className="h-64 animate-pulse rounded-xl border border-[#AAB5C4]/10 bg-[#171E29]" />
          <div className="h-64 animate-pulse rounded-xl border border-[#AAB5C4]/10 bg-[#171E29]" />
        </div>
      </div>
    </div>
  )
}

function AnimatedRoutes() {
  const location = useLocation()

  return (
    <>
      <ScrollProgress />
      <CommandPalette />
      <Suspense fallback={<RouteFallback />}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={location.pathname}
            className="min-h-screen"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            <Routes location={location}>
              <Route path="/" element={<HomePage />} />
              <Route path="/work" element={<WorkPage />} />
              <Route path="/projects/:slug" element={<CaseStudyPage />} />
              <Route path="/lab" element={<LabPage />} />
              <Route path="/lab/:slug" element={<LabExperimentPage />} />
              <Route path="/notes" element={<NotesPage />} />
              <Route path="/notes/:slug" element={<NotesPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </Suspense>
    </>
  )
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <AnimatedRoutes />
      </BrowserRouter>
    </MotionConfig>
  )
}

export default App
