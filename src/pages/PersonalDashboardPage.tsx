import { CalendarDays, Database, FileStack, FolderKanban, LineChart, Sparkles, Users } from 'lucide-react'

import { Card } from '@/components/ui/card'
import { PageHeader } from '@/components/shared/PageHeader'
import { WorkspaceContentTiles, type WorkspaceTile } from '@/components/workspace/WorkspaceContentTiles'
import { useAppData } from '@/context/AppDataContext'
import { useContinueWorking } from '@/hooks/use-continue-working'
import { WORKSPACE_HEIGHT_CLASS } from '@/lib/layout'
import { cn } from '@/lib/utils'

/** My Workspace home: the counts of what the person has made, each opening its list. What the person follows and has contributed to
 *  is under My Contributions. */
function PersonalDashboardPage() {
  const { datasets, useCases, collaboratives, aiModels, publications, charts, events } = useAppData()
  const continueItems = useContinueWorking()

  // The counts match the lists they open: My Workspace holds only the person's own records, not an organisation's.
  const own = (records: { organisationId?: string }[]) => records.filter((r) => !r.organisationId).length
  const tiles: WorkspaceTile[] = [
    { key: 'datasets', label: 'Datasets', count: own(datasets), icon: Database, path: '/dashboard/datasets' },
    { key: 'use-cases', label: 'Use Cases', count: own(useCases), icon: FolderKanban, path: '/dashboard/use-cases' },
    { key: 'collaboratives', label: 'Collaboratives', count: own(collaboratives), icon: Users, path: '/dashboard/collaboratives' },
    { key: 'ai-models', label: 'AI Models', count: own(aiModels), icon: Sparkles, path: '/dashboard/ai-models' },
    { key: 'publications', label: 'Publications', count: own(publications), icon: FileStack, path: '/dashboard/publications' },
    { key: 'charts', label: 'Charts', count: own(charts), icon: LineChart, path: '/dashboard/charts' },
    { key: 'events', label: 'Events', count: own(events), icon: CalendarDays, path: '/dashboard/events' },
  ]

  return (
    <div className="flex flex-col gap-8">
      <Card className={cn('flex w-full flex-col', WORKSPACE_HEIGHT_CLASS)}>
        <PageHeader className="border-b border-border-default px-6 py-5" title="My Workspace" description="Manage your individual contributions." />
        <div className="flex min-h-0 flex-1 flex-col gap-8 overflow-y-auto px-6 py-6">
          <WorkspaceContentTiles tiles={tiles} label="Your content" continueItems={continueItems} />
        </div>
      </Card>
    </div>
  )
}

export { PersonalDashboardPage }
