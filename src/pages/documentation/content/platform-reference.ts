import { shot } from '@/pages/documentation/content/shots'
import type { Article } from '@/pages/documentation/content/types'

export const PLATFORM_REFERENCE: Article[] = [
  {
    slug: 'organisations-and-people',
    title: 'Organisations & People',
    group: 'platform-reference',
    intro:
      'CivicDataSpace includes organisation profiles and individual people associated with platform contributions. Organisations and people are separate entities.',
    aliases: ['community', 'publishers', 'directory', 'profile', 'contributor', 'attribution', 'affiliation', 'members'],
    related: ['collaboratives', 'dashboard-and-organisations'],
    sections: [
      {
        id: 'the-directory',
        title: 'The Community directory',
        blocks: [
          {
            type: 'p',
            text: 'Organisations and People are listed on the Community page, in two tabs that never overlap: an organisation is never listed under People, and a person is never listed under Organisations.',
          },
          { type: 'visual', visual: shot('community-organisations', { alt: 'The Community page on its Organisations tab, with the search field, the filters and organisation cards.' }) },
          {
            type: 'defs',
            items: [
              { term: 'Organisations', desc: 'Every organisation with a public profile, whether or not it has published anything.' },
              { term: 'People', desc: 'Individuals with at least one published contribution, affiliated with an organisation or publishing independently.' },
            ],
          },
          {
            type: 'p',
            text: 'Each tab has its own search, filters and sorting, and each tab’s count reflects its own records. Organisations can be filtered by type and by the content they publish; people by the content they publish and when they last published. A card shows the name, a short description, where they are based and, for organisations, how many people belong; its footer shows how many contributions have been published.',
          },
          { type: 'visual', visual: shot('community-people', { alt: 'The People tab of the Community page.' }) },
        ],
      },
      {
        id: 'organisation-profiles',
        title: 'Organisation profiles',
        blocks: [
          { type: 'p', text: 'An organisation profile provides information about an organisation and may connect it to relevant platform content.' },
          { type: 'visual', visual: shot('org-profile', { alt: 'An organisation profile with its logo, name, type and website, counts of its published content, an About section and its people.' }) },
          {
            type: 'list',
            items: [
              'The organisation’s name, type, location, website and logo.',
              'Counts of what it has published: datasets, use cases, publications, collaboratives, events and AI models.',
              'An About section with its description.',
              'The people who belong to it, each with a profile of their own.',
              'A way to ask to join the organisation.',
              'A tab for each kind of content it has published.',
            ],
          },
          { type: 'note', tone: 'note', text: 'An organisation can have a profile even if it has not published content on CivicDataSpace.' },
        ],
      },
      {
        id: 'people-profiles',
        title: 'People profiles',
        blocks: [
          {
            type: 'p',
            text: 'People represent individual contributors. A person may be affiliated with an organisation or contribute independently. A profile is labelled “Individual publisher”.',
          },
          { type: 'visual', visual: shot('person-profile', { alt: 'A person’s profile with their photo, name, headline, location, links elsewhere, organisations, areas of expertise and counts of what they have published.' }) },
          {
            type: 'list',
            items: [
              'Name, headline and location.',
              'Links to their profiles elsewhere (for example GitHub, LinkedIn or X), when they have provided them.',
              'The organisations they belong to, if any. A person who contributes independently shows none.',
              'An About section and areas of expertise.',
              'Counts of what they are credited on, and a tab for each kind of content.',
            ],
          },
        ],
      },
      {
        id: 'content-attribution',
        title: 'Content attribution',
        blocks: [
          {
            type: 'p',
            text: 'The individual who contributes a record, the organisation associated with it, and the publisher displayed on the record may represent different roles. They follow the information stored on the record and are not inferred.',
          },
          {
            type: 'visual',
            visual: {
              kind: 'diagram',
              title: 'Organisation, person and content',
              layout: 'hub',
              hub: { label: 'Published content', caption: 'A dataset, use case, collaborative or other record' },
              nodes: [
                { label: 'Organisation', caption: 'Has a profile and may have members' },
                { label: 'Person', caption: 'Affiliated with an organisation, or independent' },
                { label: 'Publisher shown on the record', caption: 'Taken from where the record was published' },
              ],
              caption: 'These are three separate relationships. A record can show one, two or all three.',
            },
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
