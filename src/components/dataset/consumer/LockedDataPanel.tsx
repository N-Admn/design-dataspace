import * as React from 'react'
import { FileText, Lock } from 'lucide-react'

import { ResourceDetailsSheet } from '@/components/dataset/consumer/ResourceDetailsSheet'
import { Card, CardContent } from '@/components/ui/card'
import { getFileColumns } from '@/lib/chart-data'
import type { DatasetFile } from '@/types/dataset'

/** What a restricted dataset shows in place of its data and charts. Each file lists its name, format, size and the number of rows and
 *  columns, and opens a details sheet with its column names, so a visitor can judge whether requesting access is worthwhile. The file
 *  contents, the data preview and the file download stay locked. */
function LockedDataPanel({ datasetId, files, what }: { datasetId: string; files: DatasetFile[]; what: 'data' | 'visualisations' }) {
  const [detailsFile, setDetailsFile] = React.useState<DatasetFile | null>(null)
  const columns = getFileColumns(datasetId)

  return (
    <Card>
      <CardContent className="flex flex-col gap-4 p-6">
        <div className="flex items-start gap-3">
          <Lock className="mt-0.5 size-5 shrink-0 text-text-subdued" aria-hidden="true" />
          <div>
            <h2 className="text-base font-semibold text-text-brand">{what === 'data' ? 'Data is locked' : 'Visualisations are locked'}</h2>
            <p className="mt-1 text-sm text-text-subdued">
              Request access to preview {what === 'data' ? 'the data and download the files' : 'the charts'}. The files in this dataset are listed below; select one to see its size, rows and columns.
            </p>
          </div>
        </div>
        <ul className="divide-y divide-border-default rounded-lg border border-border-default" aria-label="Files in this dataset">
          {files.map((file) => {
            const facts = [
              file.sizeLabel,
              file.rowCount != null ? `${file.rowCount.toLocaleString()} rows` : null,
              file.columnCount != null ? `${file.columnCount.toLocaleString()} columns` : null,
            ].filter(Boolean)
            return (
              <li key={file.id}>
                <button
                  type="button"
                  onClick={() => setDetailsFile(file)}
                  className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm hover:bg-surface-subdued focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
                  aria-label={`View details of ${file.name}`}
                >
                  <FileText className="size-4 shrink-0 text-text-subdued" aria-hidden="true" />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-text-default">{file.name}</span>
                    {facts.length > 0 && <span className="block truncate text-xs text-text-subdued">{facts.join(' · ')}</span>}
                  </span>
                  <span className="shrink-0 text-xs text-text-subdued">{file.extension}</span>
                  <Lock className="size-3.5 shrink-0 text-text-subdued" aria-label="Locked" />
                </button>
              </li>
            )
          })}
        </ul>
      </CardContent>
      <ResourceDetailsSheet file={detailsFile} columns={columns} onOpenChange={(open) => !open && setDetailsFile(null)} />
    </Card>
  )
}

export { LockedDataPanel }
