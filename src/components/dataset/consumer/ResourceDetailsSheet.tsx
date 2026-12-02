import * as React from 'react'
import type { ReactNode } from 'react'
import { ChevronDown, Download } from 'lucide-react'

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { useToast } from '@/components/ui/toast'
import { cn } from '@/lib/utils'
import { getResourceDescription, getResourceTitle } from '@/lib/file-validation'
import { downloadFileMetadata } from '@/lib/file-metadata-export'
import type { ChartColumn } from '@/lib/chart-data'
import { PROMPT_FORMAT_OPTIONS, type DatasetFile } from '@/types/dataset'

/** Formats the "Download metadata" export currently supports. A single entry
 *  today, but the selector and `downloadFileMetadata` are both already
 *  format-aware so a second format is a one-line addition here later. */
const METADATA_FORMATS: { value: 'json'; label: string }[] = [{ value: 'json', label: 'JSON' }]

function optionLabel(options: { value: string; label: string }[], value: string): string {
  return options.find((o) => o.value === value)?.label ?? value
}

const COLUMN_TYPE_LABEL: Record<ChartColumn['type'], string> = { numeric: 'Number', categorical: 'String', date: 'Date', geo: 'Geography' }

/** Rows shown before "Show all columns". */
const COLLAPSED_COLUMNS = 8

/** The file's schema as a compact two-column list: the column name first, its type beside it in muted text. A long schema shows the first
 *  few rows, then scrolls inside a fixed height once expanded, so the sheet never becomes a data-management table. The type is the
 *  dataset's own column type; the prototype records only number, string, date and geography. */
function ColumnSchema({ columns }: { columns: ChartColumn[] }) {
  const [expanded, setExpanded] = React.useState(false)
  const collapsible = columns.length > COLLAPSED_COLUMNS
  const shown = collapsible && !expanded ? columns.slice(0, COLLAPSED_COLUMNS) : columns
  return (
    <div>
      <p className="type-eyebrow text-text-subdued">Column schema</p>
      <div className="mt-2 overflow-hidden rounded-lg border border-border-default">
        <div className="grid grid-cols-[1fr_auto] gap-4 border-b border-border-default bg-surface-subdued px-4 py-2 text-xs font-medium text-text-subdued">
          <span>Column</span>
          <span>Type</span>
        </div>
        <ul className={cn('divide-y divide-border-default', expanded && 'max-h-80 overflow-y-auto')} aria-label="Columns in this file">
          {shown.map((column) => (
            <li key={column.name} className="grid grid-cols-[1fr_auto] gap-4 px-4 py-2 text-sm">
              <span className="min-w-0 break-words text-text-default">{column.label}</span>
              <span className="text-text-subdued">{COLUMN_TYPE_LABEL[column.type]}</span>
            </li>
          ))}
        </ul>
      </div>
      {collapsible && (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          className="mt-2 rounded-sm text-sm font-medium text-text-brand outline-none hover:underline focus-visible:ring-2 focus-visible:ring-border-focus"
        >
          {expanded ? 'Show fewer columns' : `Show all ${columns.length} columns`}
        </button>
      )}
    </div>
  )
}

/** A single resource-level value. Falls back to "Unable to determine" rather than
 *  a blank field — same convention as the contributor-facing File Details sheet. */
function DetailField({ label, value }: { label: string; value: ReactNode }) {
  const hasValue = value !== undefined && value !== null && value !== ''
  return (
    <div>
      <p className="type-eyebrow text-text-subdued">{label}</p>
      {hasValue ? (
        <div className="mt-1 break-words text-sm text-text-default">{value}</div>
      ) : (
        <p className="mt-1 text-sm text-text-subdued">Unable to determine</p>
      )}
    </div>
  )
}

interface ResourceDetailsSheetProps {
  file: DatasetFile | null
  /** Column names of the file. Shown as the schema, for restricted files where the data itself is locked. */
  columns?: ChartColumn[]
  onOpenChange: (open: boolean) => void
}

/** Read-only "File Details" side sheet for the consumer Dataset Details page —
 *  the same right-drawer pattern as the contributor `FileDetailsSheet`, without
 *  the editable Title/Description fields (nothing on this page is editable). */
