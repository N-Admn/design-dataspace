import type { ReactNode } from 'react'
import { ChevronDown, CloudUpload, Plus, X } from 'lucide-react'

import { WorkspaceHeader } from '@/components/dataset/WorkspaceHeader'
import { WizardFooter } from '@/components/dataset/WizardFooter'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Stepper } from '@/components/ui/stepper'
import { cn } from '@/lib/utils'

/** A still recreation of the development platform's contributor editor (header, stepper, section cards, footer), for documentation
 *  screenshots only. It is filled with dummy content and does nothing when clicked. `data-callout` marks what a numbered callout points
 *  at; the capture script measures those elements. */

const noop = () => {}

/** Marks an element for a numbered callout in the screenshot. */
export const callout = (n: number, label: string) => ({ 'data-callout': n, 'data-callout-label': label })

const BOX = 'type-body flex min-h-10 w-full items-center rounded-md border border-border-input bg-surface-default px-3 text-text-default'

export function Field({
  label,
  required,
  help,
  children,
  className,
  mark,
}: {
  label: string
  required?: boolean
  help?: string
  children: ReactNode
  className?: string
  mark?: Record<string, unknown>
}) {
  return (
    <div className={cn('flex min-w-0 flex-col gap-1.5', className)} {...mark}>
      <span className="type-label text-text-default">
        {label}
        {required && <span className="text-destructive"> *</span>}
      </span>
      {children}
      {help && <span className="type-caption text-text-subdued">{help}</span>}
    </div>
  )
}

export const TextValue = ({ value, placeholder }: { value?: string; placeholder?: string }) => (
  <div className={BOX}>{value ? <span className="truncate">{value}</span> : <span className="text-text-subdued">{placeholder}</span>}</div>
)

export const LongValue = ({ value, rows = 4 }: { value: string; rows?: number }) => (
  <div className={cn(BOX, 'items-start py-2')} style={{ minHeight: `${rows * 1.6}rem` }}>
    {value}
  </div>
)

export const SelectValue = ({ value, placeholder }: { value?: string; placeholder?: string }) => (
  <div className={cn(BOX, 'justify-between')}>
    {value ? <span className="truncate">{value}</span> : <span className="text-text-subdued">{placeholder ?? 'Select'}</span>}
    <ChevronDown className="size-4 shrink-0 text-text-subdued" aria-hidden="true" />
  </div>
)

export const ChipsValue = ({ values }: { values: string[] }) => (
  <div className={cn(BOX, 'flex-wrap justify-between gap-1.5 py-1.5')}>
    <span className="flex flex-wrap gap-1.5">
      {values.map((v) => (
        <span key={v} className="type-caption inline-flex items-center gap-1 rounded-full bg-surface-accent px-2.5 py-0.5 text-text-on-accent">
          {v}
          <X className="size-3" aria-hidden="true" />
        </span>
      ))}
    </span>
    <ChevronDown className="size-4 shrink-0 text-text-subdued" aria-hidden="true" />
  </div>
)

export const Dropzone = ({ note }: { note: string }) => (
  <div className="flex flex-col items-center gap-2 rounded-lg border-2 border-dashed border-border-default bg-surface-subdued px-6 py-8 text-center">
    <CloudUpload className="size-8 text-text-subdued" aria-hidden="true" />
    <span className="type-label text-text-default">Drag and drop files here, or click to browse.</span>
    <span className="type-caption text-text-subdued">{note}</span>
    <span className="type-label mt-1 rounded-md border border-border-default bg-surface-default px-3 py-1.5 text-text-default">Browse File</span>
  </div>
)

export const AddButton = ({ children }: { children: ReactNode }) => (
  <span className="type-label inline-flex w-fit items-center gap-1.5 rounded-md border border-border-default bg-surface-default px-3 py-1.5 text-text-default">
    <Plus className="size-4" aria-hidden="true" />
    {children}
  </span>
)

/** A connected record or person: a name, a line under it, and an optional pill on the right. */
export const Row = ({ title, meta, pill }: { title: string; meta?: string; pill?: string }) => (
  <div className="flex items-center justify-between gap-4 rounded-md border border-border-default px-4 py-3">
    <div className="min-w-0">
      <p className="type-label truncate text-text-default">{title}</p>
      {meta && <p className="type-caption truncate text-text-subdued">{meta}</p>}
    </div>
    {pill && <span className="type-caption shrink-0 rounded-full bg-surface-subdued px-2.5 py-0.5 text-text-default">{pill}</span>}
  </div>
)

export function Section({ title, description, children, mark }: { title: string; description?: string; children: ReactNode; mark?: Record<string, unknown> }) {
  return (
    <Card {...mark}>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {description && <p className="type-body mt-1 text-text-subdued">{description}</p>}
      </CardHeader>
      <CardContent className="flex flex-col gap-5">{children}</CardContent>
    </Card>
  )
}

export interface WizardStep {
  label: string
  description: string
}

/** The editor around one step: the platform's header, its stepper with this type's steps, the step's content and the footer. */
export function DevWizard({
  title,
  steps,
  current,
  children,
  saveLabel = 'Save Changes',
  stepperMark,
}: {
  title: string
  steps: WizardStep[]
  current: number
  children: ReactNode
  saveLabel?: string
  stepperMark?: Record<string, unknown>
}) {
  return (
    <Card>
      <WorkspaceHeader saved onClose={noop} title={title} />
      <div className="border-t border-border px-6 py-6" {...stepperMark}>
        <Stepper steps={steps.map((s, i) => ({ step: i + 1, ...s }))} currentStep={current} />
      </div>
      <div className="flex flex-col gap-6 border-t border-border px-6 py-6">{children}</div>
      <div className="border-t border-border">
        <WizardFooter showPrevious={current > 1} showContinue={current < steps.length} onPrevious={noop} onContinue={noop} onSaveDraft={noop} saveLabel={saveLabel} />
      </div>
    </Card>
  )
}
