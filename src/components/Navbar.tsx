import React, { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ArrowRight, Command, Menu, X } from 'lucide-react'
import { MobileNavDrawer } from './MobileNavDrawer'
import { personalBrand } from '../data/profile'

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Work', to: '/work' },
  { label: 'Lab', to: '/lab' },
  { label: 'Notes', to: '/notes' },
  { label: 'About', to: '/about' },
]

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setIsMobileMenuOpen(false)
  }, [location.pathname])

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!isMobileMenuOpen) return
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMobileMenuOpen(false)
    }
    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [isMobileMenuOpen])

  const openCommandPalette = () => {
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', ctrlKey: true, bubbles: true }))
  }

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-200 ${
        isScrolled
          ? 'border-b border-white/[0.08] bg-black/90 backdrop-blur-md shadow-[0_8px_32px_rgba(0,0,0,0.65)]'
          : 'border-b border-white/[0.05] bg-black/75 backdrop-blur-sm'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-[68px] max-w-[1380px] items-center justify-between px-5 sm:px-8 lg:px-10"
      >
        {/* Left: LR Monogram + Full Name */}
        <Link
          to="/"
          className="group inline-flex items-center gap-3 no-underline"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#67C3FF]/25 bg-[#060A14] transition-colors group-hover:border-[#67C3FF]/60">
            <svg viewBox="0 0 36 28" className="h-5 w-6" aria-hidden="true">
              <path
                d="M4 4V24H15"
                fill="none"
                stroke="#F4F7FC"
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M15 24V4H24C28 4 30 6.4 30 9.6C30 12.8 27.6 15.2 23.6 15.2H15L28 24"
                fill="none"
                stroke="#67C3FF"
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className="font-display text-[17px] font-semibold tracking-tight text-[#F4F7FC] transition-colors group-hover:text-white">
            {personalBrand.name}
          </span>
        </Link>

        {/* Center Navigation Links with Thin Underline Active Indicator */}
        <div className="hidden md:flex items-center gap-7 lg:gap-9">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative py-2 text-[14px] font-medium transition-colors no-underline ${
                  isActive ? 'text-white' : 'text-[#A9B5C7] hover:text-white'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="desktop-nav-underline"
                      transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                      className="absolute bottom-0 left-0 right-0 h-[1.5px] rounded-full bg-gradient-to-r from-[#67C3FF] via-[#387BFF] to-[#67C3FF] shadow-[0_0_8px_rgba(103,195,255,0.6)]"
                      aria-hidden="true"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </div>

        {/* Right: Quick Command, GitHub, LinkedIn & Let's Talk Pill */}
        <div className="hidden md:flex items-center gap-2.5">
          <button
            type="button"
            onClick={openCommandPalette}
            aria-label="Open command palette"
            title="Command Palette (Ctrl+K)"
            className="hidden lg:inline-flex h-8.5 items-center gap-1.5 rounded-full border border-white/[0.12] bg-[#080C14] px-2.5 font-mono-tech text-[11px] text-[#8D9BAE] transition-colors hover:border-[#387BFF]/55 hover:text-[#F4F7FC] cursor-pointer"
          >
            <Command className="h-3 w-3 text-[#67C3FF]" aria-hidden="true" />
            <span>K</span>
          </button>

          <a
            href={personalBrand.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="inline-flex h-8.5 w-8.5 items-center justify-center rounded-full text-[#AAB5C4] transition-all duration-200 hover:scale-105 hover:bg-white/[0.08] hover:text-white"
          >
            <svg className="h-4.5 w-4.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
              />
            </svg>
          </a>

          <a
            href={personalBrand.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="inline-flex h-8.5 w-8.5 items-center justify-center rounded-full text-[#AAB5C4] transition-all duration-200 hover:scale-105 hover:bg-white/[0.08] hover:text-white"
          >
            <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
            </svg>
          </a>

          <Link
            to="/contact"
            className="group inline-flex h-9 items-center gap-1.5 rounded-full border border-white/25 bg-[#080C14] px-4 text-[13px] font-medium text-[#F4F7FC] transition-all duration-200 hover:border-[#387BFF] hover:bg-[#0D1628] hover:text-white no-underline"
          >
            <span>Let&apos;s Talk</span>
            <ArrowRight className="h-3.5 w-3.5 text-[#67C3FF] transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        </div>

        {/* Mobile Menu Trigger */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((open) => !open)}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-[#080C14] text-[#F4F7FC] cursor-pointer"
          >
            {isMobileMenuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </nav>

      <MobileNavDrawer
        isOpen={isMobileMenuOpen}
        items={navItems}
        onClose={() => setIsMobileMenuOpen(false)}
      />
    </header>
  )
}
