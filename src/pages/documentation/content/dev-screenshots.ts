/** Screenshots of the development platform's screens for the content-type articles, written by scripts/capture-doc-shots.mjs: do not
 *  edit by hand. Recreated screens use dummy content; see src/pages/doc-captures/. */

import type { Callout } from '@/pages/documentation/content/types'

import devUsecaseBuilderImg from '@/assets/documentation/dev-usecase-builder.jpg'
import devUsecaseConnectImg from '@/assets/documentation/dev-usecase-connect.jpg'
import devCollabAboutImg from '@/assets/documentation/dev-collab-about.jpg'
import devCollabPeopleImg from '@/assets/documentation/dev-collab-people.jpg'
import devPublicationFilesImg from '@/assets/documentation/dev-publication-files.jpg'
import devPublicationDetailsImg from '@/assets/documentation/dev-publication-details.jpg'
import devEventDetailsImg from '@/assets/documentation/dev-event-details.jpg'
import devAimodelPageImg from '@/assets/documentation/dev-aimodel-page.jpg'
import devEventPageImg from '@/assets/documentation/dev-event-page.jpg'
import devDatasetPageImg from '@/assets/documentation/dev-dataset-page.jpg'
import devUsecasePageImg from '@/assets/documentation/dev-usecase-page.jpg'
import devCollaborativePageImg from '@/assets/documentation/dev-collaborative-page.jpg'
import devPublicationPageImg from '@/assets/documentation/dev-publication-page.jpg'

