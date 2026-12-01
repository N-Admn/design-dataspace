// Documentation screenshots from real captures of the platform: crops each source screenshot to what matters, covers test entries
// with sample content, joins screenshots that continue one another, and records the numbered callouts. Writes
// src/assets/documentation/platform-*.jpg and src/pages/documentation/content/platform-screenshots.ts.
//
//   node scripts/prepare-doc-screenshots.mjs
//
// Sources live in visuals/documentation/<type>/. Every position below is in pixels of the source screenshot; a part's `crop` is
// [x, y, width, height]. Callout positions are in pixels of the finished picture (parts stacked top to bottom), placed just left of the
// field label they point at, as [x, y, label] or, when the numbers follow the rows of a field table, [x, y, label, number].
import { readFileSync, writeFileSync } from 'node:fs'
import { chromium } from 'playwright'

const SRC = 'visuals/documentation'

const SHOTS = [
  {
    key: 'dataset-files',
    title: 'Dataset: Data Files',
    parts: [
      { file: 'datasets/files-1.png', crop: [0, 0, 1642, 668] },
      { file: 'datasets/files-2.png', crop: [0, 48, 1648, 167] },
    ],
    callouts: [
      [345, 277, 'Upload files from your computer'],
      [1115, 277, 'Or import from GitHub, Hugging Face or Kaggle'],
      [640, 471, 'Drag files here, or browse for them'],
      [1503, 750, 'Open a file to add its title and description'],
    ],
  },
  {
    key: 'dataset-metadata-1',
    title: 'Dataset: Metadata',
    parts: [
      {
        file: 'datasets/metadata-1.png',
        crop: [0, 0, 1652, 735],
        // The test description becomes a sample one, and its character count to match.
        cover: [
          [70, 503, 400, 24, 'Programme Implementation Plan for Balangir district, 2026–27: planned activities and budgets by block.', 75, 515],
          [58, 690, 140, 16, 'Character limit: 102/1000', 60, 698, '12px Inter, "Segoe UI", Arial, sans-serif'],
        ],
      },
    ],
    callouts: [
      [22, 355, 'Dataset name', 1],
      [22, 436, 'Description', 2],
    ],
  },
  {
    key: 'dataset-metadata-2',
    title: 'Dataset: Metadata (continued)',
    parts: [
      { file: 'datasets/metadata-2.png', crop: [0, 0, 1651, 690] },
      { file: 'datasets/metadata-3.png', crop: [0, 178, 1648, 300] },
    ],
    callouts: [
      [18, 111, 'Sector', 3],
      [18, 189, 'Geography', 4],
      [18, 268, 'Tags', 5],
      [18, 440, 'Source Website', 6],
      [800, 440, 'Date of Creation of Dataset', 7],
      [18, 612, 'Source identifier', 8],
      [18, 780, 'Access type', 9],
      [18, 885, 'License', 10],
    ],
  },
  {
    key: 'aimodel-version',
    title: 'AI model: adding a version',
    parts: [{ file: 'ai-models/version-drawer.png', crop: [1318, 0, 598, 612] }],
    callouts: [
      [14, 180, 'Name the version and set its lifecycle stage'],
      [34, 282, 'The first version is the primary one'],
      [186, 549, 'Add how this version is reached'],
    ],
  },
  {
    key: 'aimodel-access-1',
    title: 'AI model: adding an access method',
    parts: [
      {
        file: 'ai-models/access-method-1.png',
        crop: [1319, 0, 598, 903],
        // The test name becomes a sample one.
        cover: [[1366, 369, 240, 28, 'Hosted API', 1373, 383]],
      },
    ],
    callouts: [
      [16, 345, 'Access Method Name', 1],
      [16, 437, 'Provider Type', 2],
      [16, 525, 'Provider Model ID', 3],
      [16, 617, 'API Endpoint URL', 4],
      [16, 709, 'Authentication Type', 5],
    ],
  },
  {
    key: 'aimodel-access-2',
    title: 'AI model: adding an access method (continued)',
    parts: [{ file: 'ai-models/access-method-2.png', crop: [1320, 0, 597, 907] }],
    callouts: [
      [16, 370, 'Request Body Template', 6],
      [16, 580, 'Response Path', 7],
      [284, 580, 'Timeout (seconds)', 8],
      [34, 690, 'Set as Primary access method', 9],
    ],
  },
  {
    key: 'aimodel-info-1',
    title: 'AI model: Model Information',
    parts: [
      {
        file: 'ai-models/model-info-1.png',
        crop: [0, 0, 1640, 772],
        // The test description becomes a sample one.
        cover: [[70, 624, 1490, 34, 'Predicts short-term flood risk for river basin districts from rainfall, terrain and river gauge data, so response teams know where to act first.', 82, 645]],
      },
    ],
    callouts: [
      [18, 349, 'Model Name', 1],
      [18, 465, 'Model Type', 2],
      [18, 556, 'Description', 3],
    ],
  },
  {
    key: 'aimodel-info-2',
    title: 'AI model: Model Information (continued)',
    parts: [
      { file: 'ai-models/model-info-2.png', crop: [2, 0, 1641, 720] },
      { file: 'ai-models/model-info-3.png', crop: [0, 30, 1645, 700] },
    ],
    callouts: [
      [18, 112, 'Target Users', 4],
      [18, 200, 'Intended Use', 5],
      [18, 477, 'Domain', 6],
      [18, 565, 'Sectors', 7],
      [18, 653, 'Tags', 8],
      [16, 742, 'Language Support', 9],
      [16, 830, 'Geography', 10],
      [16, 918, 'Maximum Tokens', 11],
      [16, 1125, 'Model Website', 12],
      [16, 1241, 'Usage License', 13],
    ],
  },
]

