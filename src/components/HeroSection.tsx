import { ArrowDown, ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'
import { caseStudies } from '../data/caseStudies'

export const portrait = import.meta.env.PROD ? '/images/lr-studio.webp' : '/images/lr-studio.png'

function Character() {
  const reduced = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateY = useSpring(x, { stiffness: 120, damping: 18 })
  const rotateX = useSpring(y, { stiffness: 120, damping: 18 })
  return (
    <a href="#about" aria-label="Get to know Lakshith" className="character"
      onPointerMove={event => {
        if (reduced || event.pointerType !== 'mouse') return
        const rect = event.currentTarget.getBoundingClientRect()
        x.set(((event.clientX - rect.left) / rect.width - .5) * 11)
        y.set((.5 - (event.clientY - rect.top) / rect.height) * 8)
      }}
      onPointerLeave={() => { x.set(0); y.set(0) }}>
      <motion.img src={portrait} alt="" width="1280" height="1254" fetchPriority="high"
        style={{ rotateX, rotateY, transformPerspective: 1100 }}
        whileTap={reduced ? undefined : { scale: .975 }} />
      <span>About me ↘</span>
    </a>
  )
}

export function HeroSection() {
  return (
    <section id="home">
      <div className="intro-stage">
        <div className="intro-copy">
          <h1>Lakshith Reddy</h1>
          <p>AI/ML student &amp; developer</p>
          <div className="big-type">
            <div>I build <i aria-hidden="true">✳</i></div>
            <div>intelligent</div>
            <div>software<span>.</span></div>
          </div>
          <p aria-label="Areas of focus">AI agents, developer tools and full-stack apps that solve real problems.</p>
          <div className="intro-links">
            <a href="#projects">Explore my work <ArrowDownRight /></a>
            <a href="/Lakshith_Reddy_CV.pdf" download>Download CV <ArrowDown /></a>
            <a href="https://github.com/MokuLakshithReddy" target="_blank" rel="noreferrer">GitHub <ArrowUpRight /></a>
          </div>
        </div>
        <Character />
      </div>
      <div className="intro-stats">
        <a href="#projects"><b>{caseStudies.length}</b> Projects built</a>
        <a href="#achievements"><b>7</b> Merged pull requests</a>
        <a href="#achievements"><b>2nd</b> VNR Convergence Hackathon</a>
      </div>
    </section>
  )
}
