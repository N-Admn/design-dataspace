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
    key: 'profile-mine',
    title: 'My Profile',
    parts: [
      {
        file: 'profiles/my-profile.png',
        crop: [18, 40, 1852, 730],
        // The email address, and initials in place of the profile photo.
        cover: [
          [292, 364, 260, 26, '', 0, 0, undefined, { blur: 6 }],
          [26, 70, 62, 62, '', 0, 0, undefined, { sample: [100, 150] }],
          [30, 74, 54, 54, 'UR', 57, 101, '600 18px Inter, "Segoe UI", Arial, sans-serif', { circle: true, fill: '#fdba74', color: '#18181b', align: 'center' }],
        ],
      },
    ],
    callouts: [
      [14, 497, 'Profile, under Account'],
      [254, 144, 'Personal information'],
      [254, 533, 'About: a short bio'],
    ],
  },
  {
    key: 'profile-organisation',
    title: 'My Organization Profile',
    parts: [
      {
        file: 'profiles/org-profile.png',
        crop: [18, 40, 1852, 786],
        // The organisation's email address and location.
        cover: [
          [1068, 282, 260, 26, '', 0, 0, undefined, { blur: 6 }],
          [292, 474, 240, 26, '', 0, 0, undefined, { blur: 6 }],
        ],
      },
    ],
    callouts: [
      [14, 539, 'Profile, under Account'],
      [255, 144, 'Organization details'],
      [255, 533, 'About: description and logo'],
    ],
  },
  {
    key: 'profile-members',
    title: 'Admin & Members',
    parts: [
      {
        file: 'profiles/org-members.png',
        crop: [18, 40, 1852, 680],
        // Every member's email address.
        cover: [[830, 232, 270, 430, '', 0, 0, undefined, { blur: 6 }]],
      },
    ],
    callouts: [
      [14, 194, 'Admin & Members'],
      [1677, 47, 'Add Member'],
      [228, 117, 'Search, filter and choose columns'],
      [1240, 166, 'Each member’s role'],
      [1760, 210, 'Edit or remove a member'],
    ],
  },
  {
    key: 'publication-page',
    title: 'A publication page',
    parts: [
      {
        file: 'publications/page.png',
        // The content column, without the breadcrumb or scrollbars.
        crop: [280, 40, 1340, 782],
        // A sample description in place of the test one.
        cover: [[330, 255, 500, 24, "How open South Asia’s water data is, country by country, and what is still missing.", 332, 267, '14px Inter, "Segoe UI", Arial, sans-serif', { sample: [320, 250], color: '#52525b' }]],
      },
    ],
    callouts: [
      [32, 139, 'Type, title, description, topics and publisher'],
      [1086, 51, 'Download all the files, or Share'],
      [32, 412, 'Licence, number of files, publication date and source'],
      [190, 541, 'Files and media: choose one to view it'],
      [1030, 625, 'Open the file in a new tab, or download it'],
    ],
  },
  {
    key: 'publication-files-1',
    title: 'Publication: Files',
    parts: [{ file: 'publications/files-1.png', crop: [0, 0, 1636, 765] }],
    callouts: [
      [640, 358, 'Drag files here, or browse for them', 1],
      [50, 558, 'Or add a YouTube video', 2],
      [50, 686, 'Change the order', 3],
      [1480, 689, 'Edit or delete a file', 4],
      [88, 746, 'Add a description (optional)', 5],
    ],
  },
  {
    key: 'publication-files-2',
    title: 'Publication: Files (continued)',
    parts: [{ file: 'publications/files-2.png', crop: [0, 0, 1616, 560] }],
    callouts: [[56, 350, 'A YouTube video, shown with its thumbnail', 6]],
  },
  {
    key: 'publication-details-1',
    title: 'Publication: Details',
    parts: [
      {
        file: 'publications/details-1.png',
        crop: [0, 0, 1635, 680],
        cover: [[82, 408, 900, 22, "How open South Asia’s water data is, country by country, and what is still missing.", 86, 419, '14px Inter, "Segoe UI", Arial, sans-serif']],
      },
    ],
    callouts: [
      [30, 302, 'Resource Name', 1],
      [30, 384, 'Description / Abstract', 2],
      [30, 529, 'Date', 3],
      [30, 611, 'External Source Link', 4],
    ],
  },
  {
    key: 'publication-details-2',
    title: 'Publication: Details (continued)',
    parts: [
      {
        file: 'publications/details-2.png',
        crop: [0, 0, 1640, 605],
        // The contributor's email address.
        cover: [
          [122, 207, 126, 20, '', 0, 0, undefined, { blur: 5 }],
          // Initials in place of the profile photo.
          [83, 190, 34, 34, '', 0, 0],
          [84, 191, 32, 32, 'UR', 100, 207, '600 12px Inter, "Segoe UI", Arial, sans-serif', { circle: true, fill: '#fdba74', color: '#18181b', align: 'center' }],
        ],
      },
    ],
    callouts: [
      [30, 58, 'Contributors', 5],
      [30, 360, 'Resource Type', 6],
      [790, 360, 'Usage Rights', 7],
      [30, 438, 'Sector / Domain', 8],
      [30, 521, 'Geography', 9],
    ],
  },
  {
    key: 'collaborative-page',
    title: 'A collaborative page',
    // Three screenshots down the page, each cropped to the content column: no site header, breadcrumb or scrollbars.
    parts: [
      { file: 'collaboratives/page-1.png', crop: [270, 150, 1350, 695] },
      { file: 'collaboratives/page-2.png', crop: [270, 50, 1350, 680] },
      { file: 'collaboratives/page-3.png', crop: [270, 150, 1350, 615] },
    ],
    callouts: [
      [20, 120, 'Name, sectors and SDG goals'],
      [1112, 29, 'Collaborate, and Share'],
      [556, 95, 'What it includes, in numbers'],
      [12, 725, 'About this collaborative: description, website, geography and last updated'],
      [12, 1208, 'What it connects, and a QR code to its page'],
      [12, 1409, 'The datasets and use cases in it'],
      [12, 1707, 'Organisations and Partners, with each one’s role'],
    ],
  },
  {
    key: 'collab-about-1',
    title: 'Collaborative: About',
    parts: [{ file: 'collaboratives/about-1.png', crop: [0, 0, 1660, 737] }],
    callouts: [
      [30, 308, 'Cover Image', 1],
      [30, 576, 'Logo', 2],
    ],
  },
  {
    key: 'collab-about-2',
    title: 'Collaborative: About (continued)',
    parts: [
      { file: 'collaboratives/about-2.png', crop: [0, 0, 1636, 670] },
      { file: 'collaboratives/about-3.png', crop: [0, 150, 1632, 428] },
    ],
    callouts: [
      [250, 49, 'Collaborative Name', 3],
      [28, 158, 'Subdomain', 4],
      [28, 268, 'Description', 5],
      [28, 570, 'External Link', 6],
      [28, 773, 'Sectors', 7],
      [28, 856, 'SDG Goals', 8],
      [28, 938, 'Tags', 9],
      [28, 1021, 'Geography', 10],
    ],
  },
  {
    key: 'collab-people',
    title: 'Collaborative: People',
    parts: [{ file: 'collaboratives/people.png', crop: [0, 0, 1633, 500] }],
    callouts: [
      [30, 317, 'Search for people and organisations on the platform'],
      [1345, 382, 'Each one’s role: Contributor, Partner or Supporter'],
      [1445, 234, 'Add someone who isn’t listed yet'],
    ],
  },
  {
    key: 'collab-content',
    title: 'Collaborative: Content',
    parts: [{ file: 'collaboratives/content.png', crop: [0, 0, 1641, 690] }],
    callouts: [
      [36, 236, 'Datasets: search and connect published ones'],
      [1232, 238, 'Connect a dataset, or create a new one'],
      [36, 484, 'Use Cases: the same, for use cases'],
    ],
  },
  {
    key: 'usecase-builder-1',
    title: 'Use case: Builder',
    parts: [
      {
        file: 'use-cases/builder-1.png',
        crop: [0, 0, 1647, 675],
        // A tidy file name and a sample subtitle in place of the test ones.
        cover: [
          [155, 390, 400, 26, 'climate-health-cover.png', 159, 402, '600 15px Inter, "Segoe UI", Arial, sans-serif'],
          [85, 597, 300, 26, 'How climate data helps predict leishmaniasis', 91, 610, '15px Inter, "Segoe UI", Arial, sans-serif'],
        ],
      },
    ],
    callouts: [
      [32, 325, 'Thumbnail', 1],
      [32, 492, 'Use Case Title', 2],
      [32, 574, 'Subtitle', 3],
    ],
  },
  {
    key: 'usecase-builder-2',
    title: 'Use case: Builder (continued)',
    parts: [
      { file: 'use-cases/builder-2.png', crop: [0, 0, 1647, 752] },
      {
        file: 'use-cases/builder-3.png',
        crop: [0, 95, 1651, 230],
        // A sample dashboard address in place of a personal one.
        cover: [[84, 222, 900, 26, 'https://superset.example.org/superset/dashboard/climate-health/', 90, 234, '14px Inter, "Segoe UI", Arial, sans-serif']],
      },
    ],
    callouts: [
      [400, 36, 'Content', 4],
      [32, 858, 'Dashboard URL', 5],
    ],
  },
  {
    key: 'usecase-connect-1',
    title: 'Use case: Connect',
    parts: [{ file: 'use-cases/connect-1.png', crop: [0, 0, 1638, 645] }],
    callouts: [
      [30, 323, 'Tags', 1],
      [30, 405, 'SDG Goals', 2],
      [30, 488, 'Sectors', 3],
      [30, 570, 'Geography', 4],
    ],
  },
  {
    key: 'usecase-connect-2',
    title: 'Use case: Connect (continued)',
    parts: [{ file: 'use-cases/connect-2.png', crop: [0, 0, 1648, 530] }],
    callouts: [
      [30, 44, 'Datasets', 5],
      [30, 293, 'People & Organisations', 6],
    ],
  },
  {
    key: 'usecase-page',
    title: 'A use case page',
    // The whole page on dev, without the site header, breadcrumb and footer.
    parts: [{ file: 'use-cases/page.png', crop: [0, 128, 1440, 2295] }],
    callouts: [
      [18, 111, 'Place, publication date, title and publisher'],
      [18, 588, 'Cover image'],
      [18, 961, 'Share, and the contributors'],
      [314, 949, 'The story'],
      [18, 1238, 'Explore the data: an embedded dashboard'],
      [18, 1781, 'Datasets behind this story'],
      [18, 2130, 'Tags, SDG goals and sector'],
    ],
  },
  {
    key: 'nav-user-dashboard',
    title: 'The User Dashboard',
    parts: [
      {
        file: 'navigation/user-dashboard.png',
        crop: [0, 0, 1917, 450],
        // The sample account's initials in place of a real one.
        cover: [
          [1788, 25, 32, 32, 'AV', 1804, 41, '600 12px Inter, "Segoe UI", Arial, sans-serif', { sample: [1804, 30], circle: true, color: '#0b3a66', align: 'center' }],
          // The browser's scrollbar.
          [4, 368, 20, 66, '', 0, 0],
        ],
      },
    ],
    callouts: [
      [500, 357, 'Contribute individually'],
      [1215, 357, 'Contribute as part of an organisation'],
    ],
  },
  {
    key: 'nav-org-sidebar',
    title: 'An organisation’s dashboard sidebar',
    parts: [
      {
        file: 'navigation/org-sidebar.png',
        crop: [0, 110, 353, 618],
        // The browser's scrollbar.
        cover: [
          [4, 366, 12, 64, '', 0, 0, undefined, { sample: [10, 450] }],
          [16, 366, 2, 64, '', 0, 0, undefined, { sample: [16, 450] }],
          [18, 366, 3, 64, '', 0, 0],
        ],
      },
    ],
    callouts: [
      [20, 68, 'The organisation you are working for'],
      [20, 128, 'The kinds of content you can add and manage'],
      [20, 204, 'Admin & Members: the organisation’s team'],
      [20, 546, 'Your profile'],
      [20, 593, 'Back to the User Dashboard'],
    ],
  },
  {
    key: 'nav-header',
    title: 'The header, signed in',
    parts: [
      {
        file: 'navigation/header-signed-in.png',
        crop: [0, 0, 1897, 262],
        // A sample account in place of a real one: the avatar's initials, and the name and email in the account menu.
        cover: [
          [1770, 21, 31, 31, 'AV', 1785, 37, '600 12px Inter, "Segoe UI", Arial, sans-serif', { sample: [1775, 26], circle: true, color: '#0b3a66', align: 'center' }],
          [1655, 78, 150, 20, 'Asha Verma', 1659, 88, '13px Inter, "Segoe UI", Arial, sans-serif'],
          [1655, 98, 150, 18, 'asha@example.org', 1659, 106, '13px Inter, "Segoe UI", Arial, sans-serif'],
        ],
      },
    ],
    callouts: [
      [1043, 62, 'Explore: Datasets, Prompts and Publications'],
      [1370, 62, 'Sectors, Use Cases, Events, Collaboratives, Publishers and About Us'],
      [1640, 140, 'Your account: Dashboard and Log Out'],
      [1856, 62, 'Language'],
    ],
  },
  {
    key: 'aimodel-page',
    title: 'An AI model page',
    parts: [
      {
        file: 'ai-models/model-page.png',
        crop: [0, 0, 1445, 842],
        // Edit is shown only to the model's owner: the page as everyone else sees it.
        cover: [[1268, 8, 112, 54, '', 0, 0]],
      },
    ],
    callouts: [
      [445, 92, 'AI Model, its type and domain, and the name'],
      [565, 249, 'Publisher, primary version and last updated'],
      [1235, 347, 'Evaluate the model on ParakhAI'],
      [225, 421, 'Overview and Versions'],
      [235, 522, 'What the model does, its intended use and who it is built for'],
      [250, 772, 'Model type, domain, languages and other details'],
    ],
  },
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
      // A cover is [x, y, width, height, text, textX, textY, font?, options?]. Options: `sample` [x, y] takes the fill colour from that
      // source pixel instead of white, `circle` fills a circle inside the box (e.g. an avatar), `color` is the text colour, `align` its
      // alignment, `fill` a fill colour, and `blur` (px) blurs the box instead of covering it, e.g. an email address.
      for (const [cx, cy, cw, ch, text, tx, ty, font, opts = {}] of p.cover ?? []) {
        if (opts.blur) {
          ctx.save()
          ctx.beginPath()
          ctx.rect(cx - x, cy - y + top, cw, ch)
          ctx.clip()
          ctx.filter = `blur(${opts.blur}px)`
          ctx.drawImage(imgs[i], x, y, w, h, 0, top, w, h)
          ctx.restore()
          continue
        }
        if (opts.sample) {
          const [r, g, b] = ctx.getImageData(opts.sample[0] - x, opts.sample[1] - y + top, 1, 1).data
          ctx.fillStyle = `rgb(${r}, ${g}, ${b})`
        } else ctx.fillStyle = opts.fill ?? '#ffffff'
        if (opts.circle) {
          ctx.beginPath()
          ctx.arc(cx - x + cw / 2, cy - y + top + ch / 2, Math.min(cw, ch) / 2, 0, Math.PI * 2)
          ctx.fill()
        } else ctx.fillRect(cx - x, cy - y + top, cw, ch)
        ctx.fillStyle = opts.color ?? '#18181b'
        ctx.font = font ?? '15px Inter, "Segoe UI", Arial, sans-serif'
        ctx.textBaseline = 'middle'
        ctx.textAlign = opts.align ?? 'left'
        ctx.fillText(text, tx - x, ty - y + top)
        ctx.textAlign = 'left'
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
