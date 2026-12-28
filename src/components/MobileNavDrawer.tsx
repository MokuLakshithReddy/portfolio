import React from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { NavLink } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { personalBrand } from '../data/profile'

interface MobileNavDrawerProps {
  isOpen: boolean
  items: { label: string; to: string }[]
  onClose: () => void
}

export const MobileNavDrawer: React.FC<MobileNavDrawerProps> = ({ isOpen, items, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="mobile-navigation"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="border-b border-white/[0.1] bg-black/95 px-5 pb-6 pt-3 backdrop-blur-xl md:hidden"
        >
          <div className="mb-3 font-mono-tech text-[10.5px] uppercase tracking-[0.16em] text-[#8D9BAE]">
            Navigation
          </div>
          <div className="space-y-1.5">
            {[...items, { label: 'Contact', to: '/contact' }].map((item, idx) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex min-h-[44px] items-center justify-between rounded-lg border px-4 py-3 text-[15px] font-medium no-underline transition-colors ${
                    isActive
                      ? 'border-[#387BFF]/45 bg-[#171E29] text-[#F1F3F6]'
                      : 'border-[#AAB5C4]/10 bg-[#101722]/70 text-[#AAB5C4] hover:text-[#F1F3F6]'
                  }`
                }
              >
                <span className="flex items-center gap-3">
                  <span className="font-mono-tech text-[11px] text-[#56A5FF]">0{idx + 1}</span>
                  <span>{item.label}</span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#8D9BAE]" aria-hidden="true" />
              </NavLink>
            ))}
          </div>

          <div className="mt-4 flex items-center gap-2 border-t border-[#AAB5C4]/10 pt-4">
            <a
              href={personalBrand.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[44px] flex-1 items-center justify-center rounded-lg border border-[#AAB5C4]/14 bg-[#101722] font-mono-tech text-[12px] text-[#AAB5C4] no-underline hover:text-[#F1F3F6]"
            >
              GitHub
            </a>
            <a
              href={personalBrand.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[44px] flex-1 items-center justify-center rounded-lg border border-[#AAB5C4]/14 bg-[#101722] font-mono-tech text-[12px] text-[#AAB5C4] no-underline hover:text-[#F1F3F6]"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${personalBrand.email}`}
              className="flex min-h-[44px] flex-1 items-center justify-center rounded-lg border border-[#387BFF]/35 bg-[#387BFF]/12 font-mono-tech text-[12px] text-[#56A5FF] no-underline"
            >
              Email
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
