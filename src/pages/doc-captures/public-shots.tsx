import type { ReactNode } from 'react'
import { CalendarDays, ChevronRight, MapPin } from 'lucide-react'

import { callout } from '@/pages/doc-captures/DevWizard'

/** Recreations of the two public pages on the development platform that this prototype does not have in the same form: the AI model
 *  page and the event page. Structure and labels follow DataSpaceFrontend (`dev`); the content is dummy. */

function Breadcrumbs({ items }: { items: string[] }) {
  return (
    <p className="type-caption flex items-center gap-1 text-text-subdued">
      {items.map((item, i) => (
        <span key={item} className="flex items-center gap-1">
          {i > 0 && <ChevronRight className="size-3" aria-hidden="true" />}
          <span className={i === items.length - 1 ? 'text-text-default' : undefined}>{item}</span>
        </span>
      ))}
    </p>
  )
}

const Eyebrow = ({ children }: { children: ReactNode }) => <p className="type-eyebrow mb-1 text-text-subdued">{children}</p>

function MetaItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-b border-border-default py-3 last:border-0">
      <Eyebrow>{label}</Eyebrow>
      <p className="type-body text-text-default">{value}</p>
    </div>
  )
}

function VersionCard({ name, stage, primary, open }: { name: string; stage: string; primary?: boolean; open?: boolean }) {
  return (
    <div className="rounded-lg border border-border-default p-5">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="type-heading-3 text-text-default">Version {name}</span>
          {primary && <span className="type-caption rounded-full bg-surface-success/10 px-2.5 py-0.5 text-text-success">Primary</span>}
          <span className="type-caption rounded-full bg-surface-subdued px-2.5 py-0.5 text-text-default">{stage}</span>
        </div>
        <span className="type-label text-text-brand">View Details</span>
      </div>
      {open && (
        <div className="mt-5 grid gap-6 border-t border-border-default pt-5 lg:grid-cols-3" {...callout(3, 'Each version’s notes, languages and provider')}>
          <div>
            <Eyebrow>Version Notes</Eyebrow>
            <p className="type-body text-text-default">Adds river gauge data for the Barak basin and improves 3-day accuracy.</p>
          </div>
          <div>
            <Eyebrow>Supported Languages</Eyebrow>
            <p className="type-body text-text-default">English, Hindi</p>
          </div>
          <div>
            <Eyebrow>Provider Configuration</Eyebrow>
            <p className="type-body text-text-default">Custom API</p>
            <p className="type-caption text-text-subdued">Model: flood-risk-v1</p>
            <p className="type-caption break-all text-text-subdued">Endpoint: https://api.floodrisk.in/v1/predict</p>
          </div>
        </div>
      )}
    </div>
  )
}

export const PUBLIC_SHOTS: Record<string, ReactNode> = {
  'aimodel-page': (
    <div className="flex flex-col gap-6">
      <Breadcrumbs items={['Home', 'AI Models', 'AI Model Details']} />
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="flex flex-col gap-10">
          <div className="flex flex-col gap-4" {...callout(1, 'Name, tags and what the model does')}>
            <h1 className="type-display-2 text-text-default">Flood Risk Forecaster</h1>
            <div className="flex flex-wrap gap-2">
              {['Floods', 'Forecasting', 'Disaster Response'].map((t) => (
                <span key={t} className="type-caption rounded-full border border-border-default px-2.5 py-0.5 text-text-default">
                  {t}
                </span>
              ))}
            </div>
            <h2 className="type-heading-2 mt-2 text-text-default">About</h2>
            <p className="type-body max-w-3xl text-text-default">
              Predicts short-term flood risk for river basin districts using historical rainfall, terrain and river gauge data, helping disaster
              response teams prioritise where to act first. Run daily, it gives each district a risk score for the next three days.
            </p>
          </div>
          <div className="flex flex-col gap-4" {...callout(2, 'Every public version, the primary one marked')}>
            <div>
              <h2 className="type-heading-2 text-text-default">Versions</h2>
              <p className="type-body text-text-subdued">All versions linked to DataSpace and available for public viewing</p>
            </div>
            <VersionCard name="1.2" stage="Beta Testing" open />
            <VersionCard name="1.0" stage="Production" primary />
            <VersionCard name="0.9" stage="Deprecated" />
          </div>
        </div>
        <aside className="h-fit rounded-lg bg-surface-subdued px-5 py-2" {...callout(4, 'Model type, domain, source, licence, sector and geography')}>
          <MetaItem label="Model Type" value="Forecasting" />
          <MetaItem label="Domain" value="Disaster Management" />
          <MetaItem label="Source" value="huggingface.co/floodrisk/forecaster" />
          <MetaItem label="License" value="CC BY 4.0" />
          <MetaItem label="Sector" value="Disaster Risk Reduction, Climate Action" />
          <MetaItem label="Geography" value="India" />
        </aside>
      </div>
    </div>
  ),

  'event-page': (
    <div className="flex flex-col gap-6">
      <Breadcrumbs items={['Home', 'Events', 'Open Data Summit 2026']} />
      <div className="flex flex-col gap-4 rounded-2xl bg-workspace-hero-to p-8" {...callout(1, 'Name, dates and place')}>
        <h1 className="type-display-2 text-text-brand">Open Data Summit 2026</h1>
        <div className="type-body flex flex-wrap gap-x-6 gap-y-2 text-text-default">
          <span className="flex items-center gap-2">
            <CalendarDays className="size-4" aria-hidden="true" />
            12–13 Feb 2026
          </span>
          <span className="flex items-center gap-2">
            <MapPin className="size-4" aria-hidden="true" />
            India Habitat Centre, New Delhi
          </span>
        </div>
      </div>
      <div className="mx-auto w-full max-w-2xl rounded-xl border border-border-default bg-surface-default p-6 shadow-sm" {...callout(2, 'The event’s Luma page: details and registration')}>
        <div className="h-40 rounded-lg bg-gradient-to-br from-chart-1/40 to-chart-4/40" />
        <p className="type-caption mt-4 text-text-subdued">Thu 12 Feb, 9:30 AM – Fri 13 Feb, 5:30 PM</p>
        <p className="type-heading-2 mt-1 text-text-default">Open Data Summit 2026</p>
        <p className="type-body mt-2 text-text-subdued">
          Two days of talks and workshops on open civic data, with sessions on climate, public finance and AI evaluation.
        </p>
        <span className="type-label mt-5 inline-flex w-full items-center justify-center rounded-md bg-text-default py-2.5 text-surface-default">Register</span>
        <p className="type-caption mt-3 text-center text-text-subdued">Powered by Luma</p>
      </div>
    </div>
  ),
}
