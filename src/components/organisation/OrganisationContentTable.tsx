import { Archive, FileText, Pencil, Trash2 } from 'lucide-react'

import { ManagementTable, type ManagementColumn, type ManagementRowAction } from '@/components/shared/management-table/ManagementTable'
import { ContentNameCell } from '@/components/shared/ContentNameCell'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { useOrganisation } from '@/hooks/use-organisation'
import { formatShortDate, parseAppTimestamp } from '@/lib/format'

export interface OrganisationContentItem {
  id: string
  title: string
  status: 'draft' | 'published'
  updatedAt: string
  /** Absent for records saved before organisation attribution existed. */
  createdBy?: string
  /** The public page of this record. When set, a published item's name links to it in a new tab. */
  liveHref?: string
}

interface OrganisationContentTableProps<T extends OrganisationContentItem> {
  title: string
  /** Label for the primary (name) column, e.g. "Dataset" or "Use Case". */
  primaryColumnLabel: string
  subtitle: (count: number) => string
  addLabel: string
  onAdd?: () => void
  items: T[]
  onOpen: (item: T) => void
  onDelete?: (item: T) => void
  /** Takes a published item back to Draft. Offered only to roles that may unpublish, and only on published rows. */
  onUnpublish?: (item: T) => void
  /** Extra row actions for a module, placed before Edit (e.g. a collaborative's Manage items). */
  extraActions?: (item: T) => ManagementRowAction<T>[]
  emptyTitle: string
  emptyDescription: string
  searchPlaceholder: string
}

/** The single reusable table every Organisation Workspace content module
 * (Datasets, Use Cases, AI Models, Collaboratives, Charts, Events) renders
 * organisation-scoped records through — see Section 26: "prefer a generic
 * `ContentTable` ... over duplicated per-module table components." Each module
 * page normalizes its own record shape into `OrganisationContentItem` and hands
 * it here rather than this component knowing about six different form shapes. */
function OrganisationContentTable<T extends OrganisationContentItem>({
  title,
  primaryColumnLabel,
  subtitle,
  addLabel,
  onAdd,
  items,
  onOpen,
  onDelete,
  onUnpublish,
  extraActions,
  emptyTitle,
  emptyDescription,
  searchPlaceholder,
}: OrganisationContentTableProps<T>) {
  // An Evaluator only reads assigned content: no create, no edit, no delete. The name still links to the live page.
  const readOnly = useOrganisation().permissions.role === 'evaluator'
  const columns: ManagementColumn<T>[] = [
    {
      key: 'title',
      label: primaryColumnLabel,
      sortable: true,
      compare: (a, b) => a.title.localeCompare(b.title),
      render: (item) => (
        <ContentNameCell name={item.title || 'Untitled'} icon={FileText} liveHref={item.status === 'published' ? item.liveHref : undefined} onOpen={readOnly ? undefined : () => onOpen(item)} />
      ),
    },
    {
      key: 'createdBy',
      label: 'Created by',
      widthRem: '10rem',
      responsive: 'md',
      optional: true,
      sortable: true,
      compare: (a, b) => (a.createdBy ?? '').localeCompare(b.createdBy ?? ''),
      render: (item) => item.createdBy ?? '—',
    },
    {
      key: 'status',
      label: 'Status',
      widthRem: '6.875rem',
      optional: true,
      render: (item) => <StatusBadge status={item.status} />,
    },
    {
      key: 'updated',
      label: 'Last Updated',
      widthRem: '8.125rem',
      responsive: 'md',
      optional: true,
      sortable: true,
      compare: (a, b) => parseAppTimestamp(a.updatedAt).getTime() - parseAppTimestamp(b.updatedAt).getTime(),
      render: (item) => formatShortDate(item.updatedAt),
    },
  ]

  return (
    <ManagementTable<T, 'draft' | 'published'>
      title={title}
      subtitle={subtitle}
      addLabel={onAdd ? addLabel : undefined}
      onAdd={readOnly ? undefined : onAdd}
      items={items}
      getId={(item) => item.id}
      columns={columns}
      defaultSortKey="updated"
      defaultSortDirection="desc"
      statuses={[
        { key: 'draft', label: 'Draft' },
        { key: 'published', label: 'Published' },
      ]}
      getStatus={(item) => item.status}
      searchPlaceholder={searchPlaceholder}
      searchMatch={(item, query) => item.title.toLowerCase().includes(query.trim().toLowerCase())}
      getActions={(item) => {
        if (readOnly) return []
        const actions: ManagementRowAction<T>[] = [
          ...(extraActions?.(item) ?? []),
          { key: 'edit', icon: Pencil, label: () => `Edit ${item.title || 'item'}`, onClick: () => onOpen(item) },
        ]
        if (onUnpublish && item.status === 'published') {
          actions.push({ key: 'unpublish', icon: Archive, label: () => `Unpublish ${item.title || 'item'}`, onClick: () => onUnpublish(item), destructive: true })
        }
        // Only a draft can be deleted: a published item is unpublished first, which turns it back into a draft.
        if (onDelete && item.status === 'draft') {
          actions.push({
            key: 'delete',
            icon: Trash2,
            label: () => `Delete ${item.title || 'item'}`,
            onClick: () => onDelete(item),
            destructive: true,
          })
        }
        return actions
      }}
      emptyTitle={emptyTitle}
      emptyDescription={emptyDescription}
    />
  )
}

export { OrganisationContentTable }
