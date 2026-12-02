import * as React from 'react'
import { logoFit } from '@/lib/org-logo'
import { Link, useLocation } from 'react-router-dom'
import { ArrowLeft, ChevronDown, ChevronLeft, ChevronRight, Menu } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { useBreakpointUp } from '@/hooks/use-breakpoint'
import { HelpSupportPanel } from '@/components/layout/HelpSupportPanel'
import { cn } from '@/lib/utils'
import { WORKSPACE_HEIGHT_CLASS } from '@/lib/layout'
import { MOCK_PROFILE } from '@/types/profile'
import { useNotifications } from '@/context/NotificationsContext'
import { NAV_GROUPS, isNavItemActive, visibleNavGroups, type NavGroup, type NavItem } from '@/components/layout/nav-config'

const COLLAPSE_STORAGE_KEY = 'cds-sidebar-collapsed'

function readStoredCollapsed(): boolean {
  if (typeof window === 'undefined') return false
  return window.localStorage.getItem(COLLAPSE_STORAGE_KEY) === '1'
}

const GROUPS_STORAGE_KEY = 'cds-sidebar-closed-groups-v4'
/** Contribution, Account and More start folded; the person's own choice replaces this once they open or fold a group. */
const DEFAULT_CLOSED_GROUPS = ['contribution', 'account', 'more', 'org-contribution', 'org-admin']

function readClosedGroups(): string[] {
  if (typeof window === 'undefined') return DEFAULT_CLOSED_GROUPS
  try {
    const stored = window.localStorage.getItem(GROUPS_STORAGE_KEY)
    if (stored === null) return DEFAULT_CLOSED_GROUPS
    const parsed = JSON.parse(stored)
    return Array.isArray(parsed) ? parsed.filter((k): k is string => typeof k === 'string') : DEFAULT_CLOSED_GROUPS
  } catch {
    return DEFAULT_CLOSED_GROUPS
  }
}

interface NavRowProps {
  item: NavItem
  isActive: boolean
  collapsed: boolean
  /** When provided, the row acts as a trigger (e.g. opening a panel) instead of navigating. */
  onClick?: () => void
}

function NavRow({ item, isActive, collapsed, onClick }: NavRowProps) {
  const Icon = item.icon

  const rowClassName = cn(
    'relative flex min-h-11 w-full items-center gap-3 rounded-md text-left text-sm font-medium outline-none transition-colors',
    'focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
    collapsed ? 'justify-center px-0' : 'px-3',
    isActive ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:bg-muted hover:text-foreground',
  )

  const inner = (
    <>
      {isActive && <span className="absolute inset-y-1 left-0 w-1 rounded-full bg-accent" />}
      <Icon className="size-4 shrink-0" />
      {!collapsed && <span className="min-w-0 flex-1 truncate">{item.label}</span>}
    </>
  )

  const element = onClick ? (
    <button type="button" className={rowClassName} aria-label={item.label} onClick={onClick}>
      {inner}
    </button>
  ) : item.path ? (
    <Link to={item.path} className={rowClassName} aria-label={item.label} aria-current={isActive ? 'page' : undefined}>
      {inner}
    </Link>
  ) : (
    <button type="button" className={rowClassName} aria-label={item.label}>
      {inner}
    </button>
  )

  if (!collapsed) return element

  return (
    <Tooltip>
      <TooltipTrigger asChild>{element}</TooltipTrigger>
      <TooltipContent>{item.label}</TooltipContent>
    </Tooltip>
  )
}

export interface SidebarIdentity {
  /** Initials or short label shown in the avatar circle when `avatarUrl` is unset. */
  avatarLabel: string
  /** Profile photo / organisation logo — shown instead of `avatarLabel` when present. */
  avatarUrl?: string
  /** Primary identity line (person name, or organisation name). */
  name: string
  /** Optional secondary line shown under the name when expanded (e.g. a role badge). */
  subtitle?: string
  /** Tooltip text when collapsed — defaults to `name`. */
  tooltip?: string
}

