import * as React from 'react'
import { BellOff, Users2 } from 'lucide-react'

import { ManagementTable, type ManagementColumn, type ManagementRowAction } from '@/components/shared/management-table/ManagementTable'
import { ContentNameCell } from '@/components/shared/ContentNameCell'
import { useToast } from '@/components/ui/toast'
import { useAppData } from '@/context/AppDataContext'
import { useNotifications } from '@/context/NotificationsContext'

/** One collaborative the signed-in person follows. */
interface FollowedCollaborative {
  id: string
  name: string
  followers: number
  /** When the collaborative last changed since it was followed, or 0 when nothing has. */
  lastAt: number
}

const formatDate = (at: number) => new Date(at).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })

/** My Following: the published collaboratives the person follows, with how many follow them, when they last changed, and Unfollow.
 *  Followers are notified when new public content is added. */
function MyFollowingPage() {
  const { collaboratives } = useAppData()
  const toast = useToast()
  const { persona, state, collaborativeName, unfollow } = useNotifications()

  const rows = React.useMemo<FollowedCollaborative[]>(
    () =>
      collaboratives
        .filter((c) => c.status === 'published' && (state.follows[c.id] ?? []).includes(persona.id))
        .map((c) => ({
          id: c.id,
          name: collaborativeName(c.id),
          followers: state.follows[c.id]?.length ?? 0,
          lastAt: Math.max(0, ...state.changes.filter((ch) => ch.collaborativeId === c.id).map((ch) => ch.at)),
        })),
    [collaboratives, state.follows, state.changes, persona.id, collaborativeName],
  )

  const columns: ManagementColumn<FollowedCollaborative>[] = [
    {
      key: 'name',
      label: 'Collaborative',
      sortable: true,
      compare: (a, b) => a.name.localeCompare(b.name),
      render: (c) => <ContentNameCell name={c.name} icon={Users2} liveHref={`/explore/collaboratives/${c.id}`} />,
    },
    {
      key: 'followers',
      label: 'Followers',
      widthRem: '6.875rem',
      sortable: true,
      compare: (a, b) => a.followers - b.followers,
      render: (c) => String(c.followers),
    },
    {
      key: 'last',
      label: 'Last Change',
      widthRem: '8.125rem',
      responsive: 'md',
      optional: true,
      sortable: true,
      compare: (a, b) => a.lastAt - b.lastAt,
      render: (c) => (c.lastAt > 0 ? formatDate(c.lastAt) : 'None yet'),
    },
  ]

  const getActions = (c: FollowedCollaborative): ManagementRowAction<FollowedCollaborative>[] => [
    {
      key: 'unfollow',
      icon: BellOff,
      label: () => `Unfollow ${c.name}`,
      onClick: () => {
        unfollow(persona.id, c.id)
        toast({ title: 'Unfollowed', description: `You will no longer get updates from ${c.name}.` })
      },
    },
  ]

  return (
    <ManagementTable<FollowedCollaborative, string>
      title="My Following"
      subtitle={(n) => (n === 1 ? 'You follow 1 collaborative.' : `You follow ${n} collaboratives.`)}
      items={rows}
      getId={(c) => c.id}
      columns={columns}
      defaultSortKey="name"
      defaultSortDirection="asc"
      searchPlaceholder="Search collaboratives..."
      searchMatch={(c, q) => c.name.toLowerCase().includes(q.trim().toLowerCase())}
      getActions={getActions}
      emptyTitle="You aren’t following any collaboratives"
      emptyDescription="Follow a collaborative from its page to be notified when new public content is added."
    />
  )
}

export { MyFollowingPage }
