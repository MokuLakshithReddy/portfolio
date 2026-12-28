import React, { useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from 'motion/react'
import { ArrowUp } from 'lucide-react'
import { MOTION_EASING, MOTION_SYSTEM } from '../data/motionTokens'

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
  distance = MOTION_SYSTEM.sectionReveal.distance,
  amount = 0.08,
}) => {
  const prefersReduced = useReducedMotion()

  if (prefersReduced) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{
        duration: MOTION_SYSTEM.sectionReveal.duration,
        delay,
        ease: MOTION_EASING.entrance,
      }}
    >
      {children}
    </motion.div>
  )
}

interface MagneticWrapProps {
  children: React.ReactNode
  className?: string
  strength?: number
}

/**
 * Controlled magnetic hover attraction gated strictly to fine pointer devices
 * and disabled automatically under prefers-reduced-motion.
 */
export const MagneticWrap: React.FC<MagneticWrapProps> = ({
  children,
  className = '',
  strength = 0.18,
}) => {
  const ref = useRef<HTMLDivElement>(null)
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const prefersReduced = useReducedMotion()

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || e.pointerType !== 'mouse' || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength
    setOffset({
      x: Math.max(-7, Math.min(7, dx)),
      y: Math.max(-5, Math.min(5, dy)),
    })
  }

  const handleLeave = () => {
    if (offset.x !== 0 || offset.y !== 0) {
      setOffset({ x: 0, y: 0 })
    }
  }

  return (
    <motion.div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      animate={{ x: offset.x, y: offset.y }}
      transition={MOTION_EASING.springSnappy}
      whileTap={prefersReduced ? undefined : { scale: 0.985 }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  )
}

interface InteractiveTiltCardProps {
  children: React.ReactNode
  className?: string
  accentRgba?: string
}

/**
 * Precision dark glass surface with restrained 3D pointer tilt and a subtle
 * cursor spotlight. Preserves zero-bounce, instant readability on touch/reduced motion.
 */
export const InteractiveTiltCard: React.FC<InteractiveTiltCardProps> = ({
  children,
  className = '',
  accentRgba = 'rgba(56, 123, 255, 0.16)',
}) => {
  const cardRef = useRef<HTMLDivElement>(null)
  const spotRef = useRef<HTMLDivElement>(null)
  const prefersReduced = useReducedMotion()

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || e.pointerType !== 'mouse' || !cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    if (rect.width <= 0 || rect.height <= 0) return

    const relX = (e.clientX - rect.left) / rect.width
    const relY = (e.clientY - rect.top) / rect.height
    const rotY = (relX - 0.5) * MOTION_SYSTEM.cardTilt.maxRotateDeg * 2
    const rotX = -(relY - 0.5) * MOTION_SYSTEM.cardTilt.maxRotateDeg * 2

    cardRef.current.style.transform = `perspective(900px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateY(-3px)`
    if (spotRef.current) {
      spotRef.current.style.opacity = '1'
      spotRef.current.style.background = `radial-gradient(${MOTION_SYSTEM.cardTilt.spotlightRadiusPx}px circle at ${(relX * 100).toFixed(1)}% ${(relY * 100).toFixed(1)}%, ${accentRgba}, transparent 72%)`
    }
  }

  const handleLeave = () => {
    if (!cardRef.current) return
    cardRef.current.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)'
    if (spotRef.current) {
      spotRef.current.style.opacity = '0'
    }
  }

  return (
    <div
      ref={cardRef}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={`relative transition-transform duration-200 ease-out will-change-transform ${className}`}
    >
      <div
        ref={spotRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300"
      />
      {children}
    </div>
  )
}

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
        className="fixed left-0 top-0 z-[100] h-[2px] w-full origin-left bg-gradient-to-r from-[#387BFF] via-[#67C3FF] to-[#A78BFA]"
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
