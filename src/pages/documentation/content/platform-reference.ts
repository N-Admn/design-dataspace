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
    related: ['navigating-the-platform'],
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
]
