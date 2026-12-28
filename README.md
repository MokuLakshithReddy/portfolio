# Lakshith Reddy — Interactive Neural Portfolio ("The Mind of a Builder")

Interactive 3D neural portfolio for **Lakshith Reddy** (`AI & ML Student · Product Builder`), pairing an interactive 6-layer 3D anatomical neural human brain (`Three.js` + `GLSL` + `GSAP ScrollTrigger`) with case studies, hardware lab prototypes, and an engineering journal.

## Architecture Overview

- **Framework & 3D Stack**: React 19, TypeScript, React Router v7, Three.js (`GLTFLoader`, custom `ShaderMaterial` pipelines, `Raycaster`, `THREE.Timer`), GSAP (`ScrollTrigger`), Motion (`motion/react`), Tailwind CSS v4, Lucide Icons, Vite 8.
- **Interactive Neural Brain Engine (`src/components/neural/`)**:
  - Loads anatomical Desikan-Killiany pial cortex, cerebellum, and brainstem geometry (`public/models/human-brain.glb`, see [`public/models/ATTRIBUTION.md`](public/models/ATTRIBUTION.md)).
  - Synthesizes 6 distinct layers (`brainNetworkBuilder.ts` + `brainShaders.ts`): anatomical cortical fold shell, cortical axon pathways, asynchronous soma neurons, synaptic hubs, multi-hop electrical action-potential pulses, orbital ellipses, and ambient dendrite field.
  - Supports a 6-state animation machine (`IDLE`, `POINTER_HOVER`, `REGION_HOVER`, `REGION_CLICK`, `REGION_TRANSITION`, `EXIT`), keyboard navigation (`Tab`/`Enter`/`Escape`), reduced-motion static rendering, `IntersectionObserver` off-screen pausing, visibility-tab pausing, and an automatic interactive SVG fallback when WebGL is unavailable.
- **Routes**:
  - `/` — Neural Brain Hero + 5 interactive brain region panels (`Product Thinking`, `Creativity`, `Engineering`, `Learning`, `Experiments`), GSAP ScrollTrigger `"Explore My Mind"` (`Think.`, `Build.`, `Create.`), Selected Work, Engineering Approach, Engineering Lab, Build Notes, Personal Philosophy, and Footer
  - `/work` — Full project index with category filters (`All`, `AI Products`, `Developer Tools`, `Experimental Engineering`, `Hardware`)
  - `/projects/:slug` — 10-section engineering case studies (`Scandium Assistant`, `Secret Leak Detector` with interactive `DETECT → PROVE → TRACE → FIX → RESCAN` workflow, `IOL` with `.ai` syntax examples and capability ledger, plus supporting projects)
  - `/lab` & `/lab/:slug` — Hardware, robotics, vision, and Physical AI prototypes (`NightSight`, `Robotics`, `Smart Object Detection`, `Physical AI`)
  - `/notes` & `/notes/:slug` — Technical journal with category filters, reading-time calculation, and honest empty state until articles are published
  - `/about` — Background, Malla Reddy Vishwavidyapeeth B.Tech AI & ML (2029), experience, skills, open-source activity, and GitHub activity heatmap
  - `/contact` — Direct channels and validated contact form
- **SEO & Prerendering**: `scripts/prerender-routes.mjs` emits route-specific static `index.html` metadata for every route listed in `src/data/seoMetadata.json`, backed by `vercel.json` SPA rewrites and `public/sitemap.xml`.

## Content Management

See [docs/ADDING_CONTENT.md](docs/ADDING_CONTENT.md) for instructions on adding projects, Lab experiments, and Build Notes. Motion timing tokens live in `src/data/motionTokens.ts` and brain region mappings live in `src/data/brainRegions.ts`.

## Development & Verification

```bash
# Install dependencies
npm ci

# Start local dev server
npm run dev

# Typecheck, build, and prerender SEO routes
npm run build

# Run unit and Puppeteer browser E2E tests (set CHROME_PATH to Chrome/Chromium executable)
npm test
```

## Deployment (Vercel)

The repository includes `vercel.json` and runs `npm run build` (`tsc -b && vite build && node scripts/prerender-routes.mjs`) producing `dist/`.
