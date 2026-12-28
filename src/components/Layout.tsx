import React from 'react'
import { Navbar } from './Navbar'
import { Footer } from './Footer'
import { AmbientNeuralField } from './neural/AmbientNeuralField'

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="relative min-h-screen w-full bg-black text-[#F4F7FC] flex flex-col font-sans antialiased">
      <AmbientNeuralField />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#387BFF] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main-content" tabIndex={-1} className="relative z-10 flex-1 outline-none">
        {children}
      </main>
      <Footer />
    </div>
  )
}
