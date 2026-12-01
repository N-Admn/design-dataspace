import { DEV_SHOTS, type DevShotKey } from '@/pages/documentation/content/dev-screenshots'
import { PLATFORM_SHOTS, type PlatformShotKey } from '@/pages/documentation/content/platform-screenshots'
import type { Article, MediaSpec } from '@/pages/documentation/content/types'

/** The six content types, one article each: what it is, what its page contains, how to add one, and the fields each step asks for.
 *  Written from the development platform (CivicDataLab/DataSpaceFrontend, `dev` branch, 1 Dec 2026), not from this prototype: where the
 *  two differ, these articles follow the platform. The pictures are captures of recreated platform screens with dummy content, made by
 *  scripts/capture-doc-shots.mjs. */

const shot = (key: DevShotKey, alt: string, caption?: string): MediaSpec => {
  const s = DEV_SHOTS[key]
  return { kind: 'media', title: s.title, alt, caption, src: s.src, aspect: s.aspect, callouts: s.callouts }
}

/** A real capture of the platform (scripts/prepare-doc-screenshots.mjs), where one has been supplied. */
const capture = (key: PlatformShotKey, alt: string, caption?: string, calloutList?: false): MediaSpec => {
  const s = PLATFORM_SHOTS[key]
  // A side panel is captured at its own width; shown at that size it stays readable without towering over the text.
  const width = Number(s.aspect.split('/')[0])
  return { kind: 'media', title: s.title, alt, caption, src: s.src, aspect: s.aspect, callouts: s.callouts, calloutList, maxWidth: width < 900 ? 480 : undefined }
}

const FIELD_HEADERS = ['Field', 'Required', 'What to enter']