interface ContributorSidebarProps {
  className?: string
  /** Defaults to the individual My Workspace nav groups. Pass a different set
   *  (e.g. organisation-scoped paths) to reuse this same sidebar shell elsewhere. */
  groups?: NavGroup[]
  identity?: SidebarIdentity
  /** Defaults to "Dashboard" / "/" — pass a different destination (e.g. "Switch
   *  organisation" / "/organisations") to reuse this shell for other contexts. */
  backLabel?: string
  backTo?: string
}

const DEFAULT_IDENTITY: SidebarIdentity = {
  avatarLabel: 'JD',
  avatarUrl: MOCK_PROFILE.avatarDataUrl ?? undefined,
  name: `${MOCK_PROFILE.firstName} ${MOCK_PROFILE.lastName}`,
}

function ContributorSidebar({
  className,
  groups: groupsProp,
  identity: identityProp,
  backLabel = 'My Workspace',
  backTo = '/',
}: ContributorSidebarProps) {
  const location = useLocation()
  // The prototype's active person names the workspace; only John Doe has a profile photo.
  const { persona } = useNotifications()
  const identity = identityProp ?? (persona.id === 'john' ? DEFAULT_IDENTITY : { avatarLabel: persona.initials, name: persona.name })
  const [storedCollapsed, setCollapsed] = React.useState(readStoredCollapsed)
  const [helpOpen, setHelpOpen] = React.useState(false)
  // Every group after the first (Overview) can be folded to its heading; the choice is remembered.
  const [closedGroups, setClosedGroups] = React.useState<string[]>(readClosedGroups)
  const [drawerOpen, setDrawerOpen] = React.useState(false)
  // Responsive Behaviour: ≥lg expanded (the user's collapse preference still applies), md–lg a collapsed rail,
  // <md no inline sidebar — the same navigation opens in a drawer from a compact trigger.
  const isMdUp = useBreakpointUp('md')
  const isLgUp = useBreakpointUp('lg')
  const collapsed = isLgUp ? storedCollapsed : true

  React.useEffect(() => {
    window.localStorage.setItem(COLLAPSE_STORAGE_KEY, storedCollapsed ? '1' : '0')
  }, [storedCollapsed])

  // Close the drawer whenever the route changes or the viewport grows past it.
  React.useEffect(() => setDrawerOpen(false), [location.pathname, isMdUp])

  const groups = visibleNavGroups(groupsProp ?? NAV_GROUPS)

  React.useEffect(() => {
    window.localStorage.setItem(GROUPS_STORAGE_KEY, JSON.stringify(closedGroups))
  }, [closedGroups])

  // Arriving at a page (a link, Back) opens the group it belongs to, so the current item is never hidden.
  React.useEffect(() => {
    const current = groups.find((g) => g.items.some((i) => isNavItemActive(i, location.pathname)))
    if (current) setClosedGroups((prev) => (prev.includes(current.key) ? prev.filter((k) => k !== current.key) : prev))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname])

  const avatar = identity.avatarUrl ? (
    <img src={identity.avatarUrl} alt="" className={`size-12 shrink-0 rounded-full ${logoFit(identity.avatarUrl, 'p-2')}`} />
  ) : (
    <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-muted text-sm font-semibold text-muted-foreground">
      {identity.avatarLabel}
    </div>
  )

  const renderBody = (collapsed: boolean, showToggle: boolean) => (
    <>
      <div className={cn('flex shrink-0 items-center px-3 py-4', collapsed ? 'justify-center' : 'gap-3')}>
        {collapsed ? (
          <Tooltip>
            <TooltipTrigger asChild>
              <div>{avatar}</div>
            </TooltipTrigger>
            <TooltipContent>{identity.tooltip ?? identity.name}</TooltipContent>
          </Tooltip>
        ) : (
          <>
            {avatar}
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-foreground">{identity.name}</p>
              {identity.subtitle && <p className="truncate text-xs text-muted-foreground">{identity.subtitle}</p>}
            </div>
          </>
        )}
      </div>

      <div className="border-t border-border" />

      <nav className="flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto p-3">
        {groups.map((group, groupIndex) => (
          <div
            key={group.key}
            className={cn('flex flex-col gap-1', groupIndex > 0 && 'mt-3 border-t border-border pt-3')}
          >
            {!collapsed &&
              (groupIndex === 0 ? (
                <p className="px-3 pb-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">{group.label}</p>
              ) : (
                <button
                  type="button"
                  aria-expanded={!closedGroups.includes(group.key)}
                  onClick={() => setClosedGroups((prev) => (prev.includes(group.key) ? prev.filter((k) => k !== group.key) : [...prev, group.key]))}
                  className="flex w-full items-center justify-between rounded-md px-3 pb-1 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {group.label}
                  <ChevronDown className={cn('size-3.5 shrink-0 transition-transform', closedGroups.includes(group.key) && '-rotate-90')} aria-hidden="true" />
                </button>
              ))}
            {(collapsed || groupIndex === 0 || !closedGroups.includes(group.key)) && group.items.map((item) => (
              <NavRow
                key={item.key}
                item={item}
                isActive={isNavItemActive(item, location.pathname)}
                collapsed={collapsed}
                onClick={item.key === 'help-support' ? () => setHelpOpen(true) : undefined}
              />
            ))}
          </div>
        ))}
      </nav>

      <div className="flex shrink-0 items-center justify-between border-t border-border p-2">
        <Tooltip>
          <TooltipTrigger asChild>
            <Link
              to={backTo}
              aria-label={backLabel}
              className={cn(
                'flex items-center gap-1.5 rounded-button text-sm font-medium text-primary transition-colors hover:bg-muted',
                collapsed ? 'size-8 justify-center' : 'px-2 py-1.5',
              )}
            >
              <ArrowLeft className="size-3.5 shrink-0" />
              {!collapsed && backLabel}
            </Link>
          </TooltipTrigger>
          <TooltipContent side={collapsed ? 'right' : 'top'}>{backLabel}</TooltipContent>
        </Tooltip>

        {showToggle && (
        <Tooltip>
          <TooltipTrigger asChild>
            <button
              type="button"
              aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              onClick={() => setCollapsed((prev) => !prev)}
              className="flex size-8 shrink-0 items-center justify-center rounded-button text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {collapsed ? <ChevronRight className="size-4" /> : <ChevronLeft className="size-4" />}
            </button>
          </TooltipTrigger>
          <TooltipContent side={collapsed ? 'right' : 'top'}>
            {collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          </TooltipContent>
        </Tooltip>
        )}
      </div>

    </>
  )

  // <md: a compact trigger opens the same navigation in a drawer (the existing right-drawer Dialog variant).
  if (!isMdUp) {
    return (
      <div className={className}>
        <Button type="button" variant="outline" onClick={() => setDrawerOpen(true)} className="w-full justify-start">
          <Menu className="size-4" aria-hidden="true" />
          {backLabel === 'My Workspace' ? 'Workspace menu' : `${identity.name} menu`}
        </Button>
        <Dialog open={drawerOpen} onOpenChange={setDrawerOpen}>
          <DialogContent variant="right-drawer" className="gap-0 p-0 sm:w-80 md:w-80 lg:min-w-0">
            <DialogTitle className="sr-only">Workspace navigation</DialogTitle>
            <div className="flex min-h-0 flex-1 flex-col">{renderBody(false, false)}</div>
          </DialogContent>
        </Dialog>
        <HelpSupportPanel open={helpOpen} onOpenChange={setHelpOpen} />
      </div>
    )
  }

  return (
    <aside
      style={{ '--sidebar-w': collapsed ? '80px' : '232px' } as React.CSSProperties}
      className={cn(
        'flex w-full shrink-0 flex-col overflow-hidden rounded-xl border border-border bg-card md:sticky md:top-6',
        'md:w-[var(--sidebar-w)] transition-[width] duration-200 ease-in-out',
        WORKSPACE_HEIGHT_CLASS,
        className,
      )}
    >
      {renderBody(collapsed, isLgUp)}
      <HelpSupportPanel open={helpOpen} onOpenChange={setHelpOpen} />
    </aside>
  )
}

export { ContributorSidebar }
