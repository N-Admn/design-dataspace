import { shot } from '@/pages/documentation/content/shots'
import { PLATFORM_SHOTS, type PlatformShotKey } from '@/pages/documentation/content/platform-screenshots'
import type { Article, MediaSpec } from '@/pages/documentation/content/types'

/** A real capture of the platform (scripts/prepare-doc-screenshots.mjs). */
const capture = (key: PlatformShotKey, alt: string): MediaSpec => {
  const s = PLATFORM_SHOTS[key]
  return { kind: 'media', title: s.title, alt, src: s.src, aspect: s.aspect, callouts: s.callouts }
}

export const PLATFORM_REFERENCE: Article[] = [
  {
    slug: 'profile-and-organisation',
    title: 'Manage your profile and your organisation',
    group: 'platform-reference',
    intro: 'Keep your own profile up to date and, if you work for an organisation, its profile and its members.',
    aliases: ['profile', 'organisation', 'organization', 'members', 'admin', 'roles', 'add member', 'bio', 'logo', 'publishers', 'account'],
    related: ['navigating-the-platform', 'dashboard-and-organisations'],
    sections: [
      {
        id: 'choose-a-workspace',
        title: 'Choose a workspace',
        blocks: [
          {
            type: 'p',
            text: 'Click your avatar at the top right and choose Dashboard. Choose My Dashboard to work on your own profile, or Organizations to work on an organisation you belong to.',
          },
          { type: 'visual', visual: capture('nav-user-dashboard', 'The User Dashboard with two choices: My Dashboard and Organizations.') },
        ],
      },
      {
        id: 'your-profile',
        title: 'Your profile',
        blocks: [
          { type: 'p', text: 'In My Dashboard, choose Profile under Account. This is how you appear on CivicDataSpace.' },
          { type: 'visual', visual: capture('profile-mine', 'My Profile: Personal information with First Name, Last Name, Email and Location, and About with a bio.') },
          {
            type: 'table',
            headers: ['Field', 'Required', 'What to enter'],
            rows: [
              ['First Name and Last Name', 'Yes', 'Your name, as others will see it.'],
              ['Email', '—', 'Linked to your account. It can’t be changed here.'],
              ['Location', 'No', 'Your city and country.'],
              ['Bio', 'No', 'Your role, expertise or areas of interest, in up to 500 characters.'],
            ],
          },
        ],
      },
      {
        id: 'organisation-profile',
        title: 'Your organisation’s profile',
        blocks: [
          { type: 'p', text: 'In Organizations, choose the organisation, then choose Profile under Account. This is how the organisation appears on CivicDataSpace.' },
          { type: 'visual', visual: capture('profile-organisation', 'My Organization Profile: Organization details with Name, Email, Organization Type, Homepage and Location, and About with the description and logo.') },
          {
            type: 'table',
            headers: ['Field', 'Required', 'What to enter'],
            rows: [
              ['Name', 'Yes', 'The organisation’s name.'],
              ['Email', '—', 'Linked to the organisation. It can’t be changed here.'],
              ['Organization Type', 'No', 'What kind of organisation it is, e.g. a private company.'],
              ['Homepage', 'No', 'Its website.'],
              ['Location', 'No', 'Where it is based.'],
              ['Description', 'Yes', 'What the organisation does.'],
              ['Organization logo', 'No', 'Replace or remove the logo.'],
            ],
          },
        ],
      },
      {
        id: 'members',
        title: 'Your organisation’s members',
        blocks: [
          {
            type: 'p',
            text: 'If you are an admin of the organisation, choose Admin & Members in its sidebar to add and manage who works on its behalf. Each member is listed with their email, role and the date they joined.',
          },
          { type: 'visual', visual: capture('profile-members', 'Admin & Members: a search, Filter and Columns, Add Member, and the members with their email, role, date joined and actions.') },
          {
            type: 'list',
            items: [
              'Add Member adds someone to the organisation.',
              'Each member has a role: Admin, Editor or Auditor.',
              'The pencil changes a member’s details, and the bin removes them from the organisation.',
              'Search, Filter and Columns help in a long list.',
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'charts',
    title: 'Charts',
    group: 'platform-reference',
    intro:
      'Charts provide visual representations of data associated with a dataset. They help users interpret information and understand patterns without relying exclusively on tabular data.',
    aliases: ['visualisation', 'visualization', 'bar', 'line', 'pie', 'map', 'big number', 'upload image', 'live preview'],
    related: ['datasets', 'content-contribution', 'publishing-lifecycle'],
    sections: [
      {
        id: 'dataset-resource-chart',
        title: 'Dataset, resource, and chart relationship',
        blocks: [
          {
            type: 'visual',
            visual: {
              kind: 'diagram',
              title: 'Dataset, resource and chart',
              layout: 'flow',
              nodes: [
                { label: 'Dataset', caption: 'The record the chart belongs to', next: 'has' },
                { label: 'Resource', caption: 'The file the chart is built from', next: 'used by' },
                { label: 'Chart', caption: 'The visual representation' },
              ],
            },
          },
          {
            type: 'defs',
            items: [
              { term: 'Dataset', desc: 'The record to which the chart belongs.' },
              { term: 'Resource', desc: 'The specific file or data resource used to create the chart.' },
              { term: 'Chart', desc: 'The visual representation configured from that resource, or uploaded as an existing image.' },
            ],
          },
          { type: 'p', text: 'A chart is associated with one dataset. A dataset can contain multiple resources and multiple charts.' },
        ],
      },
      {
        id: 'where-charts-appear',
        title: 'Where charts appear',
        blocks: [
          { type: 'p', text: 'A published chart is shown on its dataset’s Visualisations view, with its title and the file it was built from. It is also counted in the dataset’s summary (“powers 1 visualisation”) and can be added to a use case’s story.' },
          { type: 'visual', visual: shot('dataset-visualisations', { alt: 'A dataset’s Visualisations view showing a published line chart.' }) },
        ],
      },
      {
        id: 'chart-types',
        title: 'Supported chart types',
        blocks: [
          {
            type: 'table',
            headers: ['Type', 'Use it to'],
            rows: [
              ['Bar', 'Compare values across categories.'],
              ['Line', 'Show change or trends over time.'],
              ['Pie', 'Show parts of a meaningful whole.'],
              ['Map', 'Show values by geography.'],
              ['Big Number', 'Highlight one key value.'],
              ['Upload Image', 'Add an externally created visualisation.'],
            ],
          },
        ],
      },
      {
        id: 'creating-charts',
        title: 'Creating charts',
        blocks: [
          { type: 'p', text: 'There are two approaches: build a chart from a dataset’s data, or upload an existing chart as an image.' },
          { type: 'visual', visual: shot('chart-build', { alt: 'The first step of building a chart, with the Data section listing the datasets you can choose from.' }) },
          {
            type: 'walkthrough',
            steps: [
              { title: 'Choose the data', text: 'In the Data section, pick one of your published datasets, then one of its files. Only tabular files can be charted.' },
              { title: 'Choose a chart type', text: 'In Chart Type, pick Bar, Line, Pie, Map or Big Number, or Upload Image to add an existing chart.' },
              { title: 'Configure it', text: 'In Configure, choose the fields to show. A Live Preview updates as you configure the chart.' },
              { title: 'Review and publish', text: 'Check the chart on the Review & Publish step, then publish it.' },
            ],
          },
        ],
      },
      {
        id: 'chart-management',
        title: 'Chart management',
        blocks: [
          {
            type: 'p',
            text: 'Charts are managed from the Charts area of the contributor dashboard. What you can do with a chart depends on whether it is a draft or published; see Publishing lifecycle.',
          },
        ],
      },
    ],
  },
]
