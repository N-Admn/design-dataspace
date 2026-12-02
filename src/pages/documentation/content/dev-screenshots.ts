/** Screenshots of the development platform's screens for the content-type articles, written by scripts/capture-doc-shots.mjs: do not
 *  edit by hand. Recreated screens use dummy content; see src/pages/doc-captures/. */

import type { Callout } from '@/pages/documentation/content/types'

import devEventDetailsImg from '@/assets/documentation/dev-event-details.jpg'
import devEventPageImg from '@/assets/documentation/dev-event-page.jpg'
import devDatasetPageImg from '@/assets/documentation/dev-dataset-page.jpg'

export const DEV_SHOTS = {
  'event-details': { src: devEventDetailsImg, title: "Event: Details", aspect: '1440 / 987', callouts: [{"n":1,"label":"Name","x":4.03,"y":36.37},{"n":2,"label":"Location","x":4.03,"y":44.83},{"n":3,"label":"Start date","x":4.03,"y":53.29},{"n":4,"label":"End date","x":48.61,"y":53.29},{"n":5,"label":"Embed iframe","x":4.03,"y":71.78}] as Callout[] },
  'event-page': { src: devEventPageImg, title: "An event page", aspect: '1440 / 900', callouts: [{"n":1,"label":"Name, dates and place","x":0.97,"y":9.11},{"n":2,"label":"The event’s Luma page: details and registration","x":24.72,"y":26.42}] as Callout[] },
  'dataset-page': { src: devDatasetPageImg, title: "A dataset page", aspect: '1440 / 1026', callouts: [{"n":1,"label":"The dataset’s name","x":2.5,"y":13.84},{"n":2,"label":"Download the dataset","x":82.59,"y":4.87},{"n":3,"label":"Share it","x":92.22,"y":4.87},{"n":4,"label":"What this data tells us","x":2.5,"y":23.94},{"n":5,"label":"Sector and geography","x":2.5,"y":52.79},{"n":6,"label":"Licence, source and last updated","x":2.5,"y":62.92},{"n":7,"label":"Data, Visualisations, Metadata and Connected to","x":0.97,"y":75.79}] as Callout[] },
}

export type DevShotKey = keyof typeof DEV_SHOTS
