export type BrainRegionId = 'think' | 'build' | 'create' | 'learn' | 'experiment'

export type BrainInteractionState =
  | 'IDLE'
  | 'POINTER_HOVER'
  | 'REGION_HOVER'
  | 'REGION_CLICK'
  | 'REGION_TRANSITION'
  | 'EXIT'

export interface BrainRegionLink {
  label: string
  to: string
  external?: boolean
}

export interface BrainRegionSpec {
  id: BrainRegionId
  index: string
  panelTitle: string
  panelSubtitle: string
  regionCode: string
  regionLabel: string
  regionSubtitle: string
  anatomicalZone: string
  accentHex: string
  accentGlowHex: string
  /** Normalized anatomical seed in brain local space (-1.2 .. +1.2) */
  seedPoint: [number, number, number]
  /** Target camera azimuth/elevation offsets & zoom for smooth focus */
  cameraOffset: {
    position: [number, number, number]
    lookAt: [number, number, number]
  }
  /** Desktop panel position percentages + leader target */
  panelLayout: {
    positionClass: string
    lineStart: [number, number]
    lineBend: [number, number]
    lineEnd: [number, number]
  }
  description: string
  highlights: string[]
  featuredItems: string[]
  links: BrainRegionLink[]
}

export const BRAIN_REGIONS: BrainRegionSpec[] = [
  {
    id: 'think',
    index: '01',
    panelTitle: 'Product Thinking',
    panelSubtitle: 'Ideas. Strategy. Innovation.',
    regionCode: 'REGION 01 · FRONTAL',
    regionLabel: 'THINK',
    regionSubtitle: 'Product Thinking',
    anatomicalZone: 'Anterior Frontal Lobe (Metaphor)',
    accentHex: '#67C3FF',
    accentGlowHex: '#387BFF',
    seedPoint: [-0.22, 0.25, -0.78],
    cameraOffset: {
      position: [-2.85, 0.38, -0.75],
      lookAt: [-0.12, 0.08, -0.25],
    },
    panelLayout: {
      positionClass: 'xl:top-[10%] xl:left-[1%] 2xl:left-[2%]',
      lineStart: [24, 18],
      lineBend: [32, 18],
      lineEnd: [38, 33],
    },
    description:
      'Framing messy real-world friction into clear user workflows, decision models, and practical software products that earn trust.',
    highlights: [
      'Product ideas & user problem framing',
      'Trade-off & workflow decision strategy',
      'End-to-end execution from prototype to usable release',
    ],
    featuredItems: ['Scandium Assistant', 'ThinkMate', 'Product Strategy'],
    links: [
      { label: 'Explore Scandium Case Study', to: '/projects/scandium-assistant' },
      { label: 'View All AI Products', to: '/work?category=AI+Products' },
    ],
  },
  {
    id: 'create',
    index: '02',
    panelTitle: 'Creativity',
    panelSubtitle: 'Design. Explore. Imagine.',
    regionCode: 'REGION 03 · RIGHT HEMISPHERE',
    regionLabel: 'CREATE',
    regionSubtitle: 'Creativity & Innovation',
    anatomicalZone: 'Superior Parietal & Right Cortex (Metaphor)',
    accentHex: '#A78BFA',
    accentGlowHex: '#8A5CFF',
    seedPoint: [-0.24, 0.36, 0.26],
    cameraOffset: {
      position: [2.75, 0.72, 1.85],
      lookAt: [0.16, 0.16, 0.08],
    },
    panelLayout: {
      positionClass: 'xl:top-[5%] xl:right-[4%] 2xl:right-[6%]',
      lineStart: [64, 14],
      lineBend: [58, 14],
      lineEnd: [52, 27],
    },
    description:
      'Combining restrained editorial craft, spatial visual metaphors, and interactive systems that turn technical depth into memorable interfaces.',
    highlights: [
      'UI/UX clarity & interactive system diagrams',
      'Visual exploration & motion choreography',
      'Innovative technical storytelling without hype',
    ],
    featuredItems: ['Interactive Neural Systems', 'Engineering Schematics', 'Motion Design'],
    links: [
      { label: 'Explore Creative Lab', to: '/lab' },
      { label: 'Personal Philosophy & Story', to: '/about' },
    ],
  },
  {
    id: 'build',
    index: '03',
    panelTitle: 'Engineering',
    panelSubtitle: 'Build. Optimize. Scale.',
    regionCode: 'REGION 02 · LEFT HEMISPHERE',
    regionLabel: 'BUILD',
    regionSubtitle: 'Engineering & Execution',
    anatomicalZone: 'Left Lateral Cortex (Metaphor)',
    accentHex: '#387BFF',
    accentGlowHex: '#56A5FF',
    seedPoint: [-0.58, 0.08, 0.04],
    cameraOffset: {
      position: [-3.2, 0.28, 0.85],
      lookAt: [-0.22, 0.02, 0.02],
    },
    panelLayout: {
      positionClass: 'xl:bottom-[20%] xl:left-[1%] 2xl:left-[2%]',
      lineStart: [24, 68],
      lineBend: [31, 68],
      lineEnd: [38, 54],
    },
    description:
      'Writing deterministic compilers, security scanners, fail-closed CI hooks, and multi-process desktop runtimes verified with real test suites.',
    highlights: [
      'Systems architecture & deterministic debugging',
      'Security boundaries & Secret Leak Detector (DETECT → RESCAN)',
      'Language design & Rust VM execution (IOL)',
    ],
    featuredItems: ['Secret Leak Detector', 'IOL Language & Runtime', 'Local Execution Agent'],
    links: [
      { label: 'Secret Leak Detector Case Study', to: '/projects/secret-leak-detector' },
      { label: 'IOL Language Architecture', to: '/projects/iol' },
    ],
  },
  {
    id: 'learn',
    index: '04',
    panelTitle: 'Learning',
    panelSubtitle: 'Learn. Improve. Grow.',
    regionCode: 'REGION 04 · POSTERIOR',
    regionLabel: 'LEARN',
    regionSubtitle: 'Knowledge & Memory',
    anatomicalZone: 'Posterior Temporo-Occipital Junction (Metaphor)',
    accentHex: '#FFB156',
    accentGlowHex: '#F59E0B',
    seedPoint: [-0.18, -0.08, 0.56],
    cameraOffset: {
      position: [-1.45, 0.15, 3.15],
      lookAt: [0.06, -0.05, 0.22],
    },
    panelLayout: {
      positionClass: 'xl:bottom-[19%] xl:right-[4%] 2xl:right-[6%]',
      lineStart: [64, 69],
      lineBend: [59, 69],
      lineEnd: [54, 57],
    },
    description:
      'Continuous learning across AI & ML fundamentals at Malla Reddy Vishwavidyapeeth (2029), systems internals, and honest build retrospectives.',
    highlights: [
      'B.Tech AI & ML foundations & research reading',
      'Open-source lessons & technical build notes',
      'Iterating from failure modes and test feedback',
    ],
    featuredItems: ['Malla Reddy Vishwavidyapeeth', 'Build Notes Journal', 'Open-Source Timeline'],
    links: [
      { label: 'Open Build Notes', to: '/notes' },
      { label: 'Background & Education', to: '/about' },
    ],
  },
  {
    id: 'experiment',
    index: '05',
    panelTitle: 'Experiments',
    panelSubtitle: 'Prototype. Test. Discover.',
    regionCode: 'REGION 05 · LOWER BRAIN',
    regionLabel: 'EXPERIMENT',
    regionSubtitle: 'Experiments & Discovery',
    anatomicalZone: 'Cerebellar & Brainstem Region (Metaphor)',
    accentHex: '#56A5FF',
    accentGlowHex: '#387BFF',
    seedPoint: [-0.04, -0.58, 0.34],
    cameraOffset: {
      position: [-2.35, -0.72, 2.35],
      lookAt: [-0.04, -0.35, 0.14],
    },
    panelLayout: {
      positionClass: 'xl:bottom-[2%] xl:left-[47%] xl:-translate-x-1/2',
      lineStart: [47, 84],
      lineBend: [47, 74],
      lineEnd: [48, 67],
    },
    description:
      'Stepping beyond pure software into optics, embedded robotics actuation, real-time object detection triggers, and Physical AI simulations.',
    highlights: [
      'NightSight low-light visor optical prototypes',
      'Mobile-controlled robotics & telemetry loops',
      'Smart object detection & Physical AI safety gates',
    ],
    featuredItems: ['NightSight', 'Robotics', 'Smart Object Detection', 'Physical AI'],
    links: [
      { label: 'Explore The Engineering Lab', to: '/lab' },
      { label: 'Inspect NightSight Prototype', to: '/lab/nightsight' },
    ],
  },
]

