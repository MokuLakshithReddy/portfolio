export interface IdentityPillar {
  number: string
  title: string
  summary: string
  focus: string[]
}

export interface ApproachPrinciple {
  number: string
  title: string
  summary: string
  details: string
  artifactLabel: string
}

export interface ExperienceItem {
  role: string
  organization: string
  period: string
  type: 'leadership' | 'professional' | 'independent'
  points: string[]
  link?: string
}

export interface SkillGroup {
  title: string
  subtitle: string
  items: string[]
}

export const personalBrand = {
  name: 'Lakshith Reddy',
  monogram: 'LAKSHITH.',
  descriptor: 'AI & ML Student | Product Builder',
  eyebrow: 'AI & ML STUDENT / PRODUCT BUILDER',
  headline: 'I turn ambitious ideas into working products.',
  description:
    'Building at the intersection of AI, software engineering and experimental technology. Focused on solving real problems, understanding complex systems and creating products people can actually use.',
  heroDescription:
    'Building at the intersection of AI, software engineering and experimental technology. Focused on solving real problems and creating products people can actually use.',
  motto: 'Think disruptive. Build relentlessly.',
  email: 'contact@lakshithreddy.dev',
  githubUrl: 'https://github.com/MokuLakshithReddy',
  linkedinUrl: 'https://www.linkedin.com/in/lakshith-reddy/',
  resumeUrl: '/Lakshith_Reddy_CV.pdf',
  location: 'Hyderabad, India',
  education: {
    degree: 'Bachelor of Technology — Artificial Intelligence & Machine Learning',
    institution: 'Malla Reddy Vishwavidyapeeth',
    expectedGraduation: '2029',
    standing: 'Undergraduate Student (B.Tech AI & ML)',
    focus: 'Artificial Intelligence, Machine Learning, System Architecture, Developer Tooling & Applied Robotics',
  },
}

export const identityPillars: IdentityPillar[] = [
  {
    number: '01',
    title: 'Product Builder',
    summary:
      'I identify concrete friction in daily workflows, explore product opportunities, and turn raw concepts into usable applications people can run and test.',
    focus: ['Problem Framing', 'User Workflows', 'End-to-End Delivery'],
  },
  {
    number: '02',
    title: 'Engineer',
    summary:
      'I care deeply about system architecture, clean technical trade-offs, security boundaries, debugging root causes, and writing tests that verify real behavior.',
    focus: ['System Architecture', 'Verification & Testing', 'Security Boundaries'],
  },
  {
    number: '03',
    title: 'Future Founder',
    summary:
      'I think beyond isolated code — evaluating user needs, distribution surfaces, sustainability, and the long-term impact of building meaningful technology.',
    focus: ['Product Thinking', 'Practical Impact', 'Long-Term Vision'],
  },
]

export const engineeringPrinciples: ApproachPrinciple[] = [
  {
    number: '01',
    title: 'Understand the problem.',
    summary:
      'Start from real workflow friction, user constraints, and failure modes before writing a line of application code.',
    details:
      'Define what breaks in existing tools, distinguish symptoms from root causes, and clarify the exact problem boundary.',
    artifactLabel: 'Problem Spec & Constraints',
  },
  {
    number: '02',
    title: 'Design the system.',
    summary:
      'Architect clear module contracts, security boundaries, and failure-handling paths rather than stitching fragile demos together.',
    details:
      'Map data flows, isolate untrusted execution, choose appropriate runtimes, and make trade-offs explicit.',
    artifactLabel: 'Architecture & Contracts',
  },
  {
    number: '03',
    title: 'Build, test and improve.',
    summary:
      'Ship working implementations backed by automated tests, honest limitation notes, and iterative refinement from real usage.',
    details:
      'Verify behavior across unit, integration, and browser/runtime checks — never treat unverified claims as finished work.',
    artifactLabel: 'Verified Execution & Iteration',
  },
]

export const experiences: ExperienceItem[] = [
  {
    role: 'Managing Director',
    organization: 'Fly Axis Overseas',
    period: 'Current Role',
    type: 'leadership',
    points: [
      'Contributing to organizational direction, operational execution, and structured growth initiatives.',
      'Coordinating decision-making across business workflows and client-facing delivery.',
    ],
  },
  {
    role: 'Business Development & Social Media',
    organization: 'AvlokAI',
    period: 'Prior Role',
    type: 'professional',
    points: [
      'Supported business development, structured lead generation, client outreach, and digital content operations.',
      'Bridged technical product positioning with external communication.',
    ],
  },
  {
    role: 'Independent Software & Systems Builder',
    organization: 'Personal Engineering Projects',
    period: 'Ongoing',
    type: 'independent',
    points: [
      'Designing and shipping desktop AI assistants, developer security tooling, agentic execution sandboxes, and language runtime prototypes.',
      'Practicing evidence-driven engineering with automated CI pipelines, threat modeling, and transparent limitation tracking.',
    ],
  },
]

export const verifiedSkills: SkillGroup[] = [
  {
    title: 'AI Systems & Applied ML',
    subtitle: 'Local inference, orchestration & retrieval',
    items: [
      'LLM Application Engineering',
      'Local Inference (Ollama / whisper.cpp)',
      'AI Agent Workflows',
      'Retrieval-Augmented Generation (TF-IDF / RAG)',
      'Audio VAD Pipelines',
      'Machine Learning Foundations',
    ],
  },
  {
    title: 'Languages & Runtimes',
    subtitle: 'Web, desktop & systems foundations',
    items: [
      'TypeScript',
      'JavaScript',
      'Python',
      'Rust (Language & VM Tooling)',
      'SQL',
      'HTML5 & CSS3',
    ],
  },
  {
    title: 'Frontend & Desktop',
    subtitle: 'Interactive interfaces & cross-process apps',
    items: [
      'React',
      'Next.js',
      'Electron',
      'Tailwind CSS',
      'Vite',
      'Accessible UI Architecture',
    ],
  },
  {
    title: 'Backend, Security & Infra',
    subtitle: 'APIs, persistence & isolation boundaries',
    items: [
      'Node.js',
      'FastAPI / Fastify',
      'PostgreSQL & Supabase',
      'SQLite',
      'Docker Isolation',
      'VS Code Extension API',
      'Git Hooks & Static AST Analysis',
    ],
  },
]

export const openSourceActivity = {
  mergedContributions: [
    {
      project: 'Apache Fineract',
      summary: 'Correlation ID support',
    },
    {
      project: 'Photocraft',
      summary: 'Nearest-neighbor image sampling',
    },
    {
      project: 'XERJ',
      summary: 'Query operator parsing',
    },
    {
      project: 'Libreswan',
      summary: 'Automatic page titles',
    },
  ],
  hackathon: {
    title: 'Second Place — VNR Convergence Software Hackathon',
    detail: 'Collaborated with team members to build and present a working software solution under competition time constraints.',
  },
  xerjCorpus: {
    title: 'XERJ Corpus Hub Contributor',
    detail: 'Indexed CampusConnect as a searchable reference corpus on XERJ Hub with source attribution.',
    profileUrl: 'https://hub.xerj.org/contributors/MokuLakshithReddy',
    corpusUrl: 'https://hub.xerj.org/corpus/mokulakshithreddy--campus-connect',
  },
}
