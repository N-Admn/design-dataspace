import type { ReactNode } from 'react'
import { Server } from 'lucide-react'

import {
  AddButton,
  ChipsValue,
  DevWizard,
  Dropzone,
  Field,
  LongValue,
  Row,
  Section,
  SelectValue,
  TextValue,
  callout,
  type WizardStep,
} from '@/pages/doc-captures/DevWizard'

/** The development platform's add flows, one screen per step that the documentation shows. Step names, section titles, field labels,
 *  required markers and help text are copied from DataSpaceFrontend (`dev`); the values are dummy content. */

const STEPS: Record<string, WizardStep[]> = {
  dataset: [
    { label: 'Data Files', description: 'Upload dataset files' },
    { label: 'Metadata', description: 'Name, description & settings' },
    { label: 'Review & Publish', description: 'Final review & publish' },
  ],
  useCase: [
    { label: 'Builder', description: 'Create and structure your Use Case' },
    { label: 'Connect', description: 'Add context, datasets, and contributors' },
    { label: 'Review & Publish', description: 'Check readiness' },
  ],
  collaborative: [
    { label: 'About', description: 'What is this?' },
    { label: 'People', description: 'Who is involved?' },
    { label: 'Content', description: 'What is connected?' },
    { label: 'Review & Publish', description: 'Check readiness' },
  ],
  publication: [
    { label: 'Files', description: 'Upload files & videos' },
    { label: 'Details', description: 'Name, describe & classify' },
    { label: 'Review & Publish', description: 'Check readiness' },
  ],
  event: [
    { label: 'Details', description: 'Name, location, dates, and Luma embed' },
    { label: 'Review & Publish', description: 'Check readiness' },
  ],
}

const grid2 = 'grid gap-4 lg:grid-cols-2'