export const BRAIN_REGION_MAP: Record<BrainRegionId, BrainRegionSpec> = BRAIN_REGIONS.reduce(
  (acc, region) => {
    acc[region.id] = region
    return acc
  },
  {} as Record<BrainRegionId, BrainRegionSpec>,
)

export interface DimensionCardSpec {
  id: 'think' | 'build' | 'create'
  number: string
  title: string
  subtitle: string
  description: string
  linkLabel: string
  to: string
  viewMode: 'lateral' | 'superior' | 'posterior-oblique'
  accentHex: string
  secondaryHex?: string
}

export const DIMENSION_CARDS: DimensionCardSpec[] = [
  {
    id: 'think',
    number: '01',
    title: 'Think.',
    subtitle: 'Ideas & Knowledge.',
    description: 'First-principles product framing, user empathy, and system architecture before writing code.',
    linkLabel: 'Explore Thinking',
    to: '/about',
    viewMode: 'lateral',
    accentHex: '#67C3FF',
  },
  {
    id: 'build',
    number: '02',
    title: 'Build.',
    subtitle: 'Engineering & Execution.',
    description: 'Shipped AI software, static/AST security tooling, compilers, and deterministic verification.',
    linkLabel: 'Explore Engineering',
    to: '/work',
    viewMode: 'superior',
    accentHex: '#387BFF',
  },
  {
    id: 'create',
    number: '03',
    title: 'Create.',
    subtitle: 'Creativity & Innovation.',
    description: 'Hardware prototypes, computer vision experiments, optical visors, and frontier technical craft.',
    linkLabel: 'Explore Creativity',
    to: '/lab',
    viewMode: 'posterior-oblique',
    accentHex: '#A78BFA',
    secondaryHex: '#FFB156',
  },
]

