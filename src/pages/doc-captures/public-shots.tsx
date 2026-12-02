import type { ReactNode } from 'react'
import { CalendarDays, ChevronRight, MapPin } from 'lucide-react'

import { callout } from '@/pages/doc-captures/DevWizard'

/** Recreations of the event page on the development platform, which this prototype does not have in the same form. Structure and labels follow DataSpaceFrontend (`dev`); the content is dummy. */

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

export const PUBLIC_SHOTS: Record<string, ReactNode> = {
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
