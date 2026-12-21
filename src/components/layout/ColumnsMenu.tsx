import { ArrowRight, ImageIcon } from 'lucide-react'
import { Link } from 'react-router-dom'

import { Button } from '@/components/ui/button'
import { ContributorAvatars } from '@/components/layout/ContributorAvatars'
import type { NavGroup, NavLink } from '@/components/layout/global-nav-config'
import communityPicture from '@/assets/nav-discover/community.png'
import knowledgePicture from '@/assets/nav-discover/knowledge.png'
import storiesPicture from '@/assets/nav-discover/stories.png'
import { cn } from '@/lib/utils'

const ROW =
  'group flex items-center gap-2.5 rounded-md px-2 py-1.5 text-base text-text-default transition-colors hover:bg-surface-hovered hover:text-text-brand focus-visible:bg-surface-hovered focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'

/** The artwork for the Discover columns, by heading. A column with none (More's) shows the placeholder. */
const PICTURES: Record<string, string> = { Knowledge: knowledgePicture, Stories: storiesPicture, Community: communityPicture }

/** Soft tints for the picture slots, one per column in turn. */
const IMAGE_TINTS = ['bg-action-primary-default/5', 'bg-surface-warning/20', 'bg-surface-critical/5']

function Row({ item, active, onNavigate, onAction, className }: { item: NavLink; active: boolean; onNavigate: () => void; onAction?: (action: NonNullable<NavLink['action']>) => void; className?: string }) {
  const Icon = item.icon
  const body = (
    <>
      <Icon className="size-[18px] shrink-0 text-text-subdued transition-colors group-hover:text-text-brand" aria-hidden="true" />
      <span>{item.label}</span>
      {!item.to && !item.action && <span className="text-xs text-text-subdued">Coming soon</span>}
    </>
  )
  if (item.action) {
    return (
      <button type="button" onClick={() => onAction?.(item.action!)} className={cn(ROW, 'w-full text-left', className)}>
        {body}
      </button>
    )
  }
  if (!item.to) {
    return (
      <div aria-disabled="true" className={cn(ROW, 'cursor-not-allowed opacity-60 hover:bg-transparent hover:text-text-default', className)}>
        {body}
      </div>
    )
  }
  return (
    <Link to={item.to} onClick={onNavigate} aria-current={active ? 'page' : undefined} className={cn(ROW, 'aria-[current=page]:bg-surface-subdued', className)}>
      {body}
    </Link>
  )
}

/** A mega-menu in plain columns: each group is a column with a small grey heading over a list of its items, each an icon and its name.
 *  No side tabs to switch, no descriptions, so every destination is visible at once and one click away. The contribute prompt keeps
 *  its place along the bottom. */
function ColumnsMenu({
  groups,
  pathname,
  onNavigate,
  onContribute,
  onAction,
  images = false,
  captions = images,
  dividers = false,
}: {
  groups: NavGroup[]
  /** Show a picture slot above each column: the artwork for the Discover columns, a tinted placeholder for any column without one. */
  images?: boolean
  /** Set each heading as a small uppercase caption. On whenever there are pictures (the caption sits under the picture); can be used alone. */
  captions?: boolean
  /** Separate the columns with a thin grey vertical line. */
  dividers?: boolean
  pathname: string
  onNavigate: () => void
  onContribute: () => void
  onAction?: (action: NonNullable<NavLink['action']>) => void
}) {
  return (
    <div className={cn('flex flex-1 flex-col justify-between', dividers ? 'gap-6' : 'gap-8')}>
      <div className={cn('grid gap-y-6', dividers ? 'flex-1 gap-x-0' : 'gap-x-10')} style={{ gridTemplateColumns: `repeat(${groups.length}, minmax(0, 1fr))` }}>
        {groups.map((group, index) => (
          <section key={group.heading} aria-labelledby={`columns-${group.heading}`} className={cn(dividers && 'px-6 first:pl-0 last:pr-0 [&:not(:first-child)]:border-l [&:not(:first-child)]:border-border-default')}>
            {images && (
              <div className={cn('flex aspect-[16/7] items-center justify-center rounded-lg', IMAGE_TINTS[index % IMAGE_TINTS.length])} aria-hidden="true">
                {PICTURES[group.heading] ? (
                  <img src={PICTURES[group.heading]} alt="" className="h-full w-full object-contain p-3" />
                ) : (
                  <ImageIcon className="size-8 text-text-subdued/60" strokeWidth={1.25} />
                )}
              </div>
            )}
            <h3 id={`columns-${group.heading}`} className={cn('px-2 text-sm text-text-subdued', captions && 'text-xs font-medium uppercase tracking-wide', images && 'mt-3')}>
              {group.heading}
            </h3>
            <ul className="mt-3 flex flex-col gap-2">
              {group.items.map((item) => (
                <li key={item.label}>
                  <Row item={item} active={pathname === item.to} onNavigate={onNavigate} onAction={onAction} />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <div className="flex flex-col gap-4 border-t border-border-default pt-5 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="button"
          onClick={onContribute}
          className="flex items-center gap-4 rounded-md text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          <ContributorAvatars />
          <span className="flex flex-col">
            <span className="text-sm font-semibold text-text-default">Contribute to CivicDataSpace</span>
            <span className="text-xs text-text-subdued">Share datasets, use cases and civic resources</span>
          </span>
        </button>
        <Button type="button" onClick={onContribute}>
          Contribute
          <ArrowRight className="size-4" aria-hidden="true" />
        </Button>
      </div>
    </div>
  )
}

export { ColumnsMenu, Row as ColumnsMenuRow }
