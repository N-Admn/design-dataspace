/** Screenshots of the development platform, from real captures, written by scripts/prepare-doc-screenshots.mjs: do not edit by
 *  hand. The sources are in visuals/documentation/. */

import type { Callout } from '@/pages/documentation/content/types'

import platformDatasetFilesImg from '@/assets/documentation/platform-dataset-files.jpg'
import platformDatasetMetadata1Img from '@/assets/documentation/platform-dataset-metadata-1.jpg'
import platformDatasetMetadata2Img from '@/assets/documentation/platform-dataset-metadata-2.jpg'
import platformAimodelVersionImg from '@/assets/documentation/platform-aimodel-version.jpg'
import platformAimodelAccess1Img from '@/assets/documentation/platform-aimodel-access-1.jpg'
import platformAimodelAccess2Img from '@/assets/documentation/platform-aimodel-access-2.jpg'
import platformAimodelInfo1Img from '@/assets/documentation/platform-aimodel-info-1.jpg'
import platformAimodelInfo2Img from '@/assets/documentation/platform-aimodel-info-2.jpg'

export const PLATFORM_SHOTS = {
  'dataset-files': { src: platformDatasetFilesImg, title: "Dataset: Data Files", aspect: '1648 / 835', callouts: [{"n":1,"x":20.93,"y":33.17,"label":"Upload files from your computer"},{"n":2,"x":67.66,"y":33.17,"label":"Or import from GitHub, Hugging Face or Kaggle"},{"n":3,"x":38.83,"y":56.41,"label":"Drag files here, or browse for them"},{"n":4,"x":91.2,"y":89.82,"label":"Open a file to add its title and description"}] as Callout[] },
  'dataset-metadata-1': { src: platformDatasetMetadata1Img, title: "Dataset: Metadata", aspect: '1652 / 735', callouts: [{"n":1,"x":1.33,"y":48.3,"label":"Dataset name"},{"n":2,"x":1.33,"y":59.32,"label":"Description"}] as Callout[] },
  'dataset-metadata-2': { src: platformDatasetMetadata2Img, title: "Dataset: Metadata (continued)", aspect: '1651 / 990', callouts: [{"n":3,"x":1.09,"y":11.21,"label":"Sector"},{"n":4,"x":1.09,"y":19.09,"label":"Geography"},{"n":5,"x":1.09,"y":27.07,"label":"Tags"},{"n":6,"x":1.09,"y":44.44,"label":"Source Website"},{"n":7,"x":48.46,"y":44.44,"label":"Date of Creation of Dataset"},{"n":8,"x":1.09,"y":61.82,"label":"Source identifier"},{"n":9,"x":1.09,"y":78.79,"label":"Access type"},{"n":10,"x":1.09,"y":89.39,"label":"License"}] as Callout[] },
  'aimodel-version': { src: platformAimodelVersionImg, title: "AI model: adding a version", aspect: '598 / 612', callouts: [{"n":1,"x":2.34,"y":29.41,"label":"Name the version and set its lifecycle stage"},{"n":2,"x":5.69,"y":46.08,"label":"The first version is the primary one"},{"n":3,"x":31.1,"y":89.71,"label":"Add how this version is reached"}] as Callout[] },
  'aimodel-access-1': { src: platformAimodelAccess1Img, title: "AI model: adding an access method", aspect: '598 / 903', callouts: [{"n":1,"x":2.68,"y":38.21,"label":"Access Method Name"},{"n":2,"x":2.68,"y":48.39,"label":"Provider Type"},{"n":3,"x":2.68,"y":58.14,"label":"Provider Model ID"},{"n":4,"x":2.68,"y":68.33,"label":"API Endpoint URL"},{"n":5,"x":2.68,"y":78.52,"label":"Authentication Type"}] as Callout[] },
  'aimodel-access-2': { src: platformAimodelAccess2Img, title: "AI model: adding an access method (continued)", aspect: '597 / 907', callouts: [{"n":6,"x":2.68,"y":40.79,"label":"Request Body Template"},{"n":7,"x":2.68,"y":63.95,"label":"Response Path"},{"n":8,"x":47.57,"y":63.95,"label":"Timeout (seconds)"},{"n":9,"x":5.7,"y":76.07,"label":"Set as Primary access method"}] as Callout[] },
  'aimodel-info-1': { src: platformAimodelInfo1Img, title: "AI model: Model Information", aspect: '1640 / 772', callouts: [{"n":1,"x":1.1,"y":45.21,"label":"Model Name"},{"n":2,"x":1.1,"y":60.23,"label":"Model Type"},{"n":3,"x":1.1,"y":72.02,"label":"Description"}] as Callout[] },
  'aimodel-info-2': { src: platformAimodelInfo2Img, title: "AI model: Model Information (continued)", aspect: '1645 / 1420', callouts: [{"n":4,"x":1.09,"y":7.89,"label":"Target Users"},{"n":5,"x":1.09,"y":14.08,"label":"Intended Use"},{"n":6,"x":1.09,"y":33.59,"label":"Domain"},{"n":7,"x":1.09,"y":39.79,"label":"Sectors"},{"n":8,"x":1.09,"y":45.99,"label":"Tags"},{"n":9,"x":0.97,"y":52.25,"label":"Language Support"},{"n":10,"x":0.97,"y":58.45,"label":"Geography"},{"n":11,"x":0.97,"y":64.65,"label":"Maximum Tokens"},{"n":12,"x":0.97,"y":79.23,"label":"Model Website"},{"n":13,"x":0.97,"y":87.39,"label":"Usage License"}] as Callout[] },
}

export type PlatformShotKey = keyof typeof PLATFORM_SHOTS
