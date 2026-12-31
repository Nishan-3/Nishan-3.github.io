import type { Benchmark, CaseStudySection, KeyFigure, PipelineStage, ScopeRow } from './types'

// Figures: PriceLens engineering handoff, December 23, 2026.
// Keep the dates whenever these are edited.
const base = import.meta.env.BASE_URL

export const priceLens = {
  name: 'PriceLens',
  caseStudyUrl: `${base}pricelens/`,
  summary: 'A trading-card price-comparison engine that turns inconsistent listings from independent stores into one PostgreSQL catalog, using deterministic rules to match listings to exact printings.',
  technologies: ['TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'React', 'Zod', 'Playwright', 'GitHub Actions'],
  scopeNote: 'Local catalog, December 23, 2026. Most prices are historical records, not current offers.',
}

// The recording shows only the four stores reviewed for publication, with store photos withheld.
export const demo = {
  videoUrl: `${base}media/pricelens-demo.mp4`,
  posterUrl: `${base}media/pricelens-demo-poster.webp`,
  caption: 'Recorded December 23, 2026, using four reviewed stores. Prices shown are not live.',
}

export const keyFigures: KeyFigure[] = [
  { value: '8.2 million', label: 'store listings in the local catalog' },
  { value: '124', label: 'independent stores integrated' },
  { value: '1,682 to 13.5 ms', label: 'default search p95, in a local test' },
]

export const keyFiguresNote = 'Catalog counted December 23, 2026; most prices are historical. Search measured December 18, 2026, on 2.6 million active listings.'

export const scope: ScopeRow[] = [
  { measure: 'Store listings', value: '8.2 million stored' },
  { measure: 'Stores', value: '124' },
  { measure: 'Products', value: '290,000 canonical' },
  { measure: 'Cross-store comparisons', value: 'Yes, from stored prices' },
]

export const benchmarks: Benchmark[] = [
  {
    title: 'Default search latency, p95', unit: 'ms', before: 1682, after: 13.5,
    conditions: 'December 18, 2026. Local, single-client test on 2.6 million active listings.',
  },
  {
    title: 'Database calls per refresh', unit: 'calls', before: 4815, after: 64,
    conditions: 'December 16, 2026. Offline test with 1,200 synthetic offers from three mock stores.',
  },
]

export const pipeline: PipelineStage[] = [
  { name: 'Store sources', detail: 'Shopify, WooCommerce, and JSON-LD product data' },
  { name: 'Ingestion worker', detail: 'Platform adapters, job leases, checkpoints, and request limits' },
  { name: 'Normalize and match', detail: 'Rules for set, number, language, finish, condition, and grade' },
  { name: 'PostgreSQL', detail: 'Products, variants, listings, price history, and job state' },
  { name: 'Express API and React site', detail: 'Validated search, autocomplete, offers, and card pages' },
]

export const caseStudy: CaseStudySection[] = [
  {
    title: 'Problem',
    paragraphs: [
      'The same card is sold under different titles, set names, and conditions across many small stores. A simple text match can confuse a cheap reprint with a valuable original.',
      'PriceLens reads structured store catalogs, identifies the printing, and compares only offers with the same printing, condition, and grade. When shipping, stock, or price age is unknown, it says so.',
    ],
  },
  {
    title: 'Matching printings',
    paragraphs: [
      'Titles, SKUs, tags, and descriptions are parsed into fields such as game, set, collector number, language, and finish. The matcher is rule-based, so each decision can be explained and tested.',
      'Listings without enough evidence stay unmatched, because a wrong match would show a false lowest price. On December 23, 2026, 76.4% of active listings were matched. That is coverage, not accuracy, which has not been measured against labelled data.',
    ],
  },
  {
    title: 'Recovering from failure',
    paragraphs: [
      'PostgreSQL also runs the job queue. Workers hold timed leases, and each page of listings commits in the same transaction as the crawl position, so neither can get ahead of the other.',
      'Recovery was tested by force-killing workers. Both abandoned jobs were recovered on restart. When a store returns HTTP 429, the pause is saved to the database and grows with repeated limits, so a restart does not cause an immediate retry.',
    ],
  },
  {
    title: 'Making search fast',
    paragraphs: [
      'The original search aggregated listings on every request. Trigger-maintained summary tables moved that work to writes, partial covering indexes matched the common filters, and queries now sort narrow keys before loading full details.',
      'The tradeoff is extra work on each write. Some filters outside the default search still take hundreds of milliseconds on the full local index.',
    ],
  },
  {
    title: 'Storing price history',
    paragraphs: [
      'Batched writes compare price, shipping, currency, and stock with the stored values. History is written only when one of them changes, while the listing records when it was last checked.',
      'Unique keys and conflict-aware upserts prevent duplicate offers when jobs retry or overlap. A full check on December 23, 2026 found none among the stored listings.',
    ],
  },
  {
    title: 'Separating public from private',
    paragraphs: [
      'The small demo version uses its own hosted database, containing only stores reviewed for publication. The private machine opens every connection, and the public API has no route back to the private catalog.',
    ],
  },
]

export const limitations: string[] = [
  'Most stored prices are out of date. Collection is paused for most stores because permission for automated access is missing or unconfirmed.',
  'The demo covers only a few reviewed stores, so it does not show cross-store comparisons.',
  'Matching accuracy is unmeasured. A labelled sample is the next step.',
  'Shipping costs are not known for stored listings, so comparisons cover item price only.',
  'The benchmarks are local and dated. They do not describe a hosted service.',
]
