# Adding Projects, Lab Experiments, and Build Notes

All portfolio content is separated from presentation components and stored as typed TypeScript modules under `src/data/`.

## 1. Adding a New Software Project & Case Study

1. Open `src/data/projects.ts` and append a new `ProjectCaseStudy` object to the `projects` array.
2. Fill in the 10 standard case-study sections (`metadata`, `problem`, `idea`, `contribution`, `architecture`, `decisions`, `challenges`, `validation`, `limitations`, `whatsNext`).
3. Set `filterCategory` to one of `'AI Products' | 'Developer Tools' | 'Experimental Engineering'`, and `featuredFlagship` to `true` only if it should appear in the 3-card Homepage Selected Work section.
4. Add its SEO entry (`path`, `title`, `description`) to `src/data/seoMetadata.json` and `public/sitemap.xml` so `npm run build` prerenders static HTML metadata for `/projects/<slug>`.

## 2. Adding an Engineering Lab Experiment

1. Open `src/data/lab.ts` and append a `LabExperiment` entry to `labExperiments`.
2. Choose an honest status from `'Exploring' | 'Prototype' | 'Testing' | 'Paused' | 'Completed'`.
3. Add a schematic visual case in `src/components/LabVisual.tsx` (or reuse an existing `visualKind`) unless adding real, verified hardware photographs inside `public/images/`.
4. Register `/lab/<slug>` in `src/data/seoMetadata.json` and `public/sitemap.xml`.

## 3. Publishing a Build Note

1. Open `src/data/notes.ts` and append an `EngineeringNote` object to `engineeringNotes`:

```ts
{
  slug: 'my-real-build-note',
  title: 'Example: Measuring VAD Latency Under Speaker Crosstalk',
  category: 'Engineering', // 'Engineering' | 'AI' | 'Product Thinking' | 'Experiments' | 'Lessons Learned'
  publishedAt: '2026-12-28',
  summary: 'Short factual summary of what was tested and learned.',
  blocks: [
    { type: 'paragraph', text: 'First paragraph...' },
    { type: 'heading', text: 'Measurement Setup' },
    { type: 'code', language: 'ts', code: 'const example = true' },
    { type: 'list', items: ['Finding one', 'Finding two'] },
  ],
}
```

2. Reading time (`calculateReadingTime`) and category filtering on `/notes` and `/` update automatically—no component edits required.
3. Always verify with `npm run lint`, `npm run build`, and `npm test` before deploying.
