import { ArrowUpRight } from 'lucide-react'

const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="signoff">
      <a href="#home" className="wordmark">lakshith<b>.</b>dev</a>
      <span>© {year} Lakshith Reddy. All rights reserved.</span>
      <a href="https://github.com/MokuLakshithReddy" target="_blank" rel="noreferrer">GitHub <ArrowUpRight /></a>
      <a href="https://www.linkedin.com/in/lakshith-reddy/" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight /></a>
    </footer>
  )
}
