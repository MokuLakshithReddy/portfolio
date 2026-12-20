import React from 'react'
import { useRef } from 'react'
import { FourPointStar } from './DecorativeDoodles'

export const HeroOrbitVisual: React.FC = () => {
  const pointer = useRef<HTMLSpanElement>(null)
  return (
    <div onPointerMove={e => {
      if (!matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches) return
      const bounds = e.currentTarget.getBoundingClientRect()
      if (pointer.current) {
        pointer.current.style.translate = (e.clientX - bounds.left) + 'px ' + (e.clientY - bounds.top) + 'px'
      }
      e.currentTarget.style.setProperty('--rx', (0.5 - (e.clientY - bounds.top) / bounds.height) * 15 + 'deg')
      e.currentTarget.style.setProperty('--ry', ((e.clientX - bounds.left) / bounds.width - 0.5) * 18 + 'deg')
    }} onPointerLeave={e => {
      e.currentTarget.style.removeProperty('--rx')
      e.currentTarget.style.removeProperty('--ry')
    }} className="orbit relative w-full max-w-[560px] md:max-w-[600px] lg:max-w-[680px] aspect-[603/416] flex items-center justify-center select-none pointer-events-auto group">
      <span ref={pointer} className="orbit-pointer" aria-hidden="true" />
      {/* 1. Ambient Electric Blue Glow in the background */}
      <div 
        className="absolute w-[60%] h-[60%] rounded-full bg-[#0755F5]/8 blur-[60px] pointer-events-none transform -translate-y-4"
        aria-hidden="true" 
      />

      {/* 2. Core High-Fidelity Globe & Orbital Composition (strictly cropped below navbar) */}
      <div className="orbit-plane relative w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.015]">
        <img
          src="/images/hero-orbit-globe.webp"
          alt="Lakshith Reddy - Connected Intelligent Systems & AI Engineering Globe"
          className="w-full h-full object-contain filter drop-shadow-[0_12px_32px_rgba(7,85,245,0.08)]"
          loading="eager"
          fetchPriority="high"
          decoding="async"
          width={1206}
          height={832}
        />

        <svg className="orbital-grid" viewBox="0 0 603 416" aria-hidden="true">
          <g transform="translate(249 157) rotate(-18)" fill="none" stroke="currentColor">
            {[0, 30, 60, 90, 120, 150].map(angle =>
              <ellipse key={angle} rx="145" ry="150" style={{ transform: 'rotateY(' + angle + 'deg)' }} />)}
          </g>
          <g fill="none" transform="rotate(-21 287 202)">
            <ellipse cx="287" cy="202" rx="283" ry="86" stroke="currentColor" strokeDasharray="3 7" />
            <circle className="satellite" r="5" fill="currentColor" />
          </g>
        </svg>
        <span className="orbit-note" aria-hidden="true">Lakshith Reddy</span>
        <code className="orbit-code" aria-hidden="true">agent.run()</code>
        {/* 3. Interactive Floating Hotspot: Taped Handwritten Note (Top-Left) */}
        <a href="#about"
          className="absolute left-[4%] top-[2%] w-[24%] h-[27%] cursor-pointer rounded-lg transition-transform duration-300 hover:-rotate-2 hover:scale-105"
          title="Building Smarter Solutions with AI"
          aria-label="About Lakshith"
        />

        {/* 4. Interactive Floating Hotspot: Code Symbol Card (Top-Right) */}
        <a href="#projects"
          className="absolute left-[60%] top-[21%] w-[28%] h-[29%] cursor-pointer rounded-xl transition-all duration-300 hover:scale-105 hover:drop-shadow-[0_0_16px_rgba(7,85,245,0.4)]"
          title="Clean, Scalable Software Engineering"
          aria-label="Explore projects"
        />

        {/* 5. Interactive Floating Hotspot: Neural Network / Brain Card (Center-Right) */}
        <a href="#skills"
          className="absolute left-[42%] top-[38%] w-[35%] h-[41%] cursor-pointer rounded-xl transition-all duration-300 hover:scale-105 hover:drop-shadow-[0_0_20px_rgba(7,85,245,0.5)]"
          title="Deep Learning & Neural Network Architectures"
          aria-label="Technical skills"
        />

        {/* 6. Interactive Floating Hotspot: Action Panel (Bottom-Right) */}
        <a href="#blog"
          className="absolute left-[63%] top-[62%] w-[32%] h-[29%] cursor-pointer rounded-xl transition-all duration-300 hover:scale-105 hover:drop-shadow-[0_0_16px_rgba(7,85,245,0.35)]"
          title="Automate · Innovate · Scale"
          aria-label="Project deep dives"
        />

        {/* 7. Extra Dynamic Twinkle Stars with CSS animations */}
        {/* Top Star above the globe */}
        <div className="absolute left-[58%] top-[1%] pointer-events-none animate-pulse" style={{ animationDuration: '3.2s' }}>
          <FourPointStar color="#0755F5" size={26} />
        </div>

        {/* Far Right Star */}
        <div className="absolute left-[92%] top-[8%] pointer-events-none animate-pulse hidden sm:block" style={{ animationDuration: '4s', animationDelay: '1s' }}>
          <FourPointStar color="#0755F5" size={20} />
        </div>

        {/* Mid-Left Star below note */}
        <div className="absolute left-[18%] top-[60%] pointer-events-none animate-pulse" style={{ animationDuration: '3.6s', animationDelay: '1.5s' }}>
          <FourPointStar color="#0755F5" size={24} />
        </div>

        {/* Bottom Star below pedestal */}
        <div className="absolute left-[31%] bottom-[10%] pointer-events-none animate-pulse hidden sm:block" style={{ animationDuration: '2.8s', animationDelay: '0.8s' }}>
          <FourPointStar color="#0755F5" size={16} />
        </div>
      </div>
    </div>
  )
}
