export type WorkCategory =
  | 'AI Products'
  | 'Developer Tools'
  | 'Experimental Engineering'

export type ProjectStatus =
  | 'Published Tool'
  | 'Active Build'
  | 'Proof of Concept'
  | 'Research Prototype'
  | 'Experimental'

export interface ProjectLink {
  label: string
  url: string
  type: 'primary' | 'github' | 'ci' | 'docs' | 'external'
}

export interface ArchitectureNode {
  id: string
  label: string
  sublabel: string
  layer: 'input' | 'core' | 'safety' | 'output'
}

export interface ArchitectureLayer {
  name: string
  description: string
  nodes: { label: string; detail: string }[]
}

export interface EngineeringDecision {
  title: string
  choice: string
  tradeoff: string
}

export interface ChallengeItem {
  challenge: string
  approach: string
}

export interface CapabilityLedgerRow {
  component: string
  status: 'Implemented' | 'Mock-Tested' | 'Planned'
  scope: string
}

export interface CodeBlockExample {
  title: string
  language: string
  caption: string
  code: string
}

export interface ProjectCaseStudy {
  slug: string
  number: string
  title: string
  shortTitle: string
  categoryLabel: string
  filterCategory: WorkCategory
  featuredFlagship: boolean
  status: ProjectStatus
  sourceVisibility: 'Private Source' | 'Public Repository' | 'Published Extension & CLI'
  shortDescription: string
  subtitle: string
  technologies: string[]
  links: ProjectLink[]
  visualKind: 'scandium' | 'secret-leak' | 'iol' | 'execution-agent' | 'thinkmate' | 'orchestrator' | 'bluecarbon'
  metadata: {
    role: string
    runtime: string
    platform: string
    distribution: string
  }
  problem: {
    overview: string
    frictionPoints: string[]
    coreInsight: string
  }
  idea: {
    summary: string
    principles: string[]
  }
  contribution: string[]
  architecture: {
    summary: string
    layers: ArchitectureLayer[]
    subsystems: { title: string; description: string }[]
  }
  decisions: EngineeringDecision[]
  challenges: ChallengeItem[]
  validation: {
    date: string
    summary: string
    metrics: { value: string; label: string; note: string }[]
    checks: { name: string; result: string }[]
    caveat: string
  }
  limitations: string[]
  whatsNext: string[]
  codeExamples?: CodeBlockExample[]
  capabilityLedger?: CapabilityLedgerRow[]
}

