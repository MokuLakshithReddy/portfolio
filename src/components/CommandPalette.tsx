import React, { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useNavigate } from 'react-router-dom'
import { ArrowUpRight, Command, Search, X } from 'lucide-react'
import { commandItems, type CommandItem } from '../data/commands'

export function CommandPalette() {
  const navigate = useNavigate()
  const [isOpen, setIsOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const dialogRef = useRef<HTMLDivElement>(null)

  const filteredItems = useMemo(() => {
    const normalized = query.trim().toLowerCase()
    if (!normalized) return commandItems
    return commandItems.filter((item) =>
      `${item.label} ${item.description} ${item.group} ${item.keywords}`.toLowerCase().includes(normalized),
    )
  }, [query])

  useEffect(() => {
    const handleGlobalKeyDown = (event: KeyboardEvent) => {
      if (((event.metaKey || event.ctrlKey) || event.altKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setIsOpen((current) => !current)
      } else if (event.key === 'Escape') {
        setIsOpen(false)
      }
    }
    window.addEventListener('keydown', handleGlobalKeyDown)
    return () => window.removeEventListener('keydown', handleGlobalKeyDown)
  }, [])

  useEffect(() => {
    if (!isOpen) return
    setQuery('')
    setActiveIndex(0)
    const frame = window.requestAnimationFrame(() => inputRef.current?.focus())
    return () => window.cancelAnimationFrame(frame)
  }, [isOpen])

  useEffect(() => {
    setActiveIndex(0)
  }, [query])

  const executeCommand = (item: CommandItem) => {
    setIsOpen(false)
    if (item.action === 'route') {
      navigate(item.target)
      return
    }
    window.open(item.target, '_blank', 'noopener,noreferrer')
  }

  const handleInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.nativeEvent.isComposing || event.keyCode === 229) return
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setActiveIndex((current) => Math.min(current + 1, filteredItems.length - 1))
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActiveIndex((current) => Math.max(current - 1, 0))
    } else if (event.key === 'Enter' && filteredItems[activeIndex]) {
      event.preventDefault()
      executeCommand(filteredItems[activeIndex])
    }
  }

  const handleDialogKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'Tab') return
    const focusable = dialogRef.current?.querySelectorAll<HTMLElement>('input:not([disabled]), button:not([disabled])')
    if (!focusable?.length) return
    const first = focusable[0]
    const last = focusable[focusable.length - 1]
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first.focus()
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[120] flex items-start justify-center bg-[#05080D]/80 px-4 pt-[12vh] backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsOpen(false)}
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label="Portfolio command palette"
            onKeyDown={handleDialogKeyDown}
            onClick={(event) => event.stopPropagation()}
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-xl overflow-hidden rounded-xl border border-[#AAB5C4]/20 bg-[#101722] shadow-[0_24px_80px_rgba(0,0,0,0.65)]"
          >
            <div className="flex items-center gap-3 border-b border-[#AAB5C4]/12 px-4 py-3.5">
              <Search className="h-4 w-4 shrink-0 text-[#56A5FF]" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onKeyDown={handleInputKeyDown}
                placeholder="Jump to pages, case studies, or Lab experiments..."
                aria-label="Search portfolio commands"
                className="w-full bg-transparent text-[14px] text-[#F1F3F6] placeholder:text-[#8D9BAE] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close command palette"
                className="inline-flex h-8 w-8 items-center justify-center rounded border border-[#AAB5C4]/15 bg-[#171E29] text-[#AAB5C4] transition-colors hover:text-[#F1F3F6] cursor-pointer"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="max-h-[55vh] overflow-y-auto p-2 scrollbar-thin">
              {filteredItems.length === 0 ? (
                <div className="px-4 py-8 text-center font-mono-tech text-[12.5px] text-[#8D9BAE]">
                  No matching destinations for &ldquo;{query}&rdquo;.
                </div>
              ) : (
                filteredItems.map((item, index) => {
                  const Icon = item.icon
                  const isActive = index === activeIndex
                  return (
                    <button
                      key={item.id}
                      type="button"
                      data-command-id={item.id}
                      onMouseEnter={() => setActiveIndex(index)}
                      onClick={() => executeCommand(item)}
                      className={`flex min-h-[44px] w-full items-center justify-between gap-3 rounded-lg px-3.5 py-2.5 text-left transition-colors cursor-pointer ${
                        isActive ? 'bg-[#202B3A] text-[#F1F3F6]' : 'text-[#AAB5C4] hover:bg-[#171E29]'
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span
                          className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border ${
                            isActive
                              ? 'border-[#387BFF]/60 bg-[#387BFF]/15 text-[#56A5FF]'
                              : 'border-[#AAB5C4]/12 bg-[#171E29] text-[#8D9BAE]'
                          }`}
                        >
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <div className="truncate text-[13.5px] font-medium text-[#F1F3F6]">{item.label}</div>
                          <div className="truncate font-mono-tech text-[11px] text-[#8D9BAE]">{item.description}</div>
                        </div>
                      </div>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-[#56A5FF]" aria-hidden="true" />
                    </button>
                  )
                })
              )}
            </div>

            <div className="flex items-center justify-between border-t border-[#AAB5C4]/10 bg-[#0B0F16] px-4 py-2 font-mono-tech text-[10.5px] text-[#8D9BAE]">
              <span className="inline-flex items-center gap-1.5">
                <Command className="h-3 w-3 text-[#56A5FF]" aria-hidden="true" />
                Up/Down to navigate · Enter to open
              </span>
              <span>Esc to close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
