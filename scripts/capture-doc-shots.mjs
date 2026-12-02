// Documentation screenshots of the development platform's screens: photographs each screen at 1440px wide, measures the numbered
// callouts, saves the pictures to src/assets/documentation/dev-*.jpg and writes src/pages/documentation/content/dev-screenshots.ts.
//
//   npm run dev                          # in one terminal
//   node scripts/capture-doc-shots.mjs   # in another; BASE_URL=http://localhost:5173 by default
//
// Screens come from two places. `/doc-captures/<key>` renders a recreation of a platform screen (src/pages/doc-captures/), whose
// callouts are the elements marked `data-callout`. The other public pages are the prototype's own, which the platform's were built
// from; their callouts are given here as selectors. Each callout's marker sits on the top-left corner of what it labels.
import { writeFileSync } from 'node:fs'
import { chromium } from 'playwright'

const BASE = process.env.BASE_URL ?? 'http://localhost:5173'
const WIDTH = 1440

/** [key, title, path, height (null = the whole page), callouts for prototype pages: [selector, label][], top (px cropped off the top, e.g. the site header)] */
const SHOTS = [
  ['event-details', 'Event: Details', '/doc-captures/event-details'],
  ['event-page', 'An event page', '/doc-captures/event-page'],
  [
    'dataset-page',
    'A dataset page',
    '/explore/datasets/ds-4',
    1026,
    [
      ['main h1', 'The dataset’s name'],
      ['button[aria-label^="Download dataset"]', 'Download the dataset'],
      ['button[aria-label="Share dataset"]', 'Share it'],
      ['section[aria-labelledby="dna-story-heading"]', 'What this data tells us'],
      ['section[aria-labelledby="dna-context-heading"]', 'Sector and geography'],
      ['section[aria-label="Provenance and trust"]', 'Licence, source and last updated'],
      ['[aria-label="Dataset views"]', 'Data, Visualisations, Metadata and Connected to'],
    ],
    // The site header and breadcrumb.
    124,
  ],
]

const launchOptions = process.env.PLAYWRIGHT_CHROMIUM_PATH ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_PATH } : {}
const browser = await chromium.launch(launchOptions)
const page = await browser.newPage({ viewport: { width: WIDTH, height: 900 }, deviceScaleFactor: 1 })
const results = []

for (const [key, title, path, height = null, selectors = [], top = 0] of SHOTS) {
  await page.goto(`${BASE}${path}`, { waitUntil: 'networkidle' })
  await page.waitForTimeout(400)
  const pageHeight = await page.evaluate(() => document.documentElement.scrollHeight)
  const h = height ? Math.min(height, pageHeight - top) : pageHeight - top

  // Callouts: marked elements on a recreation, selectors on a prototype page. Anything outside the picture is left out.
  const callouts = await page.evaluate(
    ({ selectors, h, width, top }) => {
      const at = (el) => {
        const r = el.getBoundingClientRect()
        return { x: +((Math.max(r.left + window.scrollX - 28, 14) / width) * 100).toFixed(2), y: +(((r.top + window.scrollY + 10 - top) / h) * 100).toFixed(2) }
      }
      const marked = [...document.querySelectorAll('[data-callout]')].map((el) => ({
        n: Number(el.getAttribute('data-callout')),
        label: el.getAttribute('data-callout-label') ?? '',
        ...at(el),
      }))
      const picked = selectors
        .map(([sel, label]) => [document.querySelector(sel), label])
        .filter(([el]) => el)
        .map(([el, label], i) => ({ n: i + 1, label, ...at(el) }))
      return [...marked, ...picked].filter((c) => c.y >= 0 && c.y <= 100).sort((a, b) => a.n - b.n)
    },
    { selectors, h, width: WIDTH, top },
  )
  const missing = selectors.length - callouts.length
  if (selectors.length && missing > 0) console.warn(`${key}: ${missing} callout selector(s) found nothing`)

  await page.screenshot({ path: `src/assets/documentation/dev-${key}.jpg`, type: 'jpeg', quality: 85, clip: { x: 0, y: top, width: WIDTH, height: h }, fullPage: true })
  results.push({ key, title, aspect: `${WIDTH} / ${h}`, callouts })
  console.log(`${key}: ${WIDTH}×${h}, ${callouts.length} callouts`)
}
await browser.close()

const ident = (key) => `dev${key.replace(/(^|-)(\w)/g, (_, __, c) => c.toUpperCase())}Img`
const lines = [
  '/** Screenshots of the development platform\x27s screens for the content-type articles, written by scripts/capture-doc-shots.mjs: do not',
  ' *  edit by hand. Recreated screens use dummy content; see src/pages/doc-captures/. */',
  '',
  "import type { Callout } from '@/pages/documentation/content/types'",
  '',
  ...results.map((r) => `import ${ident(r.key)} from '@/assets/documentation/dev-${r.key}.jpg'`),
  '',
  'export const DEV_SHOTS = {',
  ...results.map((r) => `  '${r.key}': { src: ${ident(r.key)}, title: ${JSON.stringify(r.title)}, aspect: '${r.aspect}', callouts: ${JSON.stringify(r.callouts)} as Callout[] },`),
  '}',
  '',
  'export type DevShotKey = keyof typeof DEV_SHOTS',
  '',
]
writeFileSync('src/pages/documentation/content/dev-screenshots.ts', lines.join('\n'))
console.log(`Wrote ${results.length} screenshots and dev-screenshots.ts`)