function ResourceDetailsSheet({ file, columns, onOpenChange }: ResourceDetailsSheetProps) {
  const toast = useToast()
  const isPlatformImport = Boolean(file?.source && file.source !== 'File upload')
  const promptMeta = file?.promptFileMetadata
  const [format, setFormat] = React.useState<'json'>('json')
  const [formatOpen, setFormatOpen] = React.useState(false)

  const handleDownloadMetadata = () => {
    if (!file) return
    downloadFileMetadata(file, format)
    toast({ title: 'Metadata downloaded', description: `Saved as ${format.toUpperCase()}.`, variant: 'success' })
  }

  return (
    <Dialog open={file !== null} onOpenChange={onOpenChange}>
      <DialogContent variant="right-drawer" className="gap-0 p-0">
        <DialogHeader className="shrink-0">
          <DialogTitle className="truncate">{file ? getResourceTitle(file) : 'File details'}</DialogTitle>
          <DialogDescription>
            {isPlatformImport ? `Imported from ${file?.source}.` : 'A data file in this dataset.'}
          </DialogDescription>
        </DialogHeader>

        {file && (
          <>
            <div className="min-h-0 flex-1 overflow-y-auto px-6 py-5">
              <div className="flex flex-col gap-5">
                <DetailField label="Description" value={getResourceDescription(file)} />

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <DetailField label="File type" value={file.extension} />
                  <DetailField label="File size" value={file.sizeLabel} />
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <DetailField label="Number of rows" value={file.rowCount != null ? file.rowCount.toLocaleString() : undefined} />
                  <DetailField
                    label="Number of columns"
                    value={file.columnCount != null ? file.columnCount.toLocaleString() : undefined}
                  />
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <DetailField label="Source" value={file.source ?? 'File upload'} />
                  <DetailField label={isPlatformImport ? 'Imported' : 'Uploaded'} value={file.uploadedAt} />
                </div>

                <DetailField label="Original filename" value={file.name} />

                {columns && columns.length > 0 && <ColumnSchema columns={columns} />}

                {promptMeta && (
                  <div className="border-t border-border-default pt-5">
                    <p className="type-eyebrow text-text-subdued">Prompt file metadata</p>
                    <div className="mt-3 flex flex-col gap-5">
                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <DetailField
                          label="Prompt format"
                          value={promptMeta.promptFormat ? optionLabel(PROMPT_FORMAT_OPTIONS, promptMeta.promptFormat) : undefined}
                        />
                        <DetailField label="System prompt" value={promptMeta.hasSystemPrompt ? 'Included' : 'Not included'} />
                      </div>
                      <DetailField label="Example responses" value={promptMeta.hasExampleResponses ? 'Included' : 'Not included'} />
                      <DetailField
                        label="Schema / fields"
                        value={
                          promptMeta.fieldsUnavailable ? (
                            'Unable to determine'
                          ) : promptMeta.fields.length > 0 ? (
                            <div className="flex flex-col gap-2">
                              {promptMeta.fields.map((field) => (
                                <div key={field.name} className="flex items-start gap-2">
                                  <Badge variant="secondary" className="shrink-0">
                                    {field.name}
                                  </Badge>
                                  {field.description && <span className="text-text-subdued">{field.description}</span>}
                                </div>
                              ))}
                            </div>
                          ) : (
                            undefined
                          )
                        }
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* The metadata download sits in the footer with Close, always in reach: it saves this file's metadata, not the file itself. */}
            <div className="flex shrink-0 items-center justify-between gap-3 border-t border-border px-6 py-4">
              <div className="flex items-center gap-2" role="group" aria-label="Download this file's metadata, not the file itself">
                <Popover open={formatOpen} onOpenChange={setFormatOpen}>
                  <PopoverTrigger asChild>
                    <Button type="button" variant="outline" size="sm" aria-label={`Metadata format: ${format.toUpperCase()}`}>
                      {format.toUpperCase()}
                      <ChevronDown className="size-3.5" />
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent align="start" className="w-32 p-1">
                    <div className="flex flex-col">
                      {METADATA_FORMATS.map((option) => (
                        <button
                          key={option.value}
                          type="button"
                          aria-pressed={format === option.value}
                          onClick={() => {
                            setFormat(option.value)
                            setFormatOpen(false)
                          }}
                          className="rounded-sm px-2.5 py-1.5 text-left text-sm text-text-default hover:bg-surface-subdued"
                        >
                          {option.label}
                        </button>
                      ))}
                    </div>
                  </PopoverContent>
                </Popover>
                <Button type="button" size="sm" onClick={handleDownloadMetadata}>
                  <Download className="size-4" />
                  Download metadata
                </Button>
              </div>
              <Button type="button" variant="ghost" onClick={() => onOpenChange(false)}>
                Close
              </Button>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}

export { ResourceDetailsSheet }
