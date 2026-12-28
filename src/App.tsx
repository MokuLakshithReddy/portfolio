import { Suspense, lazy } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { HomePage } from './pages/HomePage'
import { ScrollProgress } from './components/MotionSystem'
import { CommandPalette } from './components/CommandPalette'
import { MOTION_EASING, MOTION_SYSTEM } from './data/motionTokens'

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
      className="min-h-screen bg-black px-5 py-16 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-7xl space-y-6">
        <div className="h-4 w-40 animate-pulse rounded bg-[#0A101C]" />
        <div className="h-12 w-full max-w-xl animate-pulse rounded-lg bg-[#0A101C]" />
        <div className="h-5 w-full max-w-2xl animate-pulse rounded bg-[#060A13]" />
        <div className="grid grid-cols-1 gap-6 pt-6 md:grid-cols-3">
          <div className="h-64 animate-pulse rounded-xl border border-white/[0.08] bg-[#070B13]" />
          <div className="h-64 animate-pulse rounded-xl border border-white/[0.08] bg-[#070B13]" />
          <div className="h-64 animate-pulse rounded-xl border border-white/[0.08] bg-[#070B13]" />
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
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{
              duration: MOTION_SYSTEM.pageTransition.duration,
              ease: MOTION_EASING.entrance,
            }}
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