export const WIZARD_SHOTS: Record<string, ReactNode> = {
  /* ----------------------------------------------------------------------------------------------- use case */
  'usecase-builder': (
    <DevWizard title="Pre-positioning Flood Relief in Assam" steps={STEPS.useCase} current={1}>
      <Section title="Basic Information" description="Introduce your use case with a title, short summary and image.">
        <div className="grid gap-4 lg:grid-cols-[1fr_14rem]">
          <div className="flex flex-col gap-4">
            <Field label="Use Case Title" mark={callout(1, 'Use Case Title')} required>
              <TextValue value="Pre-positioning Flood Relief in Assam" />
            </Field>
            <Field label="Subtitle" mark={callout(2, 'Subtitle')} help="Add a short, one-line summary.">
              <TextValue value="How district rainfall data moved relief stocks before the 2025 floods" />
            </Field>
          </div>
          <div className="flex h-full min-h-32 items-center justify-center rounded-lg bg-gradient-to-br from-chart-1/40 to-chart-3/40">
            <span className="type-caption text-text-default">Cover image</span>
          </div>
        </div>
      </Section>
      <Section title="Content" description="Add the main information that explains this content.">
        <div className="flex flex-col gap-3">
          <Row title="Text" meta="In June 2025, the Brahmaputra rose above danger level in 14 districts…" />
          <Row title="Chart" meta="Rainfall against river level, Dhemaji district" />
          <Row title="Highlight" meta="72 hours · lead time gained before the first breach" />
          <AddButton>Add block: Text, Image, Chart, Highlight, Link / Embed</AddButton>
        </div>
      </Section>
      <Section title="Embedded Dashboard" description="Link an external dashboard to this Use Case by pasting its URL from your provider, such as Superset. Only one dashboard is allowed.">
        <Field label="Dashboard URL" mark={callout(3, 'Dashboard URL')}>
          <TextValue value="https://superset.example.org/dashboard/flood-relief" />
        </Field>
      </Section>
    </DevWizard>
  ),
  'usecase-connect': (
    <DevWizard title="Pre-positioning Flood Relief in Assam" steps={STEPS.useCase} current={2}>
      <Section title="Classification" description="Add sectors and topics to help people discover this content.">
        <div className={grid2}>
          <Field label="Sectors" mark={callout(1, 'Sectors')} required>
            <ChipsValue values={['Disaster Risk Reduction']} />
          </Field>
          <Field label="SDG Goals" mark={callout(2, 'SDG Goals')} required>
            <ChipsValue values={['13 Climate Action', '11 Sustainable Cities']} />
          </Field>
          <Field label="Tags" mark={callout(3, 'Tags')}>
            <ChipsValue values={['Floods', 'Relief logistics']} />
          </Field>
          <Field label="Geography" mark={callout(4, 'Geography')}>
            <ChipsValue values={['Assam']} />
          </Field>
        </div>
      </Section>
      <Section title="Datasets" description="Connect datasets related to this Use Case." mark={callout(5, 'Datasets')}>
        <Row title="District Rainfall Records, 2015–2024" meta="Assam State Disaster Management Authority" />
        <Row title="Relief Warehouse Stock Levels" meta="CivicDataLab" />
        <AddButton>Add Dataset</AddButton>
      </Section>
      <Section title="People & Organisations" description="Add the people and organisations involved in this use case." mark={callout(6, 'People & Organisations')}>
        <Row title="Priya Baruah" meta="Data analyst" pill="Contributor" />
        <Row title="Assam State Disaster Management Authority" meta="Registered organisation" pill="Partner" />
        <Row title="Open Data Fund" meta="Registered organisation" pill="Supporter" />
        <AddButton>Add New Organization</AddButton>
      </Section>
    </DevWizard>
  ),

  /* ------------------------------------------------------------------------------------------- collaborative */
  'collab-about': (
    <DevWizard title="Flood Resilience Collaborative" steps={STEPS.collaborative} current={1}>
      <Section title="About">
        <div className="grid gap-4 lg:grid-cols-[1fr_10rem]">
          <Field label="Cover Image" mark={callout(1, 'Cover Image')}>
            <div className="h-28 rounded-lg bg-gradient-to-r from-chart-1/40 via-chart-3/30 to-chart-4/40" />
          </Field>
          <Field label="Logo" mark={callout(2, 'Logo')}>
            <div className="flex h-28 items-center justify-center rounded-lg border border-border-default">
              <span className="type-heading-3 text-text-brand">FRC</span>
            </div>
          </Field>
        </div>
        <div className={grid2}>
          <Field label="Collaborative Name" mark={callout(3, 'Collaborative Name')} required help="Use a clear name that describes the initiative.">
            <TextValue value="Flood Resilience Collaborative" />
          </Field>
          <Field label="Subdomain" mark={callout(4, 'Subdomain')}>
            <TextValue value="floods" />
          </Field>
        </div>
        <Field label="Description" mark={callout(5, 'Description')} required help="Describe the problem this Collaborative addresses, why collaboration is needed, and what the initiative aims to achieve.">
          <LongValue value="Floods displace millions in eastern India every year. This collaborative brings state agencies, researchers and relief organisations together to share rainfall, river and relief data, so help reaches districts before the water does." rows={3} />
        </Field>
        <Field label="External Link" mark={callout(6, 'External Link')} help="Add a link to the Collaborative's website or external resource.">
          <TextValue value="https://floodresilience.in" />
        </Field>
      </Section>
      <Section title="Classification">
        <div className={grid2}>
          <Field label="Sectors" mark={callout(7, 'Sectors')} required>
            <ChipsValue values={['Disaster Risk Reduction', 'Climate Action']} />
          </Field>
          <Field label="SDG Goals" mark={callout(8, 'SDG Goals')} required>
            <ChipsValue values={['13 Climate Action']} />
          </Field>
          <Field label="Tags" mark={callout(9, 'Tags')}>
            <ChipsValue values={['Floods', 'Early warning']} />
          </Field>
          <Field label="Geography" mark={callout(10, 'Geography')}>
            <ChipsValue values={['Assam', 'Bihar']} />
          </Field>
        </div>
      </Section>
    </DevWizard>
  ),
  'collab-people': (
    <DevWizard title="Flood Resilience Collaborative" steps={STEPS.collaborative} current={2}>
      <Section title="People & Organisations" description="Add the people and organisations involved in this collaborative." mark={callout(1, 'Each as Contributor, Partner or Supporter')}>
        <Row title="Assam State Disaster Management Authority" meta="Registered organisation" pill="Partner" />
        <Row title="CivicDataLab" meta="Registered organisation" pill="Partner" />
        <Row title="Open Data Fund" meta="Registered organisation" pill="Supporter" />
        <Row title="Rahul Das" meta="Hydrologist" pill="Contributor" />
        <span {...callout(2, 'Add an organisation that is not registered yet')} className="w-fit">
          <AddButton>Add New Organization</AddButton>
        </span>
      </Section>
    </DevWizard>
  ),

  /* -------------------------------------------------------------------------------------------- publication */
  'publication-files': (
    <DevWizard title="Cooling the Classroom" steps={STEPS.publication} current={1} stepperMark={callout(1, 'Files come first')}>
      <Section title="Upload files" mark={callout(2, 'Upload documents')}>
        <Dropzone note="Supported file types: PDF, DOC, DOCX, PPT, PPTX. Maximum file size limit: 50MB" />
        <Row title="Cooling the Classroom — Policy Brief" meta="PDF · 2.4 MB" />
        <Row title="Classroom temperature survey" meta="XLSX · 640 KB" />
      </Section>
      <Section title="Add video" mark={callout(3, 'Add a YouTube video by its link')}>
        <div className={grid2}>
          <Field label="YouTube URL">
            <TextValue value="https://www.youtube.com/watch?v=aqz-KE-bpKQ" />
          </Field>
          <Field label="Description">
            <TextValue placeholder="Add a description (optional)" />
          </Field>
        </div>
      </Section>
    </DevWizard>
  ),
  'publication-details': (
    <DevWizard title="Cooling the Classroom" steps={STEPS.publication} current={2}>
      <Section title="Basic Information">
        <Field label="Resource Name" mark={callout(1, 'Resource Name')} required>
          <TextValue value="Cooling the Classroom: Heat Action for Government Schools" />
        </Field>
        <Field label="Description / Abstract" mark={callout(2, 'Description / Abstract')} required>
          <LongValue value="Classrooms in government schools regularly pass 38°C in April and May. This brief sets out low-cost measures for school heat action plans." rows={2} />
        </Field>
        <div className={grid2}>
          <Field label="Date" mark={callout(3, 'Date')} required>
            <TextValue value="14 Apr 2026" />
          </Field>
          <Field label="External Source Link" mark={callout(4, 'External Source Link')}>
            <TextValue value="https://civicdatalab.in/briefs/cooling-the-classroom" />
          </Field>
        </div>
      </Section>
      <Section title="Contributors" description="Add the people involved in creating this content." mark={callout(5, 'Contributors')}>
        <Row title="Ananya Rao" meta="Research Lead, CivicDataLab" />
        <Row title="Vikram Iyer" meta="Climate Policy Analyst" />
      </Section>
      <Section title="Classification">
        <div className={grid2}>
          <Field label="Resource Type" mark={callout(6, 'Resource Type')} required>
            <SelectValue value="Policy Brief" />
          </Field>
          <Field label="Usage Rights" mark={callout(7, 'Usage Rights')} required>
            <SelectValue value="CC BY 4.0" />
          </Field>
          <Field label="Sector / Domain" mark={callout(8, 'Sector / Domain')} required>
            <ChipsValue values={['Climate Action']} />
          </Field>
          <Field label="Geography" mark={callout(9, 'Geography')} required>
            <ChipsValue values={['India']} />
          </Field>
        </div>
      </Section>
    </DevWizard>
  ),

  /* -------------------------------------------------------------------------------------------------- event */
  'event-details': (
    <DevWizard title="Open Data Summit 2026" steps={STEPS.event} current={1}>
      <Section title="Event">
        <Field label="Name" mark={callout(1, 'Name')} required>
          <TextValue value="Open Data Summit 2026" />
        </Field>
        <Field label="Location" mark={callout(2, 'Location')} required>
          <TextValue value="India Habitat Centre, New Delhi" />
        </Field>
        <div className={grid2}>
          <Field label="Start date" mark={callout(3, 'Start date')} required>
            <TextValue value="12 Feb 2026" />
          </Field>
          <Field label="End date" mark={callout(4, 'End date')} required>
            <TextValue value="13 Feb 2026" />
          </Field>
        </div>
      </Section>
      <Section title="Luma embed">
        <Field label="Embed iframe" mark={callout(5, 'Embed iframe')} required help="Paste the iframe from Luma, or an https://lu.ma/embed/ URL.">
          <LongValue value={'<iframe src="https://lu.ma/embed/event/evt-od2026/simple" width="600" height="450" frameborder="0"></iframe>'} rows={2} />
        </Field>
        <span className="type-body flex items-center gap-1.5 text-text-brand underline">
          <Server className="size-4" aria-hidden="true" />
          How to get the embed
        </span>
      </Section>
    </DevWizard>
  ),
}
