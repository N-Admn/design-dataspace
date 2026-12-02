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
    slug: 'navigating-the-platform',
    title: 'Navigating the platform',
    group: 'getting-started',
    intro: 'Learn how to move through CivicDataSpace, discover resources, and access relevant content.',
    aliases: ['navigation', 'menu', 'explore', 'publishers', 'sectors', 'dashboard', 'avatar', 'sign in', 'register', 'login', 'header', 'filters', 'breadcrumb', 'language'],
    related: ['datasets', 'profile-and-organisation'],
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
            text: 'In the dashboard, the sidebar lists the kinds of content you can add and manage: Datasets, Use Cases, AI Models, Publications, Collaboratives, Charts and Events. Choose one to see what you have added and to add more. In an organisation’s dashboard the sidebar also has Admin & Members, for the organisation’s team. Profile is under Account, and Dashboard at the foot takes you back to choose again.',
          },
          { type: 'visual', visual: capture('nav-org-sidebar', 'An organisation’s dashboard sidebar: the organisation’s name and logo; Datasets, Admin & Members, Use Cases, AI Models, Publications, Collaboratives, Charts and Events; Profile; and Dashboard.') },
        ],
      },
    ],
  },
]