const launchOptions = process.env.PLAYWRIGHT_CHROMIUM_PATH ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_PATH } : {}
const browser = await chromium.launch(launchOptions)
const page = await browser.newPage()
const results = []

for (const shot of SHOTS) {
  const parts = shot.parts.map((p) => ({ ...p, data: `data:image/png;base64,${readFileSync(`${SRC}/${p.file}`).toString('base64')}` }))
  const { jpg, width, height } = await page.evaluate(async (parts) => {
    const load = (src) => new Promise((resolve) => { const img = new Image(); img.onload = () => resolve(img); img.src = src })
    const imgs = await Promise.all(parts.map((p) => load(p.data)))
    const width = Math.max(...parts.map((p) => p.crop[2]))
    const height = parts.reduce((sum, p) => sum + p.crop[3], 0)
    const canvas = Object.assign(document.createElement('canvas'), { width, height })
    const ctx = canvas.getContext('2d')
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, width, height)
    let top = 0
    parts.forEach((p, i) => {
      const [x, y, w, h] = p.crop
      ctx.drawImage(imgs[i], x, y, w, h, 0, top, w, h)
      for (const [cx, cy, cw, ch, text, tx, ty, font] of p.cover ?? []) {
        ctx.fillStyle = '#ffffff'
        ctx.fillRect(cx - x, cy - y + top, cw, ch)
        ctx.fillStyle = '#18181b'
        ctx.font = font ?? '15px Inter, "Segoe UI", Arial, sans-serif'
        ctx.textBaseline = 'middle'
        ctx.fillText(text, tx - x, ty - y + top)
      }
      top += h
    })
    return { jpg: canvas.toDataURL('image/jpeg', 0.9), width, height }
  }, parts)
  writeFileSync(`src/assets/documentation/platform-${shot.key}.jpg`, Buffer.from(jpg.split(',')[1], 'base64'))
  const callouts = shot.callouts.map(([x, y, label, n], i) => ({ n: n ?? i + 1, x: +((x / width) * 100).toFixed(2), y: +((y / height) * 100).toFixed(2), label }))
  results.push({ key: shot.key, title: shot.title, aspect: `${width} / ${height}`, callouts })
  console.log(`${shot.key}: ${width}×${height}, ${callouts.length} callouts`)
}
await browser.close()

const ident = (key) => `platform${key.replace(/(^|-)(\w)/g, (_, __, c) => c.toUpperCase())}Img`
writeFileSync(
  'src/pages/documentation/content/platform-screenshots.ts',
  [
    '/** Screenshots of the development platform, from real captures, written by scripts/prepare-doc-screenshots.mjs: do not edit by',
    ' *  hand. The sources are in visuals/documentation/. */',
    '',
    "import type { Callout } from '@/pages/documentation/content/types'",
    '',
    ...results.map((r) => `import ${ident(r.key)} from '@/assets/documentation/platform-${r.key}.jpg'`),
    '',
    'export const PLATFORM_SHOTS = {',
    ...results.map((r) => `  '${r.key}': { src: ${ident(r.key)}, title: ${JSON.stringify(r.title)}, aspect: '${r.aspect}', callouts: ${JSON.stringify(r.callouts)} as Callout[] },`),
    '}',
    '',
    'export type PlatformShotKey = keyof typeof PLATFORM_SHOTS',
    '',
  ].join('\n'),
)
console.log(`Wrote ${results.length} screenshots and platform-screenshots.ts`)