export const projects: ProjectCaseStudy[] = [
  {
    slug: 'scandium-assistant',
    number: '01',
    title: 'Scandium Assistant',
    shortTitle: 'SCANDIUM ASSISTANT',
    categoryLabel: 'AI PRODUCT',
    filterCategory: 'AI Products',
    featuredFlagship: true,
    status: 'Active Build',
    sourceVisibility: 'Private Source',
    shortDescription:
      'A desktop AI assistant designed around practical execution, productivity and workflow integration.',
    subtitle:
      'Local-first multimodal desktop assistant combining dual-channel audio, screen context, and five specialized workflow modes on Windows x64.',
    technologies: [
      'TypeScript',
      'Electron',
      'React',
      'Tailwind CSS',
      'Ollama',
      'whisper.cpp',
      'Windows DPAPI',
      'Vitest',
    ],
    links: [
      { label: 'Public Evidence Summary', url: '/evidence/cluely-copilot.md', type: 'docs' },
    ],
    visualKind: 'scandium',
    metadata: {
      role: 'Sole Product Designer & Systems Engineer',
      runtime: 'Electron Main + Sandboxed React Renderer',
      platform: 'Windows 11 x64 Target',
      distribution: 'Scandium-Windows-x64.exe (Private Repo)',
    },
    problem: {
      overview:
        'Desktop work happens across live code editors, video calls, slide decks, and terminals—not inside a single browser chat box. Switching windows to copy stack traces, summarize spoken context, or re-explain background documents breaks concentration and introduces privacy risk when uncurated screens or audio are sent to cloud APIs.',
      frictionPoints: [
        'Copy-paste context switching interrupts live meetings, debugging sessions, and technical walkthroughs.',
        'Dual-source audio tools often drop local microphone speech during speaker playback, erasing natural crosstalk.',
        'Cloud-only assistants incur ongoing inference costs and transmit sensitive desktop data externally by default.',
      ],
      coreInsight:
        'A desktop assistant should run local-first on the user’s hardware, preserve strict separation between privileged OS APIs and UI rendering, and fuse screen, speech, and personal documents only on explicit user action.',
    },
    idea: {
      summary:
        'Scandium is an independent desktop AI assistant anchored around a compact frameless control pill, an expandable docked chat panel, and a workspace dashboard. It runs primary LLM, vision, and speech recognition locally via Ollama, whisper.cpp, and RealtimeSTT—with optional opt-in cloud BYOK encrypted at rest via Windows DPAPI.',
      principles: [
        'Zero silent cloud fallback: Local Mode strictly isolates inference to localhost Ollama unless the user explicitly enables BYOK.',
        'Five task-focused execution modes: Copilot, Interview, Coding, Sales, and Executive tailor prompt synthesis to the active workflow.',
        'Independent dual-stream audio: Microphone and Windows loopback audio run on separate VAD pipelines so overlapping speech is preserved.',
        'Privacy-first ephemerality: Screen captures stay in volatile RAM and sensitive tokens are masked before outbound model calls.',
      ],
    },
    contribution: [
      'Architected the Electron multi-window coordinator separating the frameless floating pill, expandable chat panel, and configuration dashboard.',
      'Implemented driver-free Windows system audio loopback capture via Electron setDisplayMediaRequestHandler alongside independent microphone VAD (48kHz to 16kHz resampling, RMS energy + Zero-Crossing Rate).',
      'Built adaptive display capture via desktopCapturer with aspect-preserving downscaling (max 1920px) and volatile memory zero-wiping after inference.',
      'Engineered the Windows DPAPI (safeStorage) credential vault, AES-256-GCM encrypted session archives, outbound secret redaction scanner, and Ed25519 offline-grace licensing service.',
    ],
    architecture: {
      summary:
        'Privileged OS access lives strictly in the Electron main process behind a typed, origin-validated IPC bridge. The sandboxed React renderer handles UI, audio resampling, and streaming state.',
      layers: [
        {
          name: 'Perception & Input Layer',
          description: 'User-initiated screen, audio, and local document context.',
          nodes: [
            { label: 'Dual Audio Streams', detail: 'Mic + Windows loopback via setDisplayMediaRequestHandler' },
            { label: 'Screen Capture', detail: 'desktopCapturer scaled proportionally to max 1920px' },
            { label: 'Local Knowledge RAG', detail: '500-char chunking + TF-IDF lexical retrieval' },
          ],
        },
        {
          name: 'Security & Context Boundary',
          description: 'IPC hardening, credential protection, and redaction.',
          nodes: [
            { label: 'IPC Origin Guard', detail: 'Sender frame validation & strict payload schemas' },
            { label: 'DPAPI Credential Vault', detail: 'Keys decrypted strictly inside main process' },
            { label: 'Sensitive Redaction', detail: 'Masks API keys, JWTs, emails & PII before dispatch' },
          ],
        },
        {
          name: 'Inference & Operating Modes',
          description: 'Local-first models with explicit opt-in cloud adapters.',
          nodes: [
            { label: 'Local Runtime', detail: 'Ollama (127.0.0.1:11434) + whisper.cpp / RealtimeSTT' },
            { label: '5 Execution Modes', detail: 'Copilot · Interview · Coding · Sales · Executive' },
            { label: 'Opt-In Cloud BYOK', detail: 'Gemini, OpenAI, Claude, Groq (disabled by default)' },
          ],
        },
        {
          name: 'Desktop Surface & Persistence',
          description: 'Low-friction overlay UI and encrypted local archives.',
          nodes: [
            { label: 'Floating Control Pill', detail: 'Global hotkeys (Ctrl+Enter, Emergency Stop)' },
            { label: 'Streaming Chat Panel', detail: 'Non-destructive functional state token streaming' },
            { label: 'Encrypted Session Archive', detail: 'AES-256-GCM transcripts (screenshots stripped)' },
          ],
        },
      ],
      subsystems: [
        {
          title: 'LocalAiRuntimeManager',
          description: 'Detects host RAM, CPU, GPU, and disk headroom to recommend local Ollama models (e.g. qwen3.5:2b, qwen2.5vl:3b) and manages first-run onboarding.',
        },
        {
          title: 'Dual-Source Audio & VAD',
          description: 'Maintains separate RMS + ZCR voice activity detectors for microphone ("me") and loopback ("them") without muting local speech during playback.',
        },
        {
          title: 'IPC Security Router',
          description: 'Enforces contextIsolation, sandboxed renderers, nodeIntegration=false, and 39 automated sender-origin and payload-limit checks.',
        },
        {
          title: 'Licensing & Entitlements',
          description: 'Pairs Paddle webhook billing verification with Ed25519 asymmetric signatures, hardware binding, and a 7-day offline grace window.',
        },
      ],
    },
    decisions: [
      {
        title: 'Local-first inference via Ollama instead of mandatory cloud APIs',
        choice: 'Default all LLM, vision, and STT pipelines to localhost Ollama, whisper.cpp, and RealtimeSTT.',
        tradeoff: 'Requires local hardware capacity (8–16 GB RAM for recommended quantized models) and yields lower peak reasoning quality than frontier cloud models, but eliminates mandatory API keys and keeps raw audio/pixels on-device.',
      },
      {
        title: 'TF-IDF lexical retrieval over heavy local vector databases',
        choice: 'Implemented deterministic 500-char overlapping chunks with in-memory TF-IDF lexical ranking.',
        tradeoff: 'Zero external vector-DB dependency and instant cold start, though synonym-heavy semantic matching is weaker than dense embedding models.',
      },
      {
        title: 'Windows x64 single-platform release focus',
        choice: 'Targeted Windows 11 x64 DPAPI, system loopback, and WDA_EXCLUDEFROMCAPTURE exclusively.',
        tradeoff: 'Avoids thin, untested cross-platform shims on macOS/Linux at the cost of narrower initial OS availability.',
      },
    ],
    challenges: [
      {
        challenge: 'Crosstalk word-error degradation during simultaneous speaker playback',
        approach: 'Built independent VAD gating with 300ms silence redemption and 48kHz-to-16kHz resampling. In an internal 150-utterance workstation evaluation using Groq Whisper Large v3 Turbo, crosstalk WER dropped from 18.62% (ablation without gate) to 2.14% (gated).',
      },
      {
        challenge: 'React streaming race conditions dropping conversation history',
        approach: 'Refactored streaming token updates onto functional state updaters (setState(prev => ...)) with scoped AbortController cancellation so Emergency Stop preserves received tokens without stale closure overwrites.',
      },
      {
        challenge: 'Preventing key leakage into sandboxed renderer state',
        approach: 'Isolated all Windows DPAPI safeStorage decryption inside the main process; the renderer only receives boolean presence flags (hasApiKeys) and status metadata.',
      },
    ],
    validation: {
      date: 'December 2026 (CI Verification Suite)',
      summary: 'Automated Windows CI runs 36 Vitest suites plus a real-binary Electron smoke check and portable packaging smoke tests.',
      metrics: [
        { value: '417 / 417', label: 'Automated CI Checks', note: '36 Vitest suites + 1 Electron smoke (hosted CI)' },
        { value: '39', label: 'IPC Security Tests', note: 'Origin guard & payload boundary checks' },
        { value: '2.14%', label: 'Gated Crosstalk WER', note: '150-utterance workstation test (down from 18.62%)' },
        { value: '0', label: 'Prod Runtime Vulns', note: 'npm audit --omit=dev clean' },
      ],
      checks: [
        { name: 'Windows CI Build, Vitest & Electron Smoke', result: '417/417 checks passing on windows-latest' },
        { name: 'Portable Packaging Smoke (unpacked + portable)', result: 'Launched Scandium-Windows-x64.exe & verified IPC hydration' },
        { name: 'Security Redaction & Credential Vault Suites', result: '47 redaction + 15 DPAPI vault tests passed' },
        { name: 'Billing & Licensing Worker Suite', result: 'Validated separately via test:billing and Ed25519 checks' },
      ],
      caveat:
        'Hosted Windows CI and mocked Vitest suites do not substitute for full physical-device QA. Physical microphone/loopback hardware campaigns and external Windows 10 compatibility remain incomplete.',
    },
    limitations: [
      'Distributed strictly for Windows x64 (Windows 11 x64 target); macOS and Linux installers are not built or supported.',
      'Electron setContentProtection (WDA_EXCLUDEFROMCAPTURE) is an OS mitigation and cannot guarantee invisibility across every screen-sharing client or external capture card.',
      'Document RAG uses lexical TF-IDF ranking rather than semantic vector embeddings.',
      'Real-device audio/screen hardware validation matrix is not yet fully signed off across diverse OEM audio drivers.',
    ],
    whatsNext: [
      'Complete physical-device audio loopback and conferencing validation across diverse Windows 11 hardware.',
      'Evaluate lightweight local embedding options alongside TF-IDF for synonym-rich technical documentation.',
      'Ship signed installer and auto-update channel once physical device sign-off gates pass.',
    ],
  },
  {
    slug: 'secret-leak-detector',
    number: '02',
    title: 'Secret Leak Detector',
    shortTitle: 'SECRET LEAK DETECTOR',
    categoryLabel: 'DEVELOPER TOOL',
    filterCategory: 'Developer Tools',
    featuredFlagship: true,
    status: 'Published Tool',
    sourceVisibility: 'Published Extension & CLI',
    shortDescription:
      'A developer security tool built around a DETECT → PROVE → TRACE → FIX → RESCAN workflow.',
    subtitle:
      'Context-aware credential exposure detection, Git provenance tracing, fail-closed pre-commit protection, and controlled remediation for VS Code and CLI workflows.',
    technologies: [
      'TypeScript',
      'Node.js',
      'VS Code API',
      'TypeScript AST',
      'Shannon Entropy',
      'Git Hooks',
      'HMAC-SHA-256',
      'SARIF',
    ],
    links: [
      { label: 'Open VSX Registry', url: 'https://open-vsx.org/extension/MokuLakshithReddy/secret-leak-detector', type: 'primary' },
      { label: 'VS Code Marketplace', url: 'https://marketplace.visualstudio.com/items?itemName=MokuLakshithReddy.secret-leak-detector', type: 'external' },
      { label: 'Public Evidence Summary', url: '/evidence/secret-leak-detector.md', type: 'docs' },
    ],
    visualKind: 'secret-leak',
    metadata: {
      role: 'Creator & Security Tooling Engineer',
      runtime: 'VS Code Extension + Standalone Node CLI',
      platform: 'Windows, macOS & Linux',
      distribution: 'Open VSX & VS Code Marketplace (v1.0.5)',
    },
    problem: {
      overview:
        'Developers handle dozens of API tokens, database URIs, and private keys daily. Simple regex scanners generate high false-positive noise on benign hashes while missing split strings, fallback defaults, or credentials lingering inside Git history after a working-tree deletion.',
      frictionPoints: [
        'Regex-only scanners flood teams with false alerts on UUIDs, build hashes, and test placeholders.',
        'Adversarial patterns—split string concatenation or env fallback literals (process.env.KEY || "sk-...")—slip past naive matchers.',
        'Deleting a key from the working file leaves the secret intact in Git commit ancestry and remote branches.',
      ],
      coreInsight:
        'Finding a suspicious string is only step one. Engineers need explainable proof, Git blast-radius context, safe remediation previews, and post-fix verification in a single closed loop.',
    },
    idea: {
      summary:
        'Secret Leak Detector operationalizes a five-stage pipeline—DETECT → PROVE → TRACE → FIX → RESCAN—delivered as both a real-time VS Code extension and a standalone CLI (`npx secret-leak-detector`) with fail-closed Git pre-commit hooks.',
      principles: [
        'Multi-signal detection: Combine 26+ provider structural validators, Shannon entropy, TypeScript compiler AST, and adversarial de-concatenation.',
        'Explainable evidence over opaque alerts: Score confidence and risk (0–100) while masking the secret value so the scanner never creates secondary leaks.',
        'Fail-closed Git boundaries: Inspect exact staged diff hunks against staged blobs and block dirty commits unless explicitly resolved.',
        'Controlled remediation & proof: Preview .env extractions, update .gitignore, support rollback, and rescan to confirm zero remaining exposure.',
      ],
    },
    contribution: [
      'Designed and implemented the five-stage DETECT → PROVE → TRACE → FIX → RESCAN engine in TypeScript.',
      'Built the compiler-backed TypeScript AST analyzer (ts.createSourceFile) and zero-dependency lexical fallback for Python, Go, Shell, and standalone CLI runs.',
      'Implemented the Git history provenance tracer (direct parent DAG vs chronological sequence, branch reachability) and private-salt (.sld/salt) HMAC-SHA-256 baseline scheme.',
      'Published the VS Code extension (v1.0.5) to Open VSX and VS Code Marketplace with in-editor Quick Fix, Security Dashboard, and auto-cleaning managed pre-commit hooks.',
    ],
    architecture: {
      summary:
        'Shared detection, risk, provenance, and remediation engines power both the VS Code extension host and the standalone Node.js CLI / CI SARIF reporter.',
      layers: [
        {
          name: 'Surface Integrations',
          description: 'Where developers interact with findings and gates.',
          nodes: [
            { label: 'VS Code Extension', detail: 'Real-time diagnostics, hover evidence & Quick Fix' },
            { label: 'Standalone Node CLI', detail: 'scan, trace, graph, fix, verify & hook commands' },
            { label: 'Pre-Commit & SARIF', detail: 'Fail-closed staged-diff hook + CI SARIF export' },
          ],
        },
        {
          name: 'DETECT & PROVE Engines',
          description: 'Multi-signal candidate filtering and explainable scoring.',
          nodes: [
            { label: 'Provider & Entropy', detail: '26+ structural validators + Shannon entropy (H)' },
            { label: 'AST & De-Concatenation', detail: 'ts.createSourceFile + split-string resolution' },
            { label: 'Evidence & 0–100 Risk', detail: 'Masked display + confidence & blast-radius score' },
          ],
        },
        {
          name: 'TRACE, FIX & RESCAN',
          description: 'Git history investigation and transactional cleanup.',
          nodes: [
            { label: 'Git Exposure Graph', detail: 'Commit DAG, author duration & branch reachability' },
            { label: 'Controlled Patch Fix', detail: '.env migration, .env.example & .gitignore sync' },
            { label: 'Verification Rescan', detail: 'Delta check across working tree & history' },
          ],
        },
      ],
      subsystems: [
        {
          title: 'VS Code Extension Host',
          description: 'Provides inline squiggly diagnostics, hover evidence cards, one-click Alt+. Quick Fix, an Activity Bar panel, and clean uninstall hook recovery.',
        },
        {
          title: 'Standalone CLI & Git Hook Engine',
          description: 'Inspects staged diff hunk headers mapped directly against staged Git blobs to prevent line-offset drift and backs up pre-existing hooks safely.',
        },
        {
          title: 'Private-Keyed Baseline (.sld/salt)',
          description: 'Stores 256-bit HMAC-SHA-256 finding fingerprints keyed by a Git-ignored local secret so known baselines cannot be offline-guessed.',
        },
      ],
    },
    decisions: [
      {
        title: 'Strict local structural validation rather than active provider API pinging',
        choice: 'Validate prefixes, checksums, entropy, and AST context locally without making outbound HTTP calls to test keys.',
        tradeoff: 'Cannot confirm whether a discovered token is currently live or already revoked, but prevents accidental rate-limit exhaustion, account lockouts, or third-party transmission of sensitive tokens.',
      },
      {
        title: 'Fail-closed Git pre-commit enforcement with backup chaining',
        choice: 'Scanner errors return explicit ERROR status and block commits when enforcement is enabled, while preserving existing user hooks in .sld-backup.',
        tradeoff: 'Requires an explicit override or hook recovery if a workspace environment breaks, rather than silently passing unverified commits.',
      },
      {
        title: 'TypeScript Compiler AST with zero-dependency lexical fallback',
        choice: 'Use ts.createSourceFile when TypeScript is available and fall back to structural lexical scanning for standalone CLI binaries and non-JS languages.',
        tradeoff: 'Non-TS/JS languages do not get full compiler AST semantics yet, keeping CLI startup fast and dependency-light.',
      },
    ],
    challenges: [
      {
        challenge: 'Line-offset drift when mapping staged Git diffs to file positions',
        approach: 'Parsed staged diff hunk headers and mapped matched byte/line positions against the full staged blob content directly.',
      },
      {
        challenge: 'Preventing the scanner or baseline file from leaking secrets itself',
        approach: 'Enforced masked secret previews in all output channels, blocked secret CLI arguments under strict env flags (stdin/SLD_SECRET preferred), and migrated baselines to private-salt HMAC-SHA-256 fingerprints.',
      },
      {
        challenge: 'Evasion via split strings and missing `@` edge cases in DB URIs',
        approach: 'Added adversarial de-concatenation passes and fixed compound Azure connection string and unescaped `@` password parsing with dedicated regression fixtures.',
      },
    ],
    validation: {
      date: 'November 2026 (Owner-Reported Internal CI & Benchmarks)',
      summary:
        'Cross-platform CI passes across Windows, macOS, and Ubuntu runners. Benchmark figures below come from author-controlled corpora and are explicitly labeled as internal measurements pending third-party audit.',
      metrics: [
        { value: '40 / 40', label: 'Git-Hook Scenarios', note: 'Fail-closed hook integration checks' },
        { value: '17 / 17', label: 'Extension Checks', note: 'Manifest & VSIX packaging tests' },
        { value: '189 μs', label: 'Latency / File', note: 'Author-reported 1,000-file controlled corpus' },
        { value: '100%', label: 'Controlled Gate F1', note: 'Synthetic corpus (not a real-world recall guarantee)' },
      ],
      checks: [
        { name: 'Cross-Platform CI Matrix', result: 'Windows, macOS & Ubuntu passed' },
        { name: 'Git-Hook Integration Suite (test:git-hook)', result: '40 passed, 0 failed' },
        { name: 'VS Code Manifest & Lifecycle Suite (test:manifest)', result: '17 passed, 0 failed' },
        { name: 'Risk Model Consistency Checks', result: 'Verified config > src > test & reachability monotonicity' },
      ],
      caveat:
        'Detection metrics come from seeded synthetic and author-labelled corpora. The tool does not catch every possible secret or guarantee complete repository security.',
    },
    limitations: [
      'Does not catch every secret: unstructured low-entropy tokens without contextual variable clues can evade heuristic thresholds.',
      'Does not ping provider APIs, so it cannot tell whether an exposed credential is currently active or revoked.',
      'Full compiler AST inspection is limited to TypeScript/JavaScript; other languages rely on structural lexical and pattern passes.',
      'Benchmark figures are author-reported internal measurements rather than an independent third-party security audit.',
    ],
    whatsNext: [
      'Expand tree-sitter / AST context analysis to Python and Go source files.',
      'Evaluate detection precision and recall against curated public open-source benchmark datasets.',
      'Improve remediation workflows for multi-environment configuration files beyond .env.',
    ],
  },
  {
    slug: 'iol',
    number: '03',
    title: 'IOL — Machine-Native Intelligence Language',
    shortTitle: 'IOL',
    categoryLabel: 'EXPERIMENTAL ENGINEERING',
    filterCategory: 'Experimental Engineering',
    featuredFlagship: true,
    status: 'Proof of Concept',
    sourceVisibility: 'Private Source',
    shortDescription:
      'Exploring programming language design through specification work and a proof-of-concept implementation.',
    subtitle:
      'A typed block-SSA source language (.ai), capability-checked intermediate graph (IOL-NIR), deterministic binary container (IOL-BIN), and fuel-bounded register VM (IOL-BC) designed for verifiable AI tool execution.',
    technologies: [
      'Rust',
      'Compiler Design',
      'Bytecode VM',
      'SSA IR',
      'CBOR (RFC 8949)',
      'Ed25519',
      'Python',
      'Property Testing',
    ],
    links: [
      { label: 'Core Language Spec: IOL-LANG-001', url: '#iol-specification', type: 'docs' },
    ],
    visualKind: 'iol',
    metadata: {
      role: 'Language Designer & Compiler Implementer',
      runtime: '7-Crate Rust Workspace + Python Adapters',
      platform: 'Cross-Platform CLI (iol)',
      distribution: 'Research Prototype & Compiler Workspace (Private Repo)',
    },
    problem: {
      overview:
        'When AI models emit general-purpose languages like Python or JavaScript, unconstrained syntax, ambient filesystem/network authority, and non-deterministic execution make static verification hard before running generated code.',
      frictionPoints: [
        'General-purpose languages grant ambient I/O authority unless wrapped in heavy external OS sandboxes.',
        'Model-generated code mixes syntactic noise with subtle type, capability, and information-flow bugs.',
        'Evaluating safety only after running arbitrary code leaves systems exposed to side effects.',
      ],
      coreInsight:
        'Separate human-facing programming conventions from machine-native synthesis: design a canonical, sigil-typed block-SSA language (.ai) where capabilities, effects, and information-flow labels are explicit in the syntax and enforced by a standalone bytecode verifier and fuel-bounded VM.',
    },
    idea: {
      summary:
        'IOL (`IOL-Core-0`) defines five layered specifications—`.ai` textual source, typed hierarchical NIR graphs, a model-independent token protocol (`IOL-TOK`), a deterministic signed binary container (`IOL-BIN`), and a 64-bit register bytecode VM (`IOL-BC`)—implemented in a 7-crate Rust workspace with Python synthesis adapters.',
      principles: [
        'Explicit capability handles ($w, $io) and effect annotations ([effects [Filesystem, IoEmit]]) on every function signature.',
        'Sigil-typed block-SSA (.ai) eliminates syntactic ambiguity and enforces deterministic canonical formatting.',
        'Denning confidentiality × integrity lattice ([sec Public Untrusted] -> sec.endorse -> Validated) checked statically before execution.',
        'Verifiable execution boundary: standalone bytecode verifier (BV-01..BV-10) gates a fuel-, heap-, and capability-bounded VM.',
      ],
    },
    contribution: [
      'Authored the five core specifications (IOL-LANG-001, IOL-NIR-001, IOL-TOK-001, IOL-BIN-001, IOL-BC-001) and architecture baseline (IOL-SPEC-003).',
      'Implemented the 7-crate Rust compiler and runtime workspace: iol-core, iol-nir, iol-bin, iol-tok, iol-bc, iol-lang, and the iol CLI.',
      'Built the .ai lexer, parser, canonical formatter, semantic checker, NIR lowerer, decompiler (program_to_ai), and content-based Adobe Illustrator (.ai) file rejection.',
      'Developed offline proof-of-concept synthesis pipelines (poc_ledger_app.py, poc_rbac_doc_pipeline.py) and SSRF-hardened Python provider adapters.',
    ],
    architecture: {
      summary:
        'Source `.ai` programs flow through lexical/semantic validation into the typed NIR graph, lower into verified 64-bit register bytecode (`BC_IMAGE` v2), and package into signed `IOL-BIN` containers for bounded VM execution.',
      layers: [
        {
          name: 'Textual & Token Layers',
          description: 'Canonical .ai syntax and model-agnostic token protocol.',
          nodes: [
            { label: 'crates/iol-lang', detail: 'Lexer, block-SSA parser, formatter & program_to_ai' },
            { label: 'crates/iol-tok', detail: 'CoW token transactions & CFG-dominance masks' },
            { label: 'python/iol_adapter', detail: 'Provider adapters & diagnostic repair loops' },
          ],
        },
        {
          name: 'Graph & Security Verification',
          description: 'Typed IR, affine ownership, and Denning IFC.',
          nodes: [
            { label: 'crates/iol-core', detail: 'Core types, signatures & error model' },
            { label: 'crates/iol-nir', detail: 'Hierarchical graph, effects, affine MemHandle & V-01..V-16' },
          ],
        },
        {
          name: 'Binary Container & Bounded VM',
          description: 'Deterministic serialization, signature verification, and execution.',
          nodes: [
            { label: 'crates/iol-bin', detail: '96B header, RFC 8949 Det-CBOR, SHA-256 & Ed25519' },
            { label: 'crates/iol-bc', detail: '64-bit register ISA, verifier BV-01..BV-10 & fuel VM' },
            { label: 'crates/iol-cli', detail: 'iol validate / check / compile / run / format / inspect' },
          ],
        },
      ],
      subsystems: [
        {
          title: 'IOL `.ai` Language (`iol-lang`)',
          description: 'Sigil-prefixed identifiers (@types/fns, %values, $caps) in block-SSA form with deterministic formatting and semantic checks.',
        },
        {
          title: 'NIR & IFC Lattice (`iol-nir`)',
          description: 'Validates explicit effect chains, affine memory handle ownership, capability claims, and Denning confidentiality/integrity rules (V-01..V-16).',
        },
        {
          title: 'IOL-BIN Container (`iol-bin`)',
          description: 'Packages compiled graphs and bytecode in a 96-byte little-endian container with canonical RFC 8949 CBOR, SHA-256 digests, and Ed25519 signatures.',
        },
        {
          title: 'Bytecode Verifier & VM (`iol-bc`)',
          description: 'Executes standalone bytecode verification (BV-01..BV-10) before running inside a fuel-metered, heap-bounded, capability-enforced VM.',
        },
      ],
    },
    decisions: [
      {
        title: 'Block-SSA textual IR with sigil types instead of curly-brace syntax',
        choice: 'Adopt sigil prefixes (@ for types/functions, % for SSA values, $ for capabilities) and explicit block terminators.',
        tradeoff: 'Less familiar for casual human reading than Python/TypeScript, but removes parsing ambiguity and makes CFG dominance and constrained token masking straightforward.',
      },
      {
        title: 'Separation of IOL-Core-0 baseline from native trained models',
        choice: 'Build and verify the deterministic compiler, verifier, container, and VM in Rust before attempting custom N1–N3 model training.',
        tradeoff: 'Requires adapter loops over general LLMs for synthesis today, while keeping the core runtime deterministic, testable, and independent of any model weights.',
      },
      {
        title: 'Standalone bytecode verifier decoupled from the compiler',
        choice: 'Re-verify BC_IMAGE v2 bytecode invariants (BV-01..BV-10) at load time inside iol-bc.',
        tradeoff: 'Adds verification pass overhead before execution, but ensures untrusted .iolbin artifacts cannot bypass compiler checks.',
      },
    ],
    challenges: [
      {
        challenge: 'Distinguishing `.ai` IOL programs from Adobe Illustrator `.ai` files',
        approach: 'Implemented content-based header verification (@iol 0.4 profile core0) inside iol-lang to reject PostScript/PDF Adobe Illustrator artifacts cleanly.',
      },
      {
        challenge: 'Byte-exact determinism across binary container serialization',
        approach: 'Enforced RFC 8949 integer-keyed deterministic CBOR encoding with 56-byte section directories and strict negative-vector test suites (V-BIN-01 / V-BIN-02).',
      },
      {
        challenge: 'Bridging probabilistic LLM generation with strict static checks',
        approach: 'Built offline proof-of-concept repair loops (poc_ledger_app.py, poc_rbac_doc_pipeline.py) that feed compiler diagnostics back into constrained synthesis steps.',
      },
    ],
    validation: {
      date: 'Ongoing Workspace Verification (IOL-Core-0)',
      summary:
        'Core compiler, NIR verifier, Det-CBOR container, bytecode verifier/VM, and CLI commands are implemented and unit/property tested in Rust and Python. Live LLM provider execution is mock-tested without external API calls in CI.',
      metrics: [
        { value: '7 Crates', label: 'Rust Workspace', note: 'core, nir, bin, tok, bc, lang, cli' },
        { value: 'V-01..16', label: 'NIR / IFC Rules', note: 'Type, effect, affine & lattice checks' },
        { value: 'BV-01..10', label: 'Bytecode Verifier', note: 'Standalone register & capability checks' },
        { value: '7 Specs', label: 'Example .ai Suite', note: '01_minimal through 07_invalid_security' },
      ],
      checks: [
        { name: 'Rust Compiler & VM Suite (cargo test --workspace)', result: 'Core-0 lexer, parser, NIR, Det-CBOR, BC verifier & VM verified' },
        { name: 'Example Program Suite (examples/01..07)', result: 'Validates positive compilation and security trap rejection (07_invalid_security.ai)' },
        { name: 'Offline PoC Synthesis (poc_ledger_app / poc_rbac_doc)', result: 'Unit-verified diagnostic repair loops without live network' },
        { name: 'Live Provider Adapter (providers.py)', result: 'Implemented & mock-tested with SSRF guards; deferred live benchmark' },
      ],
      caveat:
        'IOL is an experimental language and runtime prototype. Extended dialects (iol.intel, iol.app, iol.dist, iol.hw) and native trained N1–N3 synthesis models are specified/deferred proposals, not implemented features.',
    },
    limitations: [
      'Experimental Core-0 subset only; extended dialects (iol.intel, iol.app, iol.dist, iol.hw) remain deferred design proposals.',
      'Native N1–N3 trained language models have not been trained; current synthesis PoCs use adapters and offline diagnostic loops.',
      'Live cloud LLM execution adapters are mock-tested in CI rather than evaluated across large real-world synthesis benchmarks.',
      'Small ecosystem and standard library compared to established languages; intended for bounded agentic sandboxes rather than general app development.',
    ],
    whatsNext: [
      'Expand real-world multi-task synthesis evaluations using constrained decoding with IOL-TOK against frontier and local models.',
      'Grow standard capability libraries and ergonomic developer diagnostics for .ai compiler errors.',
      'Stress-test fuzzing targets across untrusted .iolbin container decoding and VM trap handling.',
    ],
    codeExamples: [
      {
        title: 'examples/01_minimal.ai — Canonical Core-0 Module',
        language: 'iol',
        caption: 'Minimal verifiable .ai module demonstrating sigil typing (@I), block-SSA entry, and explicit return terminator.',
        code: `@iol 0.4 profile core0

type @I = I64

module minimal {
  fn @main() -> @I [exported] {
    block entry():
      %answer: @I = core.const(42)
      term.return(%answer)
  }
}`,
      },
      {
        title: 'examples/05_capabilities_io_fs.ai — Capabilities & IFC Endorsement',
        language: 'iol',
        caption: 'Untrusted input must pass sec.endorse_nonempty_str before invoking capability-gated filesystem writes ($w) and audit output ($io).',
        code: `@iol 0.4 profile core0

cap $io : IoEmit("audit") required
cap $w : FsWrite("/out/") required

type @UntrustedS = Str [sec Public Untrusted]
type @ValS = Str [sec Public Validated]
type @WCap = CapHandle(FsWrite, "/out/")

module cap_io_fs {
  fn @main(%untrusted_note: @UntrustedS) -> @ResUnit [effects [Filesystem, IoEmit] caps [$w, $io] det D1 exported] {
    block entry(%untrusted_note: @UntrustedS):
      %max_len: @I = core.const(64)
      %endorsed: @ResStr = sec.endorse_nonempty_str(%untrusted_note, %max_len)
      term.br_result(%endorsed) ok write_out() err fail_err()

    block write_out(%safe_note: @ValS):
      %wcap: @WCap = core.cap_slot($w)
      %wres: @ResUnit = fs.write(%wcap, %path, %payload)
      term.return(%wres)
  }
}`,
      },
    ],
    capabilityLedger: [
      { component: 'Native .ai Language (IOL-LANG-001)', status: 'Implemented', scope: 'Lexer, parser, formatter, semantics, NIR lowerer & decompiler' },
      { component: 'NIR Graph, Types & IFC (IOL-NIR-001)', status: 'Implemented', scope: 'Affine MemHandle & Denning security lattice V-01..V-16' },
      { component: 'Token Protocol (IOL-TOK-001)', status: 'Implemented', scope: 'CoW token transactions & CFG-dominance constrained masks' },
      { component: 'Binary Container (IOL-BIN-001)', status: 'Implemented', scope: 'Det-CBOR, SHA-256 digests & Ed25519 signatures' },
      { component: 'Bytecode ISA & Bounded VM (IOL-BC-001)', status: 'Implemented', scope: 'Standalone verifier BV-01..BV-10 & fuel/heap-bounded VM' },
      { component: 'Live LLM Provider Execution (B1/B2)', status: 'Mock-Tested', scope: 'SSRF-hardened adapters tested via mocks; no live CI calls' },
      { component: 'Native N1–N3 Models & Extended Dialects', status: 'Planned', scope: 'Proposed architecture beyond Core-0 (deferred)' },
    ],
  },
  {
    slug: 'local-ai-execution-agent',
    number: '04',
    title: 'Local AI Execution Agent',
    shortTitle: 'LOCAL EXECUTION AGENT',
    categoryLabel: 'AI PRODUCT',
    filterCategory: 'AI Products',
    featuredFlagship: false,
    status: 'Active Build',
    sourceVisibility: 'Private Source',
    shortDescription:
      'Turning LLM instructions into bounded, authorized, and independently verified execution with cryptographic records.',
    subtitle:
      'A local-first execution framework isolating tool calls in Docker namespaces / Windows Job Objects and verifying outcomes via real test runs.',
    technologies: ['Python', 'FastAPI', 'React', 'Docker', 'SQLite', 'Ollama', 'HMAC-SHA256'],
    links: [
      { label: 'Public Evidence Summary', url: '/evidence/local-ai-execution-agent.md', type: 'docs' },
    ],
    visualKind: 'execution-agent',
    metadata: {
      role: 'Architect & Developer',
      runtime: 'FastAPI + Docker / Job Objects + SQLite',
      platform: 'Linux Docker / Windows',
      distribution: 'Private Source Repository',
    },
    problem: {
      overview:
        'LLM coding agents frequently claim tasks are complete without actually fixing tests or modifying the right files, while giving agents unrestricted shell access exposes the host to destructive filesystem commands.',
      frictionPoints: [
        'Self-reported success claims when underlying test suites still fail.',
        'Unbounded shell access risking unintended deletions or credential reads.',
        'No verifiable link between user prompt, diffs, and test exit codes.',
      ],
      coreInsight:
        'Never trust the model’s narration of success—gate sensitive tools behind explicit approval and run an independent verifier over real exit codes and Git diffs.',
    },
    idea: {
      summary:
        'Built a model-agnostic execution engine with human approval gates, OS-level containment, an independent test/diff verifier, and HMAC-SHA256 signed SQLite execution records.',
      principles: [
        'Model-agnostic adapter registry supporting Ollama, Gemini, OpenAI, and Claude.',
        'Human-in-the-loop interception for destructive or network operations.',
        'Independent verification engine evaluating actual pytest/test exit codes and diffs.',
      ],
    },
    contribution: [
      'Built the FastAPI orchestration backend, tool registry, and policy approval gate.',
      'Configured Docker Linux namespace isolation (read-only root, dropped caps, non-root) and Windows Job Object process limits.',
      'Implemented the independent verifier and HMAC-SHA256 execution ledger.',
    ],
    architecture: {
      summary:
        'Requests flow through capability policy checks into an isolated execution sandbox, then through an independent verifier before persisting signed proof.',
      layers: [
        {
          name: 'Orchestration & Policy',
          description: 'Typed planning and human approval gates.',
          nodes: [
            { label: 'FastAPI Engine', detail: 'Model adapters (Ollama, Gemini, OpenAI, Claude)' },
            { label: 'Policy Gate', detail: 'Blocks destructive commands pending approval' },
          ],
        },
        {
          name: 'Isolation & Verification',
          description: 'Contained runtime and independent proof check.',
          nodes: [
            { label: 'Execution Sandbox', detail: 'Linux Docker namespaces / Windows Job Objects' },
            { label: 'Independent Verifier', detail: 'Exit codes, test output & Git diff checks' },
            { label: 'SQLite Ledger', detail: 'HMAC-SHA256 signed execution evidence' },
          ],
        },
      ],
      subsystems: [
        { title: 'Permission & Policy Engine', description: 'Enforces explicit approval before commands like git clean or external network access.' },
        { title: 'Independent Verifier', description: 'Rejects model completion claims whenever automated checks fail.' },
      ],
    },
    decisions: [
      {
        title: 'Separate verifier module from agent prompt loop',
        choice: 'Run deterministic verification in code outside the LLM’s self-evaluation.',
        tradeoff: 'Requires configured project test commands, but eliminates hallucinated completion reports.',
      },
    ],
    challenges: [
      {
        challenge: 'Cross-platform sandboxing parity between Linux and Windows',
        approach: 'Used Docker Linux namespaces as canonical container isolation and Windows Job Objects for local resource containment.',
      },
    ],
    validation: {
      date: '1 November 2026 (Owner-Reported CI)',
      summary: 'Canonical Linux/Docker CI reported 145/145 passing tests across unit, adversarial, and live container integration checks.',
      metrics: [
        { value: '145 / 145', label: 'Canonical CI Tests', note: 'Unit, adversarial & 2 live Docker tests' },
        { value: '100%', label: 'False-Fix Rejection', note: 'Verifier blocked simulated fake completions' },
      ],
      checks: [
        { name: 'End-to-End Bug Repair & Signing', result: 'Passed 3 pytest checks, issued HMAC-SHA256 record' },
        { name: 'Destructive Command Interception', result: 'Blocked git clean -fdx with 0 file changes' },
      ],
      caveat:
        'An execution record proves designated checks passed under test conditions, not universal code correctness; Windows Job Objects lack full filesystem container isolation.',
    },
    limitations: [
      'Windows Job Object containment does not provide Linux namespace filesystem isolation.',
      'Cloud provider adapters send prompts externally; local-only privacy requires Ollama.',
    ],
    whatsNext: [
      'Automate containerized execution profiles for untrusted Windows clones via WSL2/Docker.',
    ],
  },
  {
    slug: 'thinkmate',
    number: '05',
    title: 'ThinkMate',
    shortTitle: 'THINKMATE',
    categoryLabel: 'AI PRODUCT',
    filterCategory: 'AI Products',
    featuredFlagship: false,
    status: 'Active Build',
    sourceVisibility: 'Private Source',
    shortDescription:
      'A structured reasoning workspace that enforces framing, exploration, and assumption testing before action.',
    subtitle:
      'Next.js and Supabase PostgreSQL reasoning workspace with a deterministic 5-stage cognitive state machine and 6-tool MCP server.',
    technologies: ['Next.js', 'TypeScript', 'Google GenAI', 'Supabase', 'PostgreSQL', 'Redis', 'MCP'],
    links: [
      { label: 'Public Evidence Summary', url: '/evidence/thinkmate.md', type: 'docs' },
    ],
    visualKind: 'thinkmate',
    metadata: {
      role: 'Product Designer & Full-Stack Engineer',
      runtime: 'Next.js App Router + Supabase + Redis + MCP',
      platform: 'Web Application & IDE MCP',
      distribution: 'Private Source Repository',
    },
    problem: {
      overview:
        'Conversational AI jumps straight to plausible answers even when the underlying problem is poorly framed or key constraints are missing.',
      frictionPoints: [
        'Premature implementation advice on under-specified architecture questions.',
        'Important trade-offs and assumptions vanish inside long linear chat histories.',
      ],
      coreInsight:
        'Enforce a structured cognitive sequence—Understand, Explore, Challenge, Decide, Act—backed by persistent workspace state.',
    },
    idea: {
      summary:
        'Built a stateful thinking canvas powered by a server-side finite state machine, Row-Level Security in PostgreSQL, Redis rate limiting, and a 6-tool MCP server for external IDEs.',
      principles: [
        'Five-stage state machine preventing premature stage skipping.',
        'Multi-tenant Supabase Postgres RLS isolating problem frames, evidence, and decisions.',
        'Model Context Protocol server exposing 6 workspace tools directly to coding environments.',
      ],
    },
    contribution: [
      'Designed the 5-stage reasoning state machine and structured Gemini schema outputs.',
      'Implemented Supabase PostgreSQL schemas with Row-Level Security, Redis token-bucket rate limiting, and Razorpay webhook verification.',
      'Built the companion MCP server exposing 6 workspace tools.',
    ],
    architecture: {
      summary:
        'Next.js workspace interfaces communicate with a server-side state machine backed by Supabase RLS, Upstash Redis, and an MCP server.',
      layers: [
        {
          name: 'Reasoning Interface & Protocol',
          description: 'Web workspace and external IDE MCP integration.',
          nodes: [
            { label: 'Next.js Canvas', detail: '5-stage guided reasoning UI' },
            { label: 'MCP Server', detail: '6 registered workspace tools' },
          ],
        },
        {
          name: 'State Machine & Data',
          description: 'Schema-enforced LLM outputs and multi-tenant Postgres.',
          nodes: [
            { label: 'Cognitive FSM', detail: 'Understand -> Explore -> Challenge -> Decide -> Act' },
            { label: 'Supabase + Redis', detail: 'PostgreSQL RLS + token-bucket quotas' },
          ],
        },
      ],
      subsystems: [
        { title: 'Cognitive State Machine', description: 'Validates stage transitions server-side.' },
        { title: 'MCP Workspace Bridge', description: 'Allows coding agents to query decisions and open questions.' },
      ],
    },
    decisions: [
      {
        title: 'Server-side finite state machine over free-form prompt chaining',
        choice: 'Persist explicit stage state and structured schemas in PostgreSQL.',
        tradeoff: 'More structured UI transitions, preventing users from treating it like a raw open-ended chat box.',
      },
    ],
    challenges: [
      {
        challenge: 'Staging onboarding redirect timeout between /consent and /thinkmate',
        approach: 'Surfaced transparently in the 4 November 2026 staging E2E report (4/6 passing) as an active release blocker rather than hiding the failure.',
      },
    ],
    validation: {
      date: '4 November 2026 (Owner-Reported Staging)',
      summary: '234 unit and security tests across 37 suites passed; staging DB/RLS passed, while browser E2E identified a /consent onboarding redirect issue (4/6 passing).',
      metrics: [
        { value: '234', label: 'Unit & Security Tests', note: '37 suites covering RLS & FSM' },
        { value: '4 / 6', label: 'Staging Browser E2E', note: 'Onboarding /consent timeout tracked' },
      ],
      checks: [
        { name: 'Database Migrations & RLS Isolation', result: 'Passed on staging Postgres' },
        { name: 'Guided Workspace Browser E2E', result: '4/6 passed; /consent transition under fix' },
      ],
      caveat: 'Staging onboarding redirect bug must be resolved before public launch.',
    },
    limitations: [
      'Onboarding redirect timeout between /consent and /thinkmate requires resolution.',
      'Requires cloud LLM connectivity (Gemini); no offline local mode yet.',
    ],
    whatsNext: [
      'Resolve the /consent to /thinkmate routing timeout and verify full 6/6 E2E stability.',
    ],
  },
  {
    slug: 'autonomous-ai-coding-orchestrator',
    number: '06',
    title: 'Autonomous AI Coding Orchestrator',
    shortTitle: 'CODING ORCHESTRATOR',
    categoryLabel: 'DEVELOPER TOOL',
    filterCategory: 'Developer Tools',
    featuredFlagship: false,
    status: 'Experimental',
    sourceVisibility: 'Private Source',
    shortDescription:
      'Connecting an LLM planner, coding agent, isolated Git worktree, and independent verifier into a closed-loop workflow.',
    subtitle:
      'Experimental Fastify orchestration engine separating deterministic safety verification from unscripted live-model coding benchmarks.',
    technologies: ['TypeScript', 'Node.js', 'Fastify', 'React', 'Git Worktrees', 'SQLite', 'Gemini'],
    links: [
      { label: 'Public Evidence Summary', url: '/evidence/autonomous-ai-coding-orchestrator.md', type: 'docs' },
    ],
    visualKind: 'orchestrator',
    metadata: {
      role: 'Systems Engineer',
      runtime: 'Fastify + Git Worktrees + SQLite Ledger',
      platform: 'Cross-Platform Node.js',
      distribution: 'Private Experimental Repository',
    },
    problem: {
      overview:
        'Autonomous coding agents often mutate the active checkout directly, break existing work, or claim success when hidden tests fail.',
      frictionPoints: [
        'Primary Git checkouts corrupted by partial agent edits.',
        'False completion claims without independent test verification.',
      ],
      coreInsight:
        'Isolate every run in an ephemeral Git worktree and evaluate completion strictly through a separate verifier process.',
    },
    idea: {
      summary:
        'A finite-state orchestrator pairing an LLM planner, isolated Git worktrees, controlled coding tools, and an independent verifier with iterative repair loops.',
      principles: [
        'Ephemeral Git worktree per task.',
        'Independent verification of diffs, test exit codes, and acceptance criteria.',
        'Transparent reporting of live unscripted model failure rates alongside deterministic tests.',
      ],
    },
    contribution: [
      'Implemented the Fastify FSM, SQLite event log, and Git worktree manager.',
      'Built path-boundary guards and independent verifier checks.',
    ],
    architecture: {
      summary: 'Planner -> Isolated Git Worktree -> Coding Agent -> Independent Verifier -> Repair Loop.',
      layers: [
        {
          name: 'Orchestration & Isolation',
          description: 'Task framing and branch-isolated workspace.',
          nodes: [
            { label: 'Planner & FSM', detail: 'Acceptance criteria & SQLite event log' },
            { label: 'Git Worktree', detail: 'Protects main developer checkout' },
          ],
        },
        {
          name: 'Execution & Verification',
          description: 'Tool sandbox and independent checks.',
          nodes: [
            { label: 'Coding Agent', detail: 'Scoped file & test tool execution' },
            { label: 'Independent Verifier', detail: 'Inspects diffs & test exit codes' },
          ],
        },
      ],
      subsystems: [
        { title: 'Git Worktree Sandbox', description: 'Isolates code edits from uncommitted user work.' },
        { title: 'Dual Benchmark Harness', description: 'Separates deterministic safety tests from live Gemini model runs.' },
      ],
    },
    decisions: [
      {
        title: 'Report live-model failures separately from deterministic checks',
        choice: 'Publish both 31/31 deterministic safety checks and the 1/4 unscripted live Gemini result.',
        tradeoff: 'Avoids inflated marketing numbers and highlights where multi-file reasoning still breaks.',
      },
    ],
    challenges: [
      {
        challenge: 'Live unscripted models failing hidden multi-file acceptance tests (3/4 failed)',
        approach: 'Logged exact failure traces to improve repository context retrieval and planner decomposition.',
      },
    ],
    validation: {
      date: '4 November 2026 (Owner-Reported CI)',
      summary: '31/31 deterministic safety and orchestration checks passed; live Gemini model benchmark passed 1/4 scenarios.',
      metrics: [
        { value: '31 / 31', label: 'Deterministic Safety', note: 'Caught 6/6 baseline fake fixes' },
        { value: '1 / 4', label: 'Live Gemini Run', note: 'Unscripted multi-file benchmark' },
      ],
      checks: [
        { name: 'Deterministic E2E & Adversarial Regression', result: '31/31 passed' },
        { name: 'Live Gemini Model Benchmark', result: '1/4 passed (3 failed hidden tests)' },
      ],
      caveat: 'Experimental prototype; live model reliability on multi-file tasks requires significant improvement.',
    },
    limitations: [
      'Live model coding success remains limited (1/4 in documented run) on complex multi-file tasks.',
      'Worktrees isolate Git state, not full untrusted OS syscalls (needs Docker for arbitrary code).',
    ],
    whatsNext: [
      'Improve multi-file dependency context retrieval for the planner and repair stages.',
    ],
  },
  {
    slug: 'bluecarbon-registry',
    number: '07',
    title: 'BlueCarbon Registry',
    shortTitle: 'BLUECARBON REGISTRY',
    categoryLabel: 'EXPERIMENTAL ENGINEERING',
    filterCategory: 'Experimental Engineering',
    featuredFlagship: false,
    status: 'Research Prototype',
    sourceVisibility: 'Public Repository',
    shortDescription:
      'A blockchain-enabled Monitoring, Reporting and Verification prototype for coastal blue-carbon ecosystems.',
    subtitle:
      'Combines SHA-256 evidence integrity, GIS polygon overlap checks, IPCC carbon equations, and EVM smart contract anchoring.',
    technologies: ['TypeScript', 'React', 'Supabase', 'PostgreSQL', 'Solidity', 'EVM', 'Leaflet'],
    links: [
      { label: 'GitHub Repository', url: 'https://github.com/MokuLakshithReddy/bluecarbon-registry', type: 'github' },
      { label: 'CI Run #40334221068', url: 'https://github.com/MokuLakshithReddy/bluecarbon-registry/actions/runs/40334221068', type: 'ci' },
    ],
    visualKind: 'bluecarbon',
    metadata: {
      role: 'Full-Stack & Smart Contract Developer',
      runtime: 'React + Supabase Postgres + Solidity EVM',
      platform: 'Web & EVM Testnet',
      distribution: 'Public Open-Source Prototype',
    },
    problem: {
      overview:
        'Coastal carbon MRV workflows suffer from fragmented field evidence, overlapping spatial claims, and opaque regional sequestration assumptions.',
      frictionPoints: [
        'Post-upload tampering or substitution of field survey files.',
        'Overlapping project polygons leading to double-counting.',
      ],
      coreInsight:
        'Bind evidence files to SHA-256 hashes, enforce spatial containment checks, expose scientific uncertainty explicitly, and anchor approved records via a transactional outbox.',
    },
    idea: {
      summary:
        'An end-to-end digital MRV prototype integrating Leaflet spatial validation, IPCC carbon formulas with uncertainty tiers, human verification, and Solidity contract anchoring.',
      principles: [
        'Cryptographic SHA-256 binding between storage URIs and evidence records.',
        'Topological polygon containment and overlap checks.',
        'Transactional outbox relayer for resilient EVM anchoring.',
      ],
    },
    contribution: [
      'Built the React/Leaflet GIS frontend, Supabase RLS policies, carbon methodology engine, Solidity contract, and outbox worker.',
    ],
    architecture: {
      summary: 'Field Evidence -> SHA-256 & GIS Validation -> IPCC Modeling -> Human Verification -> Outbox -> EVM Contract.',
      layers: [
        {
          name: 'Evidence & Spatial Layer',
          description: 'Tamper detection and GIS boundary enforcement.',
          nodes: [
            { label: 'Evidence Hashing', detail: 'SHA-256 URI binding' },
            { label: 'Geospatial Engine', detail: 'Polygon containment & Haversine area' },
          ],
        },
        {
          name: 'Science & Ledger Layer',
          description: 'IPCC modeling and blockchain anchoring.',
          nodes: [
            { label: 'Carbon Engine', detail: '3 uncertainty tiers + stress validation' },
            { label: 'Outbox & Solidity', detail: 'Transactional EVM anchoring' },
          ],
        },
      ],
      subsystems: [
        { title: 'Scientific Carbon Engine', description: 'Calibrated across 3 reference studies (4.1% MAPE) and stress-tested on dwarf mangroves.' },
        { title: 'Transactional Outbox', description: 'Ensures reliable EVM anchoring with backoff.' },
      ],
    },
    decisions: [
      {
        title: 'Publish dwarf-mangrove stress-test overprediction openly',
        choice: 'Document the 56.5% overprediction discovered in Gulf of Kutch stress tests.',
        tradeoff: 'Demonstrates empirically why regional defaults cannot be applied blindly without ground soil calibration.',
      },
    ],
    challenges: [
      {
        challenge: 'Atomic consistency between database approval and blockchain transaction state',
        approach: 'Implemented a transactional outbox state machine (VERIFIED_PENDING_ANCHOR) processed by an idempotent worker.',
      },
    ],
    validation: {
      date: '26 October 2026 (Public CI)',
      summary: 'GitHub Actions CI passed 196/196 tests including 5 in-process Solidity tests.',
      metrics: [
        { value: '196 / 196', label: 'CI Tests Passed', note: 'GitHub Actions Run #40334221068' },
        { value: '5', label: 'Solidity Tests', note: 'In-process EVM checks' },
      ],
      checks: [
        { name: 'Hashing, GIS & Outbox Pipeline', result: '196/196 passed' },
        { name: 'Solidity Smart Contract Tests', result: '5 passed' },
      ],
      caveat: 'Pre-review research prototype; not formally accredited by any regulatory carbon registry or third-party smart contract auditor.',
    },
    limitations: [
      'Not formally certified for live carbon credit issuance.',
      'Smart contract security notes are an internal runbook rather than an external audit firm report.',
    ],
    whatsNext: [
      'Expand region-specific mangrove biomass calibrations for extreme ecological zones.',
    ],
  },
]

export const flagshipProjects = projects.filter((p) => p.featuredFlagship)

export function getProjectBySlug(slug?: string): ProjectCaseStudy | undefined {
  if (!slug) return undefined
  if (slug === 'cluely-copilot') {
    return projects.find((p) => p.slug === 'scandium-assistant')
  }
  return projects.find((p) => p.slug === slug)
}
