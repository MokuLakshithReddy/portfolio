import { useEffect, useRef, useState } from 'react'
import { Menu, X, Moon, Sun, Search, ArrowUpRight } from 'lucide-react'

import { portrait } from './HeroSection'

const links = ['Projects', 'About', 'Experience', 'Achievements', 'Skills', 'Blog', 'Contact']

export function ThemeSwitch() {
  const [dark, setDark] = useState(document.documentElement.dataset.theme === 'dark')
  function toggle() {
    const apply = () => {
      const theme = dark ? 'light' : 'dark'
      document.documentElement.dataset.theme = theme
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#f9f8f3' : '#0e0f0d')
      setDark(!dark)
      try { localStorage.setItem('lr-theme', theme) } catch { /* private browsing */ }
    }
    if (document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.startViewTransition(apply)
    } else apply()
  }
  return <button aria-label="Dark mode" aria-pressed={dark} onClick={toggle}>{dark ? <Sun /> : <Moon />}</button>
}

export function Navbar({ activeSection, onNavigate }: {
  activeSection?: string
  onNavigate?: (id: string) => void
}) {
  const [open, setOpen] = useState(false)
  const menu = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!open) return
    function dismiss(event: PointerEvent) {
      if (event.target instanceof Node && !menu.current?.closest('nav')?.contains(event.target)) setOpen(false)
    }
    function escape(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setOpen(false)
        menu.current?.focus()
      }
    }
    window.addEventListener('keydown', escape)
    window.addEventListener('pointerdown', dismiss)
    return () => {
      window.removeEventListener('keydown', escape)
      window.removeEventListener('pointerdown', dismiss)
    }
  }, [open])

  const items = links.map(label => {
    const id = label.toLowerCase()
    return <a key={id} href={'#' + id} aria-current={activeSection === id ? 'location' : undefined}
      onClick={e => {
        setOpen(false)
        if (onNavigate) {
          e.preventDefault()
          onNavigate(id)
        }
      }}>{label}<ArrowUpRight /></a>
  })
  return (
    <nav className="studio-nav" aria-label="Primary navigation"
      onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false) }}>
      <a href="#home" aria-label="Lakshith Reddy — go to homepage" onClick={() => setOpen(false)}>
        <span className="avatar-disc"><img src={portrait} alt="" /></span>
        <span className="wordmark">lakshith<b>.</b>dev</span>
      </a>
      <div className="nav-tools">
        <button aria-label="Open portfolio command palette (Alt K or Control or Command K)"
          onClick={() => { setOpen(false); window.dispatchEvent(new Event('portfolio-search')) }}>
          <Search />
        </button>
        <ThemeSwitch />
        <a href="#contact" onClick={() => setOpen(false)}>Get in touch <ArrowUpRight /></a>
        <button ref={menu} aria-controls="mobile-navigation" aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && <div id="mobile-navigation">{items}</div>}
    </nav>
  )
}
