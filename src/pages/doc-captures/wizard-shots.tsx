import type { ReactNode } from 'react'
import { Server } from 'lucide-react'

import {
  DevWizard,
  Field,
  LongValue,
  Section,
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
