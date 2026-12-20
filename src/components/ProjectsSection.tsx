import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, ArrowRight, Layers, ShieldCheck, GitBranch, Mic, MapPin, QrCode, Monitor, Terminal, Check } from 'lucide-react'
import { caseStudies, type CaseStudy } from '../data/caseStudies'

const filters = ['All', 'AI', 'Security', 'Full stack', 'Open source']
const categories: Record<string, string[]> = {
  'secret-leak-detector': ['Security'],
  'scandium-assistant': ['AI', 'Open source'],
  'campus-connect': ['Full stack', 'Open source'],
  'local-ai-execution-agent': ['AI', 'Security'],
  thinkmate: ['AI', 'Full stack'],
  'cluely-copilot': ['AI'],
  'autonomous-ai-coding-orchestrator': ['AI'],
  'bluecarbon-registry': ['Full stack', 'Open source'],
}

function Illustration({ slug }: { slug: string }) {
  const [fixed, setFixed] = useState(false)
  switch (slug) {
    case 'secret-leak-detector':
      return <div className="editor">
        <div><span>● ● ●</span> &nbsp; config.ts</div>
        <code><i>01</i> export const config = {'{'}</code>
        <code><i>02</i> &nbsp; token: <mark>{fixed ? 'process.env.TOKEN' : '"demo_token"'}</mark></code>
        <code><i>03</i> {'}'}</code>
        <footer><ShieldCheck size={17} /> {fixed ? 'Sample fixed' : 'Hardcoded token'}
          <button onClick={() => setFixed(!fixed)}>{fixed ? 'Reset' : 'Try fix'}</button>
        </footer>
      </div>
    case 'scandium-assistant':
      return <div className="recorder"><Mic size={21} /><strong>Scandium</strong>
        <div>{Array.from({length: 42}, (_, i) => <i key={i} style={{height: 6 + 32 * Math.sin(i * .71) ** 2, animationDelay: -i * .11 + 's'}} />)}</div>
        <small>Transcript &nbsp; / &nbsp; Meeting notes</small></div>
    case 'campus-connect':
      return <div className="ticket"><small>CAMPUS CONNECT &nbsp; / &nbsp; ENTRY</small><b>Tech meetup</b>
        <span>Campus auditorium</span><QrCode size={54} /></div>
    case 'local-ai-execution-agent':
      return <div className="editor"><div><Terminal size={16} /> Local runner</div>
        <code>$ run --isolated</code><code>› Checking permissions</code><code>› Running tests</code><code className="ok">✓ Verification complete</code></div>
    case 'thinkmate':
      return <div className="thought"><b>Which design scales?</b><span>Compare the trade-offs</span><small>Cost &nbsp; · &nbsp; Speed &nbsp; · &nbsp; Risk</small></div>
    case 'cluely-copilot':
      return <div className="overlay-demo"><Monitor size={92} strokeWidth={1} /><b>✦ &nbsp; Screen context</b><span>Summarise this window ↗</span></div>
    case 'bluecarbon-registry':
      return <div className="wetland"><MapPin size={37} /><b>Plot 07 &nbsp; / &nbsp; Mangroves</b></div>
    default:
      return <div className="pipeline"><span><Layers />Plan</span><span><GitBranch />Build</span><span><Check />Verify</span></div>
  }
}

function ProjectCard({ project }: { project: CaseStudy }) {
  const [step, setStep] = useState(0)
  const [expanded, setExpanded] = useState(false)
  const link = project.links[0]
  const stage = project.workflow[step]
  return (
    <article className="work-card" data-project={project.slug}>
      <div className={'showcase ' + project.slug}>
        <small>FIG. {project.number} &nbsp; / &nbsp; CONCEPT PREVIEW</small>
        <Illustration slug={project.slug} />
      </div>
      <div className="work-copy">
        <div className="work-meta">
          <span>{project.sourceVisibility}</span>
          {link && <a href={link.url} target="_blank" rel="noopener noreferrer">{link.label} <ArrowUpRight size={15} /></a>}
        </div>
        <h3><Link to={'/projects/' + project.slug}>{project.title}</Link></h3>
        <p>{project.subtitle}.</p>
        <div className="stack">{project.technologies.slice(0, 4).map(tool => <span key={tool}>{tool}</span>)}</div>
        <div className="work-actions">
          <Link to={'/projects/' + project.slug}>Read Case Study <ArrowRight size={16} /></Link>
          {stage && <button aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
            {expanded ? '− Close' : '+ Workflow'}
          </button>}
        </div>
        {expanded && stage && <div className="stages">
          <div>{project.workflow.map((item, i) =>
            <button key={item.step} aria-pressed={step === i} aria-label={item.title} onClick={() => setStep(i)}>{i + 1}</button>)}</div>
          <div aria-live="polite"><strong>{stage.title}</strong><p>{stage.description}</p></div>
        </div>}
      </div>
    </article>
  )
}

export function ProjectsSection() {
  const [filter, setFilter] = useState('All')
  const projects = caseStudies.filter(item => filter === 'All' || categories[item.slug]?.includes(filter))
  return (
    <section id="projects" className="studio-section">
      <span className="kicker">// 01 &nbsp; Selected engineering work</span>
      <h2>Featured Projects</h2>
      <div className="filters" role="group" aria-label="Filter projects">
        {filters.map(label => <button key={label} aria-pressed={filter === label} onClick={() => setFilter(label)}>{label}</button>)}
        <span aria-live="polite">{projects.length} of {caseStudies.length} projects</span>
      </div>
      <div className="work-grid">
        {projects.map(project => <ProjectCard key={project.slug} project={project} />)}
      </div>
    </section>
  )
}
