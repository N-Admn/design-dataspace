import {
  CalendarDays,
  Database,
  FileStack,
  Bookmark,
  FolderKanban,
  Handshake,
  HelpCircle,
  LayoutDashboard,
  LineChart,
  Sparkles,
  User,
  Users,
  type LucideIcon,
} from 'lucide-react'

export interface NavBadge {
  count: number
  label?: string
}

export interface NavItem {
  key: string
  label: string
  icon: LucideIcon
  path: string | null
  /** Reserved for future modules with sub-navigation (e.g. Datasets > Published/Drafts). Not rendered yet. */
  children?: NavItem[]
  /** Reserved for future actionable counts (e.g. "Reviews  5"). Not populated yet. */
  badge?: NavBadge
  /** Reserved for permission-gated modules. Items without a permission key are always visible. */
  permission?: string
  /** When true, only an exact pathname match counts as active — needed when this
   *  item's path is itself a prefix of a sibling's (e.g. an org dashboard at
   *  `/organisations/:id` vs. `/organisations/:id/datasets`). Defaults to false
   *  (prefix match), matching every existing My Workspace nav item's behaviour. */
  exactMatch?: boolean
}

export interface NavGroup {
  key: string
  label: string
  items: NavItem[]
}

export const NAV_GROUPS: NavGroup[] = [
  {
    key: 'overview',
    label: 'Overview',
    items: [
      { key: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard', exactMatch: true },
      { key: 'my-contributions', label: 'My Contributions', icon: Handshake, path: '/dashboard/contributions' },
      { key: 'my-following', label: 'My Following', icon: Bookmark, path: '/dashboard/following' },
    ],
  },
  {
    key: 'contribution',
    label: 'Contribution',
    items: [
      { key: 'datasets', label: 'Datasets', icon: Database, path: '/dashboard/datasets' },
      { key: 'use-cases', label: 'Use Cases', icon: FolderKanban, path: '/dashboard/use-cases' },
      { key: 'collaboratives', label: 'Collaboratives', icon: Users, path: '/dashboard/collaboratives' },
      { key: 'ai-models', label: 'AI Models', icon: Sparkles, path: '/dashboard/ai-models' },
      { key: 'publications', label: 'Publications', icon: FileStack, path: '/dashboard/publications' },
      { key: 'charts', label: 'Charts', icon: LineChart, path: '/dashboard/charts' },
      { key: 'events', label: 'Events', icon: CalendarDays, path: '/dashboard/events' },
    ],
  },
  {
    key: 'account',
    label: 'Account',
    items: [
      { key: 'profile', label: 'Profile', icon: User, path: '/dashboard/profile' },
    ],
  },
  {
    key: 'more',
    label: 'More',
    items: [{ key: 'help-support', label: 'Help & Support', icon: HelpCircle, path: null }],
  },
]

/** Grants every item for now — the shape is ready for a real permission set later. */
export function visibleNavGroups(groups: NavGroup[], grantedPermissions: string[] = []): NavGroup[] {
  return groups
    .map((group) => ({
      ...group,
      items: group.items.filter((item) => !item.permission || grantedPermissions.includes(item.permission)),
    }))
    .filter((group) => group.items.length > 0)
}

export function isNavItemActive(item: NavItem, pathname: string): boolean {
  if (!item.path) return false
  if (item.exactMatch) return pathname === item.path
  return pathname === item.path || pathname.startsWith(`${item.path}/`)
}
