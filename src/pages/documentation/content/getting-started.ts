import { shot } from '@/pages/documentation/content/shots'
import { PLATFORM_SHOTS, type PlatformShotKey } from '@/pages/documentation/content/platform-screenshots'
import type { Article, MediaSpec } from '@/pages/documentation/content/types'

/** A real capture of the platform (scripts/prepare-doc-screenshots.mjs). */
const capture = (key: PlatformShotKey, alt: string): MediaSpec => {
  const s = PLATFORM_SHOTS[key]
  const width = Number(s.aspect.split('/')[0])
  return { kind: 'media', title: s.title, alt, src: s.src, aspect: s.aspect, callouts: s.callouts, maxWidth: width < 900 ? width : undefined }
}

export const GETTING_STARTED: Article[] = [
  {
    slug: 'introduction',
    title: 'Introduction',
    group: 'getting-started',
    intro:
      'CivicDataSpace is a platform for discovering and connecting datasets, use cases, organisations, people, collaboratives, and AI models related to civic and public-interest work.',
    aliases: ['overview', 'about', 'what is', 'getting started', 'welcome', 'glossary', 'terms', 'definitions'],
    related: ['navigating-the-platform', 'datasets', 'content-contribution'],
    sections: [
      {
        id: 'what-is-civicdataspace',
        title: 'What is CivicDataSpace?',
        blocks: [
          {
            type: 'p',
            text: 'CivicDataSpace provides a shared space where users can explore available data, understand how it is being used, discover related initiatives, and contribute resources to the broader ecosystem.',
          },
          {
            type: 'p',
            text: 'The platform is built around connections. A dataset is not just a file: it can feed a use case, appear in a chart, and belong to a collaborative. The organisation that published it and the people who worked on it have profiles of their own. Following those connections is how most people find what they are looking for.',
          },
          {
            type: 'visual',
            visual: {
              kind: 'diagram',
              title: 'How the main content types relate',
              layout: 'hub',
              hub: { label: 'Collaborative', caption: 'An initiative that brings related resources together' },
              nodes: [
                { label: 'Datasets', caption: 'The underlying data' },
                { label: 'Use cases', caption: 'How data is applied' },
                { label: 'Publications and events', caption: 'Related knowledge and gatherings' },
                { label: 'Organisations and people', caption: 'Who is involved' },
              ],
              caption:
                'A collaborative connects existing resources and the people and organisations behind them. Datasets also feed use cases and charts; AI models are published and discovered on their own.',
            },
          },
        ],
      },
      {
        id: 'content-types',
        title: 'The kinds of content',
        blocks: [
          { type: 'p', text: 'Everything on the platform is one of the following. Each has its own listing, its own detail pages, and its own contribution workflow.' },
          {
            type: 'table',
            headers: ['Content', 'What it is'],
            rows: [
              ['Dataset', 'A set of files with a description, sources, a licence and an access type. Can be a standard dataset or a Prompt Dataset.'],
              ['Use case', 'A story that shows how data is applied to a problem, with the datasets behind it.'],
              ['Collaborative', 'An initiative that connects datasets, use cases, publications, events, organisations and people.'],
              ['AI model', 'A model’s description, its versions and how each version can be accessed.'],
              ['Chart', 'A visualisation built from one of a dataset’s files, or uploaded as an image. Charts appear under their dataset’s Visualisations.'],
              ['Publication', 'A report, presentation or other supporting document.'],
              ['Event', 'A conference, workshop or other gathering, with its organisers, speakers and related resources.'],
              ['Organisation', 'A public profile for an organisation, which can publish content and have members.'],
              ['Person', 'An individual who has published content, whether or not they belong to an organisation.'],
            ],
          },
        ],
      },
      {
        id: 'what-can-you-do',
        title: 'What can you do on CivicDataSpace?',
        blocks: [
          {
            type: 'list',
            items: [
              'Discover datasets and explore their details and associated resources.',
              'Explore use cases and understand how data is applied.',
              'Find organisations and individual contributors associated with platform content.',
              'Discover collaboratives that connect related resources and contributors.',
              'Explore available AI model information.',
              'Contribute and manage content through supported workflows.',
            ],
          },
        ],
      },
      {
        id: 'who-is-it-for',
        title: 'Who is CivicDataSpace for?',
        blocks: [
          {
            type: 'list',
            items: [
              'Researchers and analysts exploring data.',
              'Government stakeholders and public-sector practitioners.',
              'Organisations publishing or managing data resources.',
              'Individual contributors.',
              'Practitioners exploring applications of data and AI.',
            ],
          },
        ],
      },
      {
        id: 'exploring-and-contributing',
        title: 'Exploring and contributing',
        blocks: [
          {
            type: 'p',
            text: 'Users can explore publicly available content without contributing. To create or manage content, sign in or register and use the available contributor features. Available actions depend on account permissions, content ownership, and the current workflow.',
          },
          {
            type: 'p',
            text: 'Content you create is public once you publish it. Until then it is a draft and is not publicly available.',
          },
        ],
      },
      {
        id: 'key-terms',
        title: 'Key terms',
        blocks: [
          { type: 'p', text: 'These terms are used consistently throughout the documentation and the platform. Several look alike but mean different things.' },
          {
            type: 'defs',
            items: [
              { term: 'Dataset record', desc: 'The description of a dataset: its name, sector, geography, sources, licence and access type.' },
              { term: 'Resource', desc: 'A file that belongs to a dataset.' },
              { term: 'Source', desc: 'Where the data originally came from. A dataset can document several.' },
              { term: 'Publisher', desc: 'The organisation or person the record was published from on CivicDataSpace. Not the same as a source.' },
              { term: 'Organisation', desc: 'A public profile for an organisation, with members and published content.' },
              { term: 'Person', desc: 'An individual contributor, affiliated with an organisation or independent.' },
              { term: 'Collaborative', desc: 'An initiative that connects existing resources, people and organisations.' },
              { term: 'Model version', desc: 'One release of an AI model. A model can have several; one can be primary.' },
              { term: 'Access method', desc: 'A way a model version can be accessed. A version can have several; one can be primary.' },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'navigating-the-platform',
    title: 'Navigating the platform',
    group: 'getting-started',
    intro: 'Learn how to move through CivicDataSpace, discover resources, and access relevant content.',
    aliases: ['navigation', 'menu', 'explore', 'publishers', 'sectors', 'dashboard', 'avatar', 'sign in', 'register', 'login', 'header', 'filters', 'breadcrumb', 'language'],
    related: ['introduction', 'datasets', 'content-contribution'],
    sections: [
      {
        id: 'main-navigation',
        title: 'Main navigation',
        blocks: [
          {
            type: 'p',
            text: 'The header runs across every page. It carries the platform’s main sections, the account menu and a language picker. Below it, a breadcrumb shows where you are and lets you step back.',
          },
          {
            type: 'visual',
            visual: capture('nav-header', 'The CivicDataSpace header, signed in: Explore, Sectors, Use Cases, Events, Collaboratives, Publishers and About Us, the account menu open with Dashboard and Log Out, and the language picker.'),
          },
          {
            type: 'defs',
            items: [
              { term: 'Search', desc: 'The magnifying glass opens a search box. It is left out of the home page, which has its own search.' },
              { term: 'Explore', desc: 'A menu with Datasets, Prompts and Publications.' },
              { term: 'Sectors', desc: 'Content grouped by sector, such as health or climate.' },
              { term: 'Use Cases, Events and Collaboratives', desc: 'The listing of each.' },
              { term: 'Publishers', desc: 'The organisations and people who publish on the platform.' },
              { term: 'About Us', desc: 'About CivicDataSpace.' },
              { term: 'Account', desc: 'Login / Sign Up when you are signed out. Once you are signed in, your initials, which open a menu with your name and email, Dashboard and Log Out.' },
              { term: 'Language', desc: 'The language picker, at the far right.' },
            ],
          },
        ],
      },
      {
        id: 'signing-in',
        title: 'Signing in and contributing',
        blocks: [
          { type: 'p', text: 'Use Login / Sign Up in the header to sign in or register, and gain access to the contribution and management features.' },
          { type: 'visual', visual: shot('auth-sign-in', { alt: 'The sign-in page.' }) },
          {
            type: 'p',
            text: 'Once you are signed in, click your avatar at the top right and choose Dashboard. Then choose whether to contribute individually, in My Dashboard, or as part of an organisation, in Organizations.',
          },
          { type: 'visual', visual: capture('nav-user-dashboard', 'The User Dashboard with two choices: My Dashboard and Organizations.') },
          {
            type: 'p',
            text: 'In the dashboard, the sidebar lists the kinds of content you can add and manage: Datasets, Use Cases, AI Models, Publications, Collaboratives, Charts and Events. Choose one to see what you have added and to add more. In an organisation’s dashboard the sidebar also has Admin & Members, for the organisation’s team. Profile is under Account, and Dashboard at the foot takes you back to choose again. See Content contribution and Dashboard & organisations.',
          },
          { type: 'visual', visual: capture('nav-org-sidebar', 'An organisation’s dashboard sidebar: the organisation’s name and logo; Datasets, Admin & Members, Use Cases, AI Models, Publications, Collaboratives, Charts and Events; Profile; and Dashboard.') },
        ],
      },
    ],
  },
]
