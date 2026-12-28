import React, { useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { ArrowUp } from 'lucide-react'

interface ScrollRevealProps {
  children: React.ReactNode
  className?: string
  delay?: number
  distance?: number
  amount?: number
}

export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  className,
  delay = 0,
  distance = 18,
  amount = 0.08,
}) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: distance }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount }}
    transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
  >
    {children}
  </motion.div>
)

export const ScrollProgress: React.FC = () => {
  const { scrollY, scrollYProgress } = useScroll()
  const [showBackToTop, setShowBackToTop] = useState(false)

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setShowBackToTop(latest > 920)
  })

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    })
  }

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="fixed left-0 top-0 z-[100] h-[2px] w-full origin-left bg-[#387BFF]"
        style={{ scaleX: scrollYProgress, transformOrigin: '0% 50%' }}
      />

      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            type="button"
            aria-label="Back to top"
            title="Back to top"
            onClick={scrollToTop}
            initial={{ opacity: 0, y: 12, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.92 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="fixed bottom-16 right-5 z-[90] inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#AAB5C4]/20 bg-[#080C14]/95 text-[#56A5FF] shadow-lg backdrop-blur-sm transition-colors hover:border-[#387BFF] hover:bg-[#387BFF] hover:text-white cursor-pointer sm:bottom-20"
          >
            <ArrowUp className="h-4 w-4" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  )
}
