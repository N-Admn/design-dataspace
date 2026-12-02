import { Link } from 'react-router-dom'
import { logoFit, organisationLogoUrl } from '@/lib/org-logo'
import { Building2, ChevronRight } from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { initialsFor } from '@/lib/utils'
import {
  ORGANISATION_TYPE_OPTIONS,
  organisationRoleLabel,
  type OrganisationRecord,
  type OrganisationRole,
} from '@/types/organisation-workspace'

const VISIBLE_MEMBER_AVATARS = 3

function typeLabel(type: string): string | null {
  return ORGANISATION_TYPE_OPTIONS.find((o) => o.value === type)?.label ?? null
}

interface OrganisationCardProps {
  organisation: OrganisationRecord
  role: OrganisationRole
}

/** The entire card is a single keyboard-accessible link (Section 5: "Clicking the
 * card opens the selected organisation workspace") — no nested interactive
 * elements, so it works correctly with Tab/Enter and screen readers. */
function OrganisationCard({ organisation, role }: OrganisationCardProps) {
  const { metadata, members } = organisation
  const logoUrl = organisationLogoUrl(metadata)
  const resolvedType = typeLabel(metadata.type)
  const visibleMembers = members.slice(0, VISIBLE_MEMBER_AVATARS)
  const overflowCount = members.length - visibleMembers.length

  return (
    <Link
      to={`/organisations/${organisation.id}`}
      className="group relative flex flex-col overflow-hidden rounded-lg border-[3px] border-surface-default bg-surface-default transition-shadow duration-200 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2"
    >
      {/* The logo sits on the white frame and the light-blue panel at once, as the avatar does on the reference card. */}
      <div className="absolute left-9 top-10 z-10">
        {logoUrl ? (
          <img src={logoUrl} alt="" className={`size-24 rounded-full border border-border-default bg-surface-default ${logoFit(logoUrl, 'p-3.5')}`} />
        ) : (
          <div className="flex size-24 items-center justify-center rounded-full bg-surface-accent text-text-on-accent">
            <Building2 className="size-10" />
          </div>
        )}
        <span aria-hidden="true" className="absolute bottom-0.5 right-0.5 size-4 rounded-full border-2 border-surface-default bg-surface-success" />
      </div>

      <Badge variant={role === 'admin' ? 'accent' : 'secondary'} className="absolute right-6 top-6 z-10 px-3 py-1 text-sm" aria-label={`Your role: ${organisationRoleLabel(role)}`}>
        {organisationRoleLabel(role)}
      </Badge>

      <div className="mx-3 mb-3 mt-24 flex flex-1 flex-col gap-6 rounded-md bg-action-primary-default/5 p-6">
        <div className="flex flex-col gap-0.5 pt-8">
          <p className="break-words text-xl font-bold text-text-brand">{metadata.name}</p>
          {/* The facts as a grey label over a dark value. Type and members are one plain line, separated by a comma; the role is on its own line. */}
          <div className="flex flex-col gap-3">
            <p className="text-sm text-text-subdued">
              {[...(resolvedType ? [resolvedType] : []), `${members.length} member${members.length === 1 ? '' : 's'}`].join(', ')}
            </p>
          </div>
        </div>

        <div className="mt-auto flex items-center justify-between gap-3">
        <div className="flex min-w-0 flex-col items-start gap-1.5">
          {members.length > 0 && (
            <div className="flex items-center -space-x-2" aria-hidden="true">
              {visibleMembers.map((member) =>
                member.avatarUrl ? (
                  <img key={member.id} src={member.avatarUrl} alt="" className="size-9 rounded-full border-2 border-surface-default shadow-sm object-cover" />
                ) : (
                  <div key={member.id} className="flex size-9 items-center justify-center rounded-full border-2 border-surface-default shadow-sm bg-surface-subdued text-xs font-semibold text-text-subdued">
                    {initialsFor(member.name)}
                  </div>
                ),
              )}
              {overflowCount > 0 && (
                <div className="flex size-9 items-center justify-center rounded-full border-2 border-surface-default shadow-sm bg-surface-subdued text-xs font-semibold text-text-subdued">
                  +{overflowCount}
                </div>
              )}
            </div>
          )}
        </div>

        {/* The whole card is the link; the round chevron is its visible hint. */}
        <span
          className="flex size-10 shrink-0 items-center justify-center rounded-full bg-surface-default text-text-brand transition-colors group-hover:bg-action-primary-default group-hover:text-action-primary-text"
          aria-hidden="true"
        >
          <ChevronRight className="size-5" />
        </span>
        </div>
      </div>
    </Link>
  )
}

export { OrganisationCard }