export const DEV_SHOTS = {
  'usecase-builder': { src: devUsecaseBuilderImg, title: "Use case: Builder", aspect: '1440 / 1305', callouts: [{"n":1,"label":"Use Case Title","x":4.03,"y":29.89},{"n":2,"label":"Subtitle","x":4.03,"y":35.98},{"n":3,"label":"Dashboard URL","x":4.03,"y":84.36}] as Callout[] },
  'usecase-connect': { src: devUsecaseConnectImg, title: "Use case: Connect", aspect: '1440 / 1434', callouts: [{"n":1,"label":"Sectors","x":4.03,"y":27.2},{"n":2,"label":"SDG Goals","x":48.61,"y":27.2},{"n":3,"label":"Tags","x":4.03,"y":32.74},{"n":4,"label":"Geography","x":48.61,"y":32.74},{"n":5,"label":"Datasets","x":2.57,"y":40.31},{"n":6,"label":"People & Organisations","x":2.57,"y":64.05}] as Callout[] },
  'collab-about': { src: devCollabAboutImg, title: "Collaborative: About", aspect: '1440 / 1235', callouts: [{"n":1,"label":"Cover Image","x":4.03,"y":27.77},{"n":2,"label":"Logo","x":80.97,"y":27.77},{"n":3,"label":"Collaborative Name","x":4.03,"y":40.36},{"n":4,"label":"Subdomain","x":48.61,"y":40.36},{"n":5,"label":"Description","x":4.03,"y":48.91},{"n":6,"label":"External Link","x":4.03,"y":60.43},{"n":7,"label":"Sectors","x":4.03,"y":76.98},{"n":8,"label":"SDG Goals","x":48.61,"y":76.98},{"n":9,"label":"Tags","x":4.03,"y":83.42},{"n":10,"label":"Geography","x":48.61,"y":83.42}] as Callout[] },
  'collab-people': { src: devCollabPeopleImg, title: "Collaborative: People", aspect: '1440 / 900', callouts: [{"n":1,"label":"Each as Contributor, Partner or Supporter","x":2.57,"y":29.89},{"n":2,"label":"Add an organisation that is not registered yet","x":4.03,"y":76.88}] as Callout[] },
  'publication-files': { src: devPublicationFilesImg, title: "Publication: Files", aspect: '1440 / 1034', callouts: [{"n":1,"label":"Files come first","x":0.97,"y":10.35},{"n":2,"label":"Upload documents","x":2.57,"y":27.56},{"n":3,"label":"Add a YouTube video by its link","x":2.57,"y":73.11}] as Callout[] },
  'publication-details': { src: devPublicationDetailsImg, title: "Publication: Details", aspect: '1440 / 1293', callouts: [{"n":1,"label":"Resource Name","x":4.03,"y":27.76},{"n":2,"label":"Description / Abstract","x":4.03,"y":34.22},{"n":3,"label":"Date","x":4.03,"y":41.55},{"n":4,"label":"External Source Link","x":48.61,"y":41.55},{"n":5,"label":"Contributors","x":2.57,"y":49.94},{"n":6,"label":"Resource Type","x":4.03,"y":78.01},{"n":7,"label":"Usage Rights","x":48.61,"y":78.01},{"n":8,"label":"Sector / Domain","x":4.03,"y":84.16},{"n":9,"label":"Geography","x":48.61,"y":84.16}] as Callout[] },
  'event-details': { src: devEventDetailsImg, title: "Event: Details", aspect: '1440 / 987', callouts: [{"n":1,"label":"Name","x":4.03,"y":36.37},{"n":2,"label":"Location","x":4.03,"y":44.83},{"n":3,"label":"Start date","x":4.03,"y":53.29},{"n":4,"label":"End date","x":48.61,"y":53.29},{"n":5,"label":"Embed iframe","x":4.03,"y":71.78}] as Callout[] },
  'aimodel-page': { src: devAimodelPageImg, title: "An AI model page", aspect: '1440 / 900', callouts: [{"n":1,"label":"Name, tags and what the model does","x":0.97,"y":9.11},{"n":2,"label":"Every public version, the primary one marked","x":0.97,"y":35.53},{"n":3,"label":"Each version’s notes, languages and provider","x":2.29,"y":49.31},{"n":4,"label":"Model type, domain, source, licence, sector and geography","x":73.06,"y":9.11}] as Callout[] },
  'event-page': { src: devEventPageImg, title: "An event page", aspect: '1440 / 900', callouts: [{"n":1,"label":"Name, dates and place","x":0.97,"y":9.11},{"n":2,"label":"The event’s Luma page: details and registration","x":24.72,"y":26.42}] as Callout[] },
  'dataset-page': { src: devDatasetPageImg, title: "A dataset page", aspect: '1440 / 1026', callouts: [{"n":1,"label":"The dataset’s name","x":2.5,"y":13.84},{"n":2,"label":"Download the dataset","x":82.59,"y":4.87},{"n":3,"label":"Share it","x":92.22,"y":4.87},{"n":4,"label":"What this data tells us","x":2.5,"y":23.94},{"n":5,"label":"Sector and geography","x":2.5,"y":52.79},{"n":6,"label":"Licence, source and last updated","x":2.5,"y":62.92},{"n":7,"label":"Data, Visualisations, Metadata and Connected to","x":0.97,"y":75.79}] as Callout[] },
  'usecase-page': { src: devUsecasePageImg, title: "A use case page", aspect: '1440 / 1600', callouts: [{"n":1,"label":"Title, one-line summary and publisher","x":8.06,"y":16.03},{"n":2,"label":"Contents of the story","x":9.51,"y":70.23},{"n":3,"label":"The story, written in blocks","x":30.28,"y":63.41}] as Callout[] },
  'collaborative-page': { src: devCollaborativePageImg, title: "A collaborative page", aspect: '1440 / 1950', callouts: [{"n":1,"label":"Name, cover image and topics","x":2.5,"y":13.64},{"n":2,"label":"What it includes","x":38.81,"y":12.41},{"n":3,"label":"About this collaborative","x":0.97,"y":48.68},{"n":4,"label":"Everything in it, searchable","x":0.97,"y":90.15}] as Callout[] },
  'publication-page': { src: devPublicationPageImg, title: "A publication page", aspect: '1440 / 2150', callouts: [{"n":1,"label":"Type, title, topics and key facts","x":10.83,"y":15.23},{"n":2,"label":"Files and media, read one at a time","x":8.06,"y":33.3},{"n":3,"label":"Information and contributors","x":9.51,"y":82.37},{"n":4,"label":"Cite this","x":9.51,"y":92.98}] as Callout[] },
}

export type DevShotKey = keyof typeof DEV_SHOTS