export interface ScrollStageSpec {
  id: BrainRegionId
  index: string
  stageLabel: string
  headline: string
  categoryLabel: string
  tagline: string
  summary: string
  points: string[]
  featuredItems: { label: string; note?: string; to: string }[]
  accentHex: string
  metaphorNote?: string
}

export const SCROLL_STAGES: ScrollStageSpec[] = [
  {
    id: 'think',
    index: '01',
    stageLabel: '01 / THINK',
    headline: 'The mind begins with an idea.',
    categoryLabel: 'PRODUCT THINKING',
    tagline: 'Ideas. Strategy. Innovation.',
    summary:
      'Identifying user friction, framing clear problem boundaries, and shaping ambitious concepts into practical software products.',
    points: [
      'Product thinking & problem framing before code',
      'Trade-off & workflow decision strategy',
      'End-to-end execution from prototype to release',
    ],
    featuredItems: [
      { label: 'Scandium Assistant', note: 'AI Product', to: '/projects/scandium-assistant' },
      { label: 'ThinkMate', note: 'Decision Workspace', to: '/projects/thinkmate' },
    ],
    accentHex: '#67C3FF',
  },
  {
    id: 'build',
    index: '02',
    stageLabel: '02 / BUILD',
    headline: 'Turning ideas into functioning systems.',
    categoryLabel: 'ENGINEERING & EXECUTION',
    tagline: 'Build. Optimize. Scale.',
    summary:
      'Translating product intent into tested architectures, static/AST security tooling, deterministic compilers, and reliable runtimes.',
    points: [
      'Systems architecture & verification-first workflows',
      'Security boundaries & fail-closed pre-commit scanning',
      'Compiler IR & fuel-bounded VM execution',
    ],
    featuredItems: [
      { label: 'Scandium Assistant', note: 'Electron + Ollama', to: '/projects/scandium-assistant' },
      { label: 'Secret Leak Detector', note: 'DETECT → RESCAN', to: '/projects/secret-leak-detector' },
      { label: 'IOL Language & Runtime', note: 'Rust + .ai IR', to: '/projects/iol' },
    ],
    accentHex: '#387BFF',
  },
  {
    id: 'create',
    index: '03',
    stageLabel: '03 / CREATE',
    headline: "Exploring what hasn't been built yet.",
    categoryLabel: 'CREATIVITY & INNOVATION',
    tagline: 'Design. Explore. Imagine.',
    summary:
      'Blending restrained editorial UI, spatial metaphors, and visual experimentation to make complex technical systems intuitive.',
    points: [
      'UI/UX craft & interactive architectural storytelling',
      'Visual experimentation & motion choreography',
      'Creative problem-solving across software and hardware',
    ],
    featuredItems: [
      { label: 'Work Showcase', note: 'All Builds', to: '/work' },
      { label: 'Engineering Lab', note: 'Visual & Hardware', to: '/lab' },
    ],
    accentHex: '#A78BFA',
    metaphorNote: 'Creative portfolio metaphor — not a literal neuroscience claim.',
  },
  {
    id: 'learn',
    index: '04',
    stageLabel: '04 / LEARN',
    headline: 'Every experiment leaves knowledge behind.',
    categoryLabel: 'KNOWLEDGE & LEARNING',
    tagline: 'Learn. Improve. Grow.',
    summary:
      'Undergraduate research in AI & ML at Malla Reddy Vishwavidyapeeth (2029), documented retrospectives, and continuous systems learning.',
    points: [
      'B.Tech AI & ML foundations (expected graduation 2029)',
      'Honest technical retrospectives & limitation tracking',
      'Open-source collaboration & build timeline',
    ],
    featuredItems: [
      { label: 'Build Notes', note: 'Technical Journal', to: '/notes' },
      { label: 'About & Education', note: 'Background', to: '/about' },
    ],
    accentHex: '#FFB156',
  },
  {
    id: 'experiment',
    index: '05',
    stageLabel: '05 / EXPERIMENT',
    headline: 'Curiosity goes beyond the screen.',
    categoryLabel: 'EXPERIMENTS & DISCOVERY',
    tagline: 'Prototype. Test. Discover.',
    summary:
      'Hands-on exploration across low-light optics, mobile-controlled robotics, real-time computer vision, and Physical AI simulation.',
    points: [
      'NightSight smart visor — Prototype',
      'Mobile-controlled Robotics — Prototype',
      'Smart Object Detection & Physical AI — Exploring / Testing',
    ],
    featuredItems: [
      { label: 'NightSight', note: 'Prototype', to: '/lab/nightsight' },
      { label: 'Robotics', note: 'Prototype', to: '/lab/robotics' },
      { label: 'Smart Object Detection', note: 'Testing', to: '/lab/smart-object-detection' },
      { label: 'Physical AI', note: 'Exploring', to: '/lab/physical-ai' },
    ],
    accentHex: '#56A5FF',
  },
]

