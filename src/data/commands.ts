import {
  BookOpen,
  Code2,
  Cpu,
  FileText,
  FolderGit2,
  Home,
  Mail,
  ShieldCheck,
  Terminal,
  User,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { personalBrand } from './profile'

export type CommandItem = {
  id: string
  label: string
  description: string
  group: string
  keywords: string
  icon: LucideIcon
  action: 'route' | 'external'
  target: string
}

export const commandItems: CommandItem[] = [
  { id: 'nav-home', label: 'Home', description: 'Main portfolio overview', group: 'Pages', keywords: 'home start overview', icon: Home, action: 'route', target: '/' },
  { id: 'nav-work', label: 'Work', description: 'All products, tools and engineering systems', group: 'Pages', keywords: 'work projects portfolio', icon: FolderGit2, action: 'route', target: '/work' },
  { id: 'nav-lab', label: 'The Engineering Lab', description: 'Hardware, robotics, vision and Physical AI', group: 'Pages', keywords: 'lab hardware robotics nightsight physical ai', icon: Cpu, action: 'route', target: '/lab' },
  { id: 'nav-notes', label: 'Build Notes', description: 'Technical journal and learnings', group: 'Pages', keywords: 'notes articles journal writing', icon: BookOpen, action: 'route', target: '/notes' },
  { id: 'nav-about', label: 'About', description: 'Background, education and principles', group: 'Pages', keywords: 'about bio education experience skills', icon: User, action: 'route', target: '/about' },
  { id: 'nav-contact', label: 'Contact', description: 'Send a message or open direct channels', group: 'Pages', keywords: 'contact email message', icon: Mail, action: 'route', target: '/contact' },
  { id: 'project-scandium-assistant', label: 'Scandium Assistant', description: 'Local-first desktop AI assistant (AI Product)', group: 'Flagship Case Studies', keywords: 'scandium desktop ai assistant ollama', icon: Terminal, action: 'route', target: '/projects/scandium-assistant' },
  { id: 'project-secret-leak-detector', label: 'Secret Leak Detector', description: 'DETECT → PROVE → TRACE → FIX → RESCAN', group: 'Flagship Case Studies', keywords: 'secret leak detector security git cli', icon: ShieldCheck, action: 'route', target: '/projects/secret-leak-detector' },
  { id: 'project-iol', label: 'IOL Language & Runtime', description: 'Machine-native .ai IR, NIR and Rust VM', group: 'Flagship Case Studies', keywords: 'iol rust compiler language vm', icon: Code2, action: 'route', target: '/projects/iol' },
  { id: 'github', label: 'GitHub Profile', description: 'Repositories and contribution timeline', group: 'Links', keywords: 'github source code', icon: FolderGit2, action: 'external', target: personalBrand.githubUrl },
  { id: 'resume', label: 'Download CV', description: 'Open the latest PDF resume', group: 'Links', keywords: 'cv resume pdf', icon: FileText, action: 'external', target: personalBrand.resumeUrl },
]
