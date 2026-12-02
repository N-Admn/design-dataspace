import { useNavigate } from 'react-router-dom'
import { ChevronRight, type LucideIcon } from 'lucide-react'

import type { ContinueItem } from '@/hooks/use-continue-working'

export interface WorkspaceTile {
  key: string
  label: string
  count: number
  icon: LucideIcon
  path: string
}

/** A tall tile on the white workspace card: a light blue (the brand colour at low opacity) with the icon at the top, the count and label
 *  centred, and The whole tile is the button. */
const tileClass =
  'group relative flex flex-col items-center gap-6 rounded-lg bg-action-primary-default/5 p-6 text-center outline-none transition-colors hover:bg-action-primary-default/10 focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2'

/** The content tiles of a workspace home, My Workspace and an organisation's alike: three per row, filling the card's height. */
function WorkspaceContentTiles({ tiles, label, continueItems }: { tiles: WorkspaceTile[]; label: string; continueItems: ContinueItem[] }) {
  const navigate = useNavigate()
  return (
    <>
      {/* The outline gradient for the tile icons: the My Workspace hero card's direction (252deg), from a light tint of its blue on the
          right to the brand navy on the left, dark enough to read as a 2px stroke. */}
      <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="workspace-icon-gradient" gradientUnits="userSpaceOnUse" x1="24" y1="7" x2="0" y2="17">
            <stop offset="0%" style={{ stopColor: 'color-mix(in srgb, var(--text-brand) 35%, var(--workspace-hero-to))' }} />
            <stop offset="100%" style={{ stopColor: 'var(--text-brand)' }} />
          </linearGradient>
        </defs>
      </svg>
      <section aria-label={label} className="flex min-h-0 flex-1 flex-col gap-6">
        {/* One row of tall tiles: icon at the top, the count and label centred. */}
        <div className="min-h-[13rem] flex-[3]">
          <div className="grid h-full auto-rows-fr grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
            {tiles.map((tile) => {
              const Icon = tile.icon
              return (
                <button key={tile.key} type="button" onClick={() => navigate(tile.path)} aria-label={`Open ${tile.label}`} className={tileClass}>
                  <span className="flex size-14 shrink-0 items-center justify-center rounded-full bg-surface-default">
                    <Icon className="size-5" style={{ stroke: 'url(#workspace-icon-gradient)' }} aria-hidden="true" />
                  </span>
                  <span className="mt-auto flex flex-col items-center gap-1 text-center">
                    <span className="type-display-1 text-text-brand">{tile.count}</span>
                    <span className="text-base leading-5 text-text-subdued">{tile.label}</span>
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="flex min-h-[20rem] flex-[8] flex-col gap-4 rounded-lg bg-action-primary-default/5 p-6">
          <div>
            <h2 className="type-heading-2 text-text-brand">Continue working</h2>
            <p className="mt-1 text-sm text-text-subdued">Pick up your latest drafts and unpublished edits.</p>
          </div>
          {continueItems.length === 0 ? (
            <p className="my-auto text-center text-sm text-text-subdued">Nothing to work on today.</p>
          ) : (
            <ul className="flex flex-col divide-y divide-border-default border-y border-border-default" aria-label="Continue working">
              {continueItems.map((item) => {
                const ItemIcon = item.icon
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={item.onContinue}
                      aria-label={`Continue ${item.title}`}
                      className="flex w-full items-center gap-3 rounded-sm px-1 py-4 text-left outline-none transition-colors hover:bg-action-primary-default/5 focus-visible:ring-2 focus-visible:ring-border-focus"
                    >
                      <ItemIcon className="size-6 shrink-0 text-control-active" aria-hidden="true" />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-semibold text-text-default">{item.title}</span>
                        <span className="block text-xs text-text-subdued">
                          {item.module} · {item.state}
                        </span>
                      </span>
                      <ChevronRight className="size-5 shrink-0 text-text-brand" aria-hidden="true" />
                    </button>
                  </li>
                )
              })}
            </ul>
          )}
        </div>
      </section>
    </>
  )
}

export { WorkspaceContentTiles }
