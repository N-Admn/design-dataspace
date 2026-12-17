import * as React from 'react'
import { ChevronUp } from 'lucide-react'

import { CategoryMenu } from '@/components/layout/TopNav'
import { ColumnsMenu } from '@/components/layout/ColumnsMenu'
import { DISCOVER_GROUPS, MORE_GROUPS } from '@/components/layout/global-nav-config'
import { PlaygroundHubLink } from '@/pages/playground/PlaygroundHubLink'
import { cn } from '@/lib/utils'

/** Ideas for the global navigation's menus, each drawn open from the live menu data (`global-nav-config.ts`) so the two stay in step.
 *  The menus here are held open and do nothing when used: they are for comparing layouts, not for navigating. */

const noop = () => {}

const TRIGGER = 'inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium uppercase text-primary-foreground/90'

/** The dark header strip with Discover (or More) shown open, over the white menu surface. */
function MenuFrame({ open, children }: { open: 'Discover' | 'More'; children: React.ReactNode }) {
  return (
    <div className="overflow-hidden rounded-xl border border-border-default bg-surface-subdued">
      <div className="flex items-center justify-center gap-2 bg-header-background px-6 py-3" aria-hidden="true">
        {['Search', 'Discover', 'Collaboratives', 'More'].map((item) => (
          <span key={item} className={cn(TRIGGER, item === open && 'bg-primary-foreground/10 text-primary-foreground')}>
            {item}
            {item === open ? <ChevronUp className="size-4" /> : null}
          </span>
        ))}
      </div>
      <div className="px-6 pb-6 pt-4">
        <div className="flex min-h-[24rem] rounded-xl border border-border-default bg-surface-default p-8 shadow-lg">{children}</div>
      </div>
    </div>
  )
}

interface Variation {
  id: string
  name: string
  summary: string
  render: (groups: typeof DISCOVER_GROUPS, ariaLabel: string) => React.ReactNode
}

const VARIATIONS: Variation[] = [
  {
    id: 'side-categories',
    name: 'A · Side categories with tiles (previous)',
    summary: 'A vertical list of categories on the left; the one in focus shows its destinations as tiles with a line of description on the right. Compact, but a destination is two steps away and the descriptions repeat what the names say.',
    render: (groups, ariaLabel) => <CategoryMenu groups={groups} ariaLabel={ariaLabel} pathname="" onNavigate={noop} onContribute={noop} />,
  },
  {
    id: 'plain-columns',
    name: 'B · Plain columns with icons',
    summary: 'Every category is a column with a small grey heading, and its destinations are listed plainly beneath, each an icon and a name. Nothing to switch, nothing hidden: every destination is visible and one click away.',
    render: (groups) => <ColumnsMenu groups={groups} pathname="" onNavigate={noop} onContribute={noop} />,
  },
  {
    id: 'columns-with-pictures',
    name: 'C · Plain columns with a picture on top',
    summary: 'The same columns as B, each opening with a tinted picture slot holding the column’s illustration (More has none yet, so it shows a placeholder) and its heading as a small caption beneath. A little more room and personality; the list stays as plain as in B.',
    render: (groups) => <ColumnsMenu images groups={groups} pathname="" onNavigate={noop} onContribute={noop} />,
  },
  {
    id: 'columns-captions',
    name: 'D · Plain columns with captions and dividers, no picture (current)',
    summary: 'Option C without the picture slot: the same columns with uppercase captions, set apart by thin grey vertical lines. This is the Discover and More menus in the product. The most compact of the column layouts, and it needs no artwork.',
    render: (groups) => <ColumnsMenu captions dividers groups={groups} pathname="" onNavigate={noop} onContribute={noop} />,
  },
]

function NavBarPlayground() {
  const [menu, setMenu] = React.useState<'Discover' | 'More'>('Discover')
  const groups = menu === 'Discover' ? DISCOVER_GROUPS : MORE_GROUPS
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-8">
      <header className="flex flex-col gap-3">
        <PlaygroundHubLink />
        <div>
          <h1 className="type-heading-1 text-text-brand">Navigation Bar</h1>
          <p className="mt-1 max-w-3xl text-sm text-text-subdued">
            Layouts for the global navigation menus. Variation D is the Discover and More menus in the product today and A is the design it replaced; B and C are ideas, drawn from the same
            menu data. The menus are held open and are not interactive.
          </p>
        </div>
        <div role="group" aria-label="Menu" className="flex w-fit gap-1 rounded-lg bg-surface-subdued p-1">
          {(['Discover', 'More'] as const).map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={menu === item}
              onClick={() => setMenu(item)}
              className={cn(
                'rounded-md px-4 py-1.5 text-sm font-medium outline-none focus-visible:ring-2 focus-visible:ring-border-focus',
                menu === item ? 'bg-surface-default text-text-brand shadow-sm' : 'text-text-subdued hover:text-text-default',
              )}
            >
              {item}
            </button>
          ))}
        </div>
      </header>

      {VARIATIONS.map((variation) => (
        <section key={variation.id} aria-labelledby={`variation-${variation.id}`} className="flex flex-col gap-3">
          <div>
            <h2 id={`variation-${variation.id}`} className="type-heading-2 text-text-brand">
              {variation.name}
            </h2>
            <p className="mt-1 max-w-3xl text-sm text-text-subdued">{variation.summary}</p>
          </div>
          <MenuFrame open={menu}>{variation.render(groups, `${menu} categories`)}</MenuFrame>
        </section>
      ))}
    </div>
  )
}

export { NavBarPlayground }