export const CONTENT_TYPES: Article[] = [
  /* ------------------------------------------------------------------------------------------------------------------------ datasets */
  {
    slug: 'datasets',
    title: 'Datasets',
    group: 'platform-reference',
    intro:
      'A dataset is a set of data files together with the information that explains them: what the data is about, where it comes from, who published it and how it may be used.',
    aliases: ['data', 'files', 'csv', 'licence', 'license', 'source', 'publisher', 'metadata', 'prompt dataset', 'download', 'resources', 'add dataset'],
    related: ['use-cases', 'collaboratives', 'charts'],
    sections: [
      {
        id: 'what-a-dataset-is',
        title: 'What a dataset is',
        blocks: [
          {
            type: 'defs',
            items: [
              { term: 'Dataset', desc: 'Structured or unstructured data for public discovery, analysis and reuse.' },
              { term: 'Prompt Dataset', desc: 'Prompts and prompt-response examples, for training and evaluating AI models.' },
              {
                term: 'Data files',
                desc: 'The files in a dataset. Each is uploaded, or imported from GitHub, Hugging Face or Kaggle, and has its own title and description.',
              },
            ],
          },
        ],
      },
      {
        id: 'the-dataset-page',
        title: 'The dataset page',
        blocks: [
          {
            type: 'p',
            text: 'Every dataset page opens with a summary card, so you can judge the data before opening a file. Download and Share sit above it, and four tabs follow it.',
          },
          { type: 'visual', visual: shot('dataset-page', 'A dataset page: the name, Download and Share, the summary card with its description, sector, geography, licence, source and publisher, and the four tabs.') },
          {
            type: 'defs',
            items: [
              {
                term: 'Data',
                desc: 'Every file in the dataset. Choose one to preview its first rows and see its type, size, rows and columns. File details shows its description and original filename; each file can be downloaded on its own, with its metadata.',
              },
              { term: 'Visualisations', desc: 'Charts and maps made from the dataset. Each can be shared or embedded on another site.' },
              { term: 'Metadata', desc: 'About this dataset, Dataset information, Tags, Source & Provenance, and About the publisher. The licence links to its terms.' },
              { term: 'Connected to', desc: 'The use cases and collaboratives that use this dataset, with a filter by type.' },
            ],
          },
        ],
      },
      {
        id: 'adding-a-dataset',
        title: 'Adding a dataset',
        blocks: [
          { type: 'p', text: 'Go to Datasets in your dashboard and choose Add New Dataset.' },
          {
            type: 'walkthrough',
            steps: [
              { title: 'Choose the type', text: 'Pick Dataset or Prompt Dataset. The type decides which details are asked for later.' },
              {
                title: 'Add the files',
                text: 'Under File Upload, drag files onto the upload area or browse for them: CSV, JSON, PDF, XLS, XLSX, XML or ZIP, up to 50 MB each. Or choose Public Platform: pick GitHub, Hugging Face or Kaggle, paste the dataset’s URL, and Generate fills in the metadata. Uploaded files are listed below the upload area; edit any file to give it a title and description and to describe its columns. For a Prompt Dataset this step is called Prompt Files.',
                visual: capture('dataset-files', 'The Data Files step: File Upload and Public Platform tabs, the upload area with its supported file types, and one uploaded file ready.'),
              },
              {
                title: 'Describe it',
                text: 'The Metadata step groups the details into Basic Information, Classification, Source Information, Additional Information and Publishing Settings. A new dataset starts with a dated name, such as “New dataset 27 Oct 2026”: replace it with a clear one. Changes save as you go.',
                visuals: [
                  capture('dataset-metadata-1', 'The Metadata step: Basic Information with Dataset name and Description.', undefined, false),
                  capture('dataset-metadata-2', 'The rest of Metadata: Classification with Sector, Geography and Tags; Source Information; Additional Information; and Publishing Settings with Access type and License.', undefined, false),
                ],
                blocks: [
                  {
                    type: 'table',
                    headers: FIELD_HEADERS,
                    marks: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
                    rows: [
                      ['Dataset name', 'Yes', 'A clear name, e.g. “District Rainfall Records, 2015–2024”.'],
                      ['Description', 'Yes', 'What the data covers and how it was collected. Up to 1,000 characters.'],
                      ['Sector', 'Yes', 'The sectors the data belongs to.'],
                      ['Geography', 'No', 'The places the data covers.'],
                      ['Tags', 'Yes', 'Words people may search by. Add new ones if none fit.'],
                      ['Source Website', 'No', 'Where the data comes from.'],
                      ['Date of Creation of Dataset', 'No', 'When the data was created.'],
                      ['Source identifier', 'No', 'The name of the source.'],
                      ['Access type', 'Yes', 'Open Access: anyone can browse and download. Restricted Access, where people need approval to access, is coming soon.'],
                      ['License', 'Yes', 'How others may reuse the data. CC BY 4.0 is recommended for open government data.'],
                    ],
                  },
                ],
              },
              { title: 'Review & Publish', text: 'Check everything in one place, then publish to make the dataset public.' },
            ],
          },
        ],
      },
      {
        id: 'prompt-dataset-fields',
        title: 'Prompt Dataset fields',
        blocks: [
          { type: 'p', text: 'A Prompt Dataset asks for these additional fields.' },
          {
            type: 'table',
            headers: FIELD_HEADERS,
            rows: [
              ['Task Type', 'Yes', 'What the prompts are for, e.g. question answering.'],
              ['Domain', 'Yes', 'The subject area of the prompts.'],
              ['Target Languages', 'Yes', 'The languages of the prompts.'],
              ['Target Model Types', 'Yes', 'The kinds of models the prompts are meant for.'],
              ['Prompt Format (per file)', 'Yes', 'How the prompts in the file are laid out.'],
              ['Contains System Prompt / Example Responses (per file)', 'No', 'Tick when the file includes them.'],
            ],
          },
        ],
      },
    ],
  },

  /* ----------------------------------------------------------------------------------------------------------------------- use cases */
  {
    slug: 'use-cases',
    title: 'Use Cases',
    group: 'platform-reference',
    intro: 'A use case tells the story of how data was used to understand or solve a real problem: what was done, with which datasets, and by whom.',
    aliases: ['story', 'case study', 'dashboard', 'sdg', 'partners', 'supporters', 'contributors', 'add use case'],
    related: ['datasets', 'collaboratives', 'charts'],
    sections: [
      {
        id: 'the-use-case-page',
        title: 'The use case page',
        blocks: [
          { type: 'visual', visual: shot('usecase-page', 'A use case page: the title, one-line summary and publisher over a cover image, then the story beside its contents list.') },
          {
            type: 'defs',
            items: [
              { term: 'Cover', desc: 'The title, a one-line summary and a cover image, with Share.' },
              { term: 'Topics', desc: 'The use case’s tags, SDG goals and sector. Each opens Search with that topic.' },
              { term: 'Contents', desc: 'A list of the story’s headings that follows you down the page, and the contributors.' },
              { term: 'The story', desc: 'Text, images, charts, highlighted figures and embedded links, in the order the author arranged them.' },
              { term: 'Datasets behind this story', desc: 'The datasets the use case draws on, each with its sector, geography, publisher and a download link.' },
              { term: 'Explore the data', desc: 'An embedded dashboard, when the use case has one.' },
            ],
          },
        ],
      },
      {
        id: 'adding-a-use-case',
        title: 'Adding a use case',
        blocks: [
          { type: 'p', text: 'Go to Use Cases in your dashboard and choose Create Use Case.' },
          {
            type: 'walkthrough',
            steps: [
              {
                title: 'Builder: write the story',
                text: 'Give the use case a title, a one-line subtitle and a cover image. Build the story from blocks: Text, Image, Chart (one of your published charts), Highlight (a key figure with supporting text) and Link / Embed. Blocks can be moved, duplicated or deleted. You can also embed one dashboard by pasting its URL from a provider such as Superset.',
                visual: { ...shot('usecase-builder', 'The Builder step: title, subtitle and cover image, the story as a list of blocks, and the Embedded Dashboard field.'), calloutList: false },
                blocks: [
                  {
                    type: 'table',
                    headers: FIELD_HEADERS,
                    marks: [1, 2, 3],
                    rows: [
                      ['Use Case Title', 'Yes', 'A clear title for the story.'],
                      ['Subtitle', 'No', 'A short, one-line summary.'],
                      ['Dashboard URL', 'No', 'One external dashboard to embed.'],
                    ],
                  },
                ],
              },
              {
                title: 'Connect: add context',
                text: 'Classify the use case, connect the datasets it used, and add the people and organisations involved, each as a Contributor, Partner or Supporter. A dataset or organisation that isn’t on the platform yet can be added from here.',
                visual: { ...shot('usecase-connect', 'The Connect step: Classification, two connected datasets, and people and organisations marked Contributor, Partner and Supporter.'), calloutList: false },
                blocks: [
                  {
                    type: 'table',
                    headers: FIELD_HEADERS,
                    marks: [1, 2, 3, 4, 5, 6],
                    rows: [
                      ['Sectors', 'Yes', 'The sectors the use case belongs to.'],
                      ['SDG Goals', 'Yes', 'The Sustainable Development Goals it contributes to.'],
                      ['Tags', 'No', 'Topics, to help people find it.'],
                      ['Geography', 'No', 'The places it covers.'],
                      ['Datasets', 'No', 'Published datasets the use case used. A new one needs a file, name, description, sector and licence.'],
                      ['People & Organisations', 'No', 'Each as a Contributor, Partner or Supporter. A new organisation needs a name and organisation type.'],
                    ],
                  },
                ],
              },
              { title: 'Review & Publish', text: 'Check that Builder and Connect are complete, review every field, then publish.' },
            ],
          },
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------------------------------------------------------ collaboratives */
  {
    slug: 'collaboratives',
    title: 'Collaboratives',
    group: 'platform-reference',
    intro: 'A collaborative brings organisations and people together around a shared problem, with the datasets, use cases and publications they produce.',
    aliases: ['initiative', 'partnership', 'partners', 'supporters', 'sdg', 'add collaborative'],
    related: ['datasets', 'use-cases', 'publications'],
    sections: [
      {
        id: 'the-collaborative-page',
        title: 'The collaborative page',
        blocks: [
          { type: 'visual', visual: shot('collaborative-page', 'A collaborative page: the name and topics, what it includes, the About section, and Explore this collaborative.') },
          {
            type: 'defs',
            items: [
              {
                term: 'Cover',
                desc: 'The name, cover image, topics and SDG goals, with Share (including a QR code) and Collaborate, which opens the collaborative’s own site or emails its contact.',
              },
              { term: 'About', desc: 'The description, website, geography and last updated date, with how many use cases, publications, datasets, contributors and organisations it includes.' },
              { term: 'Explore this collaborative', desc: 'Everything in it in one list. Filter by Use Cases, Publications, Datasets, Organisations and Partners, or Contributors; search; and sort.' },
            ],
          },
        ],
      },
      {
        id: 'adding-a-collaborative',
        title: 'Adding a collaborative',
        blocks: [
          { type: 'p', text: 'Go to Collaboratives in your dashboard and choose Create Collaborative.' },
          {
            type: 'walkthrough',
            steps: [
              {
                title: 'About: what is this?',
                text: 'Name and describe the collaborative, add a cover image and logo, and classify it.',
                visual: { ...shot('collab-about', 'The About step: cover image and logo, name, subdomain, description and external link, and the classification fields.'), calloutList: false },
                blocks: [
                  {
                    type: 'table',
                    headers: FIELD_HEADERS,
                    marks: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
                    rows: [
                      ['Cover Image', 'No', 'Shown on its page and cards.'],
                      ['Logo', 'No', 'Shown beside its name.'],
                      ['Collaborative Name', 'Yes', 'A clear name that describes the initiative.'],
                      ['Subdomain', 'No', 'Its own web address on the platform.'],
                      ['Description', 'Yes', 'The problem it addresses, why collaboration is needed, and what it aims to achieve.'],
                      ['External Link', 'No', 'Its website or another external resource.'],
                      ['Sectors', 'Yes', 'The sectors it works in.'],
                      ['SDG Goals', 'Yes', 'The Sustainable Development Goals it contributes to.'],
                      ['Tags', 'No', 'Topics, to help people find it.'],
                      ['Geography', 'No', 'The places it covers.'],
                    ],
                  },
                ],
              },
              {
                title: 'People: who is involved?',
                text: 'Add the people and organisations involved, each as a Contributor, Partner or Supporter. An organisation that isn’t registered yet can be added here.',
                visual: shot('collab-people', 'The People step: organisations and a person, each marked Partner, Supporter or Contributor, and Add New Organization.'),
              },
              { title: 'Content: what is connected?', text: 'Connect the published use cases and datasets that are part of, or relate to, the collaborative.' },
              { title: 'Review & Publish', text: 'Check that About, People and Content are complete, then publish.' },
            ],
          },
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------------------------------------------------------------ AI models */
  {
    slug: 'ai-models',
    title: 'AI Models',
    group: 'platform-reference',
    intro: 'An AI model page describes a model, what it is for and its versions. Models added here can be evaluated on ParakhAI.',
    aliases: ['model', 'llm', 'versions', 'access method', 'provider', 'api', 'api key', 'parakh', 'evaluation', 'add model'],
    related: ['datasets'],
    sections: [
      {
        id: 'the-ai-model-page',
        title: 'The AI model page',
        blocks: [
          { type: 'visual', visual: shot('aimodel-page', 'An AI model page: the name, tags and About; the versions, one opened to show its notes, languages and provider; and the model details beside them.') },
          {
            type: 'defs',
            items: [
              { term: 'About', desc: 'The model’s name, tags and description.' },
              {
                term: 'Versions',
                desc: 'Every public version and its lifecycle stage, with the primary one marked. View Details shows its notes, supported languages and provider configuration: the provider, the model and the endpoint.',
              },
              { term: 'Model details', desc: 'Model type, domain, source, licence, sector and geography.' },
            ],
          },
        ],
      },
      {
        id: 'adding-an-ai-model',
        title: 'Adding an AI model',
        blocks: [
          {
            type: 'walkthrough',
            steps: [
              { title: 'Start the model', text: 'Go to AI Models in your dashboard and choose Create AI Model. The editor opens at Versions.' },
              {
                title: 'Add a version',
                text: 'Choose Add Version. In the panel that opens, give the version a name, such as 1.0, and its lifecycle stage: Development, Testing, Beta Testing, Staging, Production, Deprecated or Retired. The first version is automatically the primary one.',
                visual: capture('aimodel-version', 'The version panel: Version Name and Lifecycle Stage, Set as Primary Version, and an empty Access Methods section with Add Access Method.'),
              },
              {
                title: 'Add an access method',
                text: 'An access method is how ParakhAI connects to this version. In the same panel, choose Add Access Method, pick the provider and fill in the fields below, then choose Add Access Method at the end of the form and Save Version. Every access method asks for the first three fields; the rest depend on the provider. The first access method is automatically the primary one. You can save a version before its access methods are complete: they are only required when you publish.',
                visuals: [
                  capture('aimodel-access-1', 'The New Access Method form: Access Method Name, Provider Type set to Custom API, Provider Model ID, API Endpoint URL and Authentication Type.', undefined, false),
                  capture('aimodel-access-2', 'The rest of a Custom API access method: Request Body Template, Response Path, Timeout, Set as Primary access method, and the Add Access Method button.', undefined, false),
                ],
                blocks: [
                  {
                    type: 'table',
                    headers: ['Field', 'Provider', 'Required', 'What to enter'],
                    marks: [1, 2, 3, null, null, null, 4, 5, null, 6, 7, 8, 9, null],
                    rows: [
                      ['Access Method Name', 'All', 'Yes', 'A name you’ll recognise, e.g. “Hosted API”.'],
                      ['Provider Type', 'All', 'Yes', 'OpenAI, Ollama, Together AI, Replicate or Custom API.'],
                      ['Provider Model ID', 'All', 'Yes', 'The model’s name at the provider, e.g. gpt-4 or meta-llama/Llama-2-7b-chat-hf.'],
                      ['API Key', 'OpenAI', 'Yes', 'Your OpenAI API key.'],
                      ['API Key / API Token', 'Together AI, Replicate', 'Yes', 'Your Together AI API key, or Replicate API token.'],
                      ['Endpoint URL', 'Ollama', 'Yes', 'Where your Ollama server runs. No API key is needed for a standard Ollama deployment.'],
                      ['API Endpoint URL', 'Custom API', 'Yes', 'The full URL the model is called at.'],
                      ['Authentication Type', 'Custom API', 'No', 'None, Bearer Token, API Key or Custom Header.'],
                      ['Header name and credential', 'Custom API', 'With authentication', 'The header (or parameter) name and the token, key or value to send. For an API key, choose whether it is sent in a header or the query.'],
                      ['Request Body Template', 'Custom API', 'No', 'A JSON template. Supports {input}, {prompt}, {model_id}, {temperature} and {max_tokens} placeholders.'],
                      ['Response Path', 'Custom API', 'No', 'Where the answer sits in the response, e.g. choices[0].message.content.'],
                      ['Timeout (seconds)', 'Custom API', 'No', 'How long to wait for a reply: 1 to 600 seconds. 30 by default.'],
                      ['Set as Primary access method', 'All', 'No', 'The one used first. The first access method is primary automatically.'],
                      ['Test Input', 'Custom API', 'No', 'A sample prompt, under Test Access Methods once the access method is saved, to check the model responds.'],
                    ],
                  },
                  {
                    type: 'note',
                    tone: 'warning',
                    title: 'Check the key before saving',
                    text: 'Paste API keys and tokens exactly. A stray space inside a key makes every evaluation fail.',
                  },
                ],
              },
              {
                title: 'Describe the model',
                text: 'In Model Information, name and describe the model, say who it is for, classify it and choose its licence.',
                visuals: [
                  capture('aimodel-info-1', 'The Model Information step: Basic Information with Model Name, Model Type and Description.', undefined, false),
                  capture('aimodel-info-2', 'The rest of Model Information: Purpose & Audience; Classification with Domain, Sectors, Tags, Language Support, Geography and Maximum Tokens; and Additional Information with Model Website and Usage License.', undefined, false),
                ],
                blocks: [
                  {
                    type: 'table',
                    headers: FIELD_HEADERS,
                    marks: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
                    rows: [
                      ['Model Name', 'Yes', 'A clear name that identifies the model.'],
                      ['Model Type', 'Yes', 'What kind of model it is, e.g. text generation or forecasting.'],
                      ['Description', 'Yes', 'What the model does and how it works.'],
                      ['Target Users', 'No', 'Who it is meant for.'],
                      ['Intended Use', 'No', 'What it should be used for.'],
                      ['Domain', 'Yes', 'The field it is built for.'],
                      ['Sectors', 'Yes', 'The sectors it works in.'],
                      ['Tags', 'No', 'Words people may search by. Type a tag and press Enter.'],
                      ['Language Support', 'Yes', 'The languages it handles.'],
                      ['Geography', 'No', 'The places it is built for.'],
                      ['Maximum Tokens', 'No', 'The longest input and output the model accepts, e.g. 1024.'],
                      ['Model Website', 'No', 'Its official page or documentation, e.g. on Hugging Face.'],
                      ['Usage License', 'Yes', 'How others may use it. Creative Commons BY 4.0 is suggested by default.'],
                    ],
                  },
                ],
              },
              { title: 'Review & Publish', text: 'Check that every step is complete, then publish.' },
            ],
          },
        ],
      },
    ],
  },

  /* --------------------------------------------------------------------------------------------------------------------- publications */
  {
    slug: 'publications',
    title: 'Publications',
    group: 'platform-reference',
    intro: 'A publication is a report, policy brief, case study or other document, with its files and videos and the details needed to cite it.',
    aliases: ['report', 'policy brief', 'paper', 'pdf', 'video', 'youtube', 'citation', 'add publication'],
    related: ['collaboratives', 'datasets'],
    sections: [
      {
        id: 'the-publication-page',
        title: 'The publication page',
        blocks: [
          { type: 'visual', visual: shot('publication-page', 'A publication page: type, title and topics with its key facts; the files beside a viewer showing the PDF; then its information, contributors, source and citation.') },
          {
            type: 'defs',
            items: [
              { term: 'Cover', desc: 'The publication type, title and topics, with its licence, publication date and source, and Share.' },
              {
                term: 'Files and media',
                desc: 'Every file and video, read one at a time. Files open in the viewer and can be downloaded or opened in a new tab. YouTube videos load only when you press play.',
              },
              { term: 'Information', desc: 'Resource type, publication date, licence and publisher, the contributors, the original source, and Cite this, which copies a ready-made citation.' },
            ],
          },
        ],
      },
      {
        id: 'adding-a-publication',
        title: 'Adding a publication',
        blocks: [
          { type: 'p', text: 'Go to Publications in your dashboard and choose Create Publication.' },
          {
            type: 'walkthrough',
            steps: [
              {
                title: 'Files: upload files and videos',
                text: 'Drag files onto the upload area or browse for them: PDF, DOC, DOCX, PPT or PPTX, up to 50 MB each. Add YouTube videos by their URL, with a description if it helps readers.',
                visual: shot('publication-files', 'The Files step: an upload area with two uploaded files, and a YouTube URL with its description.'),
              },
              {
                title: 'Details: name, describe and classify',
                text: 'Fill in the basic information, add the contributors and classify the publication.',
                visual: { ...shot('publication-details', 'The Details step: Basic Information, Contributors and Classification.'), calloutList: false },
                blocks: [
                  {
                    type: 'table',
                    headers: FIELD_HEADERS,
                    marks: [1, 2, 3, 4, 5, 6, 7, 8, 9],
                    rows: [
                      ['Resource Name', 'Yes', 'The publication’s title.'],
                      ['Description / Abstract', 'Yes', 'A summary of what it covers.'],
                      ['Date', 'Yes', 'When it was published.'],
                      ['External Source Link', 'No', 'Where the original is published, if elsewhere.'],
                      ['Contributors', 'No', 'The people who created it.'],
                      ['Resource Type', 'Yes', 'What kind of publication it is, e.g. report or policy brief.'],
                      ['Usage Rights', 'Yes', 'The licence it is shared under.'],
                      ['Sector / Domain', 'Yes', 'The sectors it belongs to.'],
                      ['Geography', 'Yes', 'The places it covers.'],
                    ],
                  },
                ],
              },
              { title: 'Review & Publish', text: 'Check the details and files, fix anything flagged, then choose Publish Publication.' },
            ],
          },
        ],
      },
    ],
  },

  /* --------------------------------------------------------------------------------------------------------------------------- events */
  {
    slug: 'events',
    title: 'Events',
    group: 'platform-reference',
    intro: 'Events are talks, meetups and workshops from the CivicDataSpace community. Their details and registration come from Luma.',
    aliases: ['meetup', 'workshop', 'talk', 'luma', 'registration', 'add event'],
    related: ['collaboratives'],
    sections: [
      {
        id: 'finding-events',
        title: 'Finding events',
        blocks: [
          {
            type: 'p',
            text: 'The Events page lists upcoming and past events. Filter by when, location and host (an organisation or an individual), search by name, and sort by start date, name or most recently updated.',
          },
        ],
      },
      {
        id: 'the-event-page',
        title: 'The event page',
        blocks: [
          { type: 'visual', visual: shot('event-page', 'An event page: the name, dates and place, and the event’s Luma page with its description and Register button.') },
          { type: 'p', text: 'An event’s page shows its name, dates and place, then its Luma page: the description and registration, kept up to date by Luma.' },
        ],
      },
      {
        id: 'adding-an-event',
        title: 'Adding an event',
        blocks: [
          {
            type: 'walkthrough',
            steps: [
              { title: 'Create it on Luma', text: 'Set the event up on Luma first, and copy its embed code.' },
              {
                title: 'Add the details',
                text: 'Go to Events in your dashboard and choose Create Event. Enter its name, place and dates, and paste the Luma embed.',
                visual: { ...shot('event-details', 'The Details step: name, location, start and end dates, and the Luma embed iframe.'), calloutList: false },
                blocks: [
                  {
                    type: 'table',
                    headers: FIELD_HEADERS,
                    marks: [1, 2, 3, 4, 5],
                    rows: [
                      ['Name', 'Yes', 'The event’s name.'],
                      ['Location', 'Yes', 'Where it takes place.'],
                      ['Start date', 'Yes', 'When it starts.'],
                      ['End date', 'Yes', 'When it ends: on or after the start date.'],
                      ['Embed iframe', 'Yes', 'The embed iframe from Luma, or an https://lu.ma/embed/ URL. How to get the embed links to the steps.'],
                    ],
                  },
                ],
              },
              { title: 'Review & Publish', text: 'The last step shows whether the event is ready to publish, and its public link.' },
            ],
          },
        ],
      },
    ],
  },
]
