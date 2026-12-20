import { useState } from 'react'
import { Link } from 'react-router-dom'
import { caseStudies } from '../data/caseStudies'

const topics = [
  ['whoami', 'AI/ML undergraduate at Malla Reddy Vishwavidyapeeth, class of 2029. I build software independently and manage Fly Axis Overseas.', '#experience', 'education background university experience work study studies about name lakshith'],
  ['projects', 'Browse all eight projects or type a title to jump to its case study.', '#projects', 'portfolio apps builds'],
  ['skills', 'I use TypeScript, React, Python, FastAPI, PostgreSQL and Supabase across my projects.', '#skills', 'stack tools languages technologies'],
  ['achievements', 'My team placed second at VNR Convergence. My work also includes seven featured merged pull requests and a published editor extension.', '#achievements', 'award hackathon contributions'],
  ['github', 'Explore my repositories and open-source work.', 'https://github.com/MokuLakshithReddy', 'repos profile'],
  ['resume', 'Open my CV as a PDF.', '/Lakshith_Reddy_CV.pdf', 'cv download'],
  ['contact', 'Use my contact form or connect on LinkedIn.', '#contact', 'hire email linkedin'],
  ...caseStudies.map(p => [p.title, p.projectOutcome, '/projects/' + p.slug, p.technologies.join(' ') + ' ' + p.subtitle]),
]

function answer(query: string) {
  const text = query.trim().toLowerCase().replace(/^\$\s*/, '')
  if (!text || text === 'help') return ['help', 'Try whoami, projects, skills, achievements, github, resume, contact or a project name.', '']
  const words = new Set(text.match(/[a-z0-9]+/g))
  let best = 0
  let result = ['No match', 'Try a project name or type help to see the commands.', '']
  for (const topic of topics) {
    const [title, , , keywords] = topic
    const tokens = title.toLowerCase().split(/\W+/)
    const extras = keywords.toLowerCase().split(/\W+/)
    let score = title.toLowerCase() === text ? 100 : 0
    for (const word of words) {
      if (['a','an','and','for','the','with','how','to','my','is','your','what','i','in','of','do','you'].includes(word)) continue
      if (tokens.includes(word)) score += 5
      else if (extras.includes(word)) score += 1
    }
    if (score > best) {
      best = score
      result = topic
    }
  }
  return result
}

export function About() {
  const [query, setQuery] = useState('')
  const [reply, setReply] = useState(answer('help'))
  const [title, message, url] = reply
  return (
    <section id="about" className="studio-section about-grid">
      <div>
        <span className="kicker">// Behind the projects</span>
        <h2>About me</h2>
        <p>I’m Lakshith, an AI and machine learning student at Malla Reddy Vishwavidyapeeth. I also manage day-to-day operations at Fly Axis Overseas.</p>
        <p>I like building tools that give people a way to check what software is doing. That thread connects my VS Code extension, which flags exposed credentials, and my AI agents, which verify code changes.</p>
        <details><summary>Recruiter view ↗</summary>
          <p>B.Tech AI & ML · Expected 2029<br />TypeScript · React · AI applications</p>
          <a href="/Lakshith_Reddy_CV.pdf">Resume PDF ↗</a>
          {caseStudies.slice(0, 3).map(p => <Link key={p.slug} to={'/projects/' + p.slug}>{p.title} →</Link>)}
          <a href="#contact">Contact me →</a>
        </details>
      </div>
      <div className="console-panel">
        <small>● &nbsp; PORTFOLIO TERMINAL</small>
        <h3>Ask Lakshith</h3>
        <p>Search my portfolio locally by topic or command.</p>
        <form onSubmit={e => { e.preventDefault(); setReply(answer(query)) }}>
          <span>$</span><input aria-label="Ask Lakshith" maxLength={160} placeholder="Try “Secret Leak Detector”" value={query} onChange={e => setQuery(e.target.value)} />
          <button>Run ↵</button>
        </form>
        <div>{['whoami', 'skills', 'projects', 'help'].map(cmd =>
          <button key={cmd} onClick={() => { setQuery(cmd); setReply(answer(cmd)) }}>{cmd}</button>)}</div>
        <output aria-live="polite"><strong>{title}</strong>{message}
          {url && (url.startsWith('/projects/') ? <Link to={url}>Read case study →</Link> : <a href={url}>Open {title} ↗</a>)}
        </output>
      </div>
    </section>
  )
}
