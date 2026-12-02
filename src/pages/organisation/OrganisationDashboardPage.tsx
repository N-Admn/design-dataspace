import { CalendarDays, Database, FileStack, FolderKanban, LineChart, Sparkles, Users } from 'lucide-react'

import { useOrganisation } from '@/hooks/use-organisation'
import { useAppData } from '@/context/AppDataContext'
import { useContinueWorking } from '@/hooks/use-continue-working'
import { OrganisationNotFound } from '@/components/organisation/OrganisationNotFound'
import { Card } from '@/components/ui/card'
import { PageHeader } from '@/components/shared/PageHeader'
import { WorkspaceContentTiles, type WorkspaceTile } from '@/components/workspace/WorkspaceContentTiles'
import { WORKSPACE_HEIGHT_CLASS } from '@/lib/layout'
import { cn } from '@/lib/utils'

function orgCount<T extends { organisationId?: string }>(records: T[], organisationId: string): number {
  return records.filter((r) => r.organisationId === organisationId).length
}

/** An organisation's home: the counts of everything made on its behalf, each opening its list, in the same tiles as My Workspace. */
function OrganisationDashboardPage() {
  const { organisationId, organisation } = useOrganisation()
  const { datasets, publications, useCases, aiModels, collaboratives, charts, events } = useAppData()
  const continueItems = useContinueWorking(organisationId)

  if (!organisation) return <OrganisationNotFound />

  const base = `/organisations/${organisationId}`
  const tiles: WorkspaceTile[] = [
    { key: 'datasets', label: 'Datasets', count: orgCount(datasets, organisationId), icon: Database, path: `${base}/datasets` },
    { key: 'use-cases', label: 'Use Cases', count: orgCount(useCases, organisationId), icon: FolderKanban, path: `${base}/use-cases` },
    { key: 'collaboratives', label: 'Collaboratives', count: orgCount(collaboratives, organisationId), icon: Users, path: `${base}/collaboratives` },
    { key: 'ai-models', label: 'AI Models', count: orgCount(aiModels, organisationId), icon: Sparkles, path: `${base}/ai-models` },
    { key: 'publications', label: 'Publications', count: orgCount(publications, organisationId), icon: FileStack, path: `${base}/publications` },
    { key: 'charts', label: 'Charts', count: orgCount(charts, organisationId), icon: LineChart, path: `${base}/charts` },
    { key: 'events', label: 'Events', count: orgCount(events, organisationId), icon: CalendarDays, path: `${base}/events` },
  ]

  return (
    <Card className={cn('flex w-full flex-col', WORKSPACE_HEIGHT_CLASS)}>
      <PageHeader
        className="border-b border-border-default px-6 py-5"
        title={organisation.metadata.name}
        description="Manage datasets, events, use cases and other contributions on behalf of this organisation."
      />
      <div className="flex min-h-0 flex-1 flex-col gap-8 overflow-y-auto px-6 py-6">
        <WorkspaceContentTiles tiles={tiles} label="Organisation content" continueItems={continueItems} />
      </div>
    </Card>
  )
}

export { OrganisationDashboardPage }
