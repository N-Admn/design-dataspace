import { CheckCircle2, Clock, Info, TriangleAlert, type LucideIcon } from 'lucide-react'

import { useRequestActions } from '@/components/notifications/RequestActions'
import { useNotifications } from '@/context/NotificationsContext'
import { requestKindOf } from '@/lib/notification-model'
import { getPerson } from '@/lib/notification-personas'
import { cn } from '@/lib/utils'
import type { NotificationItem } from '@/types/notifications'

type Tone = 'success' | 'warning' | 'critical' | 'info'

const TONE: Record<Tone, { card: string; icon: LucideIcon; iconClass: string }> = {
  success: { card: 'bg-action-primary-default/5', icon: CheckCircle2, iconClass: 'text-text-success' },
  warning: { card: 'bg-action-primary-default/5', icon: Clock, iconClass: 'text-text-warning' },
  critical: { card: 'bg-action-primary-default/5', icon: TriangleAlert, iconClass: 'text-text-critical' },
  info: { card: 'bg-action-primary-default/5', icon: Info, iconClass: 'text-text-brand' },
}

/** A notification as plain words, for the dashboard preview: a short headline and one line of detail, no names turned into links, no
 *  buttons. The full card (NotificationRow) on the Notifications page keeps every action. */
function useSummary(item: NotificationItem): { title: string; description: string; tone: Tone } {
  const { persona } = useNotifications()
  const { datasetName, subjectName, collaborativeName } = useRequestActions()

  if (item.kind === 'update' && item.event) return { title: item.event.title ?? 'Update', description: item.event.detail ?? '', tone: 'info' }

  const request = item.request!
  const last = request.history[request.history.length - 1]
  const who = (id: string) => (id === persona.id ? 'You' : getPerson(id).name)
  const requester = who(request.requesterId)
  const incoming = item.direction === 'incoming'
  const submission = requestKindOf(request) === 'submission'
  const thing = submission ? subjectName(request) : datasetName(request.itemId)
  const target = submission ? `${thing} to ${collaborativeName(request.collaborativeId ?? '')}` : thing
  const noun = submission ? 'Submission' : 'Access request'
  const decider = last ? who(last.actorId) : ''

  switch (request.status) {
    case 'waiting':
      return incoming
        ? { title: submission ? 'Submission to review' : 'Access requested', description: `${requester} ${submission ? 'submitted' : 'requested access to'} ${target}.`, tone: 'warning' }
        : { title: `${noun} sent`, description: `You ${submission ? 'submitted' : 'requested access to'} ${target}. Waiting for a decision.`, tone: 'warning' }
    case 'approved':
      return incoming
        ? { title: `${noun} approved`, description: `${decider} approved ${requester}’s ${submission ? 'submission of' : 'request for'} ${target}.`, tone: 'success' }
        : { title: `${noun} approved`, description: submission ? `Your submission of ${target} was approved.` : `Your access to ${thing} was approved.`, tone: 'success' }
    case 'declined':
      return incoming
        ? { title: `${noun} declined`, description: `${decider} declined ${requester}’s ${submission ? 'submission of' : 'request for'} ${target}.`, tone: 'info' }
        : { title: `${noun} declined`, description: submission ? `Your submission of ${target} was declined.` : `Your request for ${thing} was declined.`, tone: 'info' }
    case 'withdrawn':
      return { title: `${noun} withdrawn`, description: incoming ? `${requester} withdrew ${submission ? target : `the request for ${thing}`}.` : `You withdrew ${submission ? target : `your request for ${thing}`}.`, tone: 'info' }
    default:
      return { title: 'Access revoked', description: incoming ? `${decider} revoked ${requester}’s access to ${thing}.` : `Your access to ${thing} was revoked.`, tone: 'critical' }
  }
}

/** The dashboard's notification card, kept as simple as a toast: a soft tinted card, a round white icon, a bold headline and a line of
 *  detail. The whole card opens the notification on the Notifications page. */
function NotificationSummaryCard({ item, onOpen }: { item: NotificationItem; onOpen: (item: NotificationItem) => void }) {
  const { title, description, tone } = useSummary(item)
  const { card, icon: Icon, iconClass } = TONE[tone]
  return (
    <li className="lg:flex lg:min-h-0 lg:flex-1">
      <button
        type="button"
        onClick={() => onOpen(item)}
        className={cn('flex w-full items-center gap-4 rounded-xl border-2 border-surface-default p-4 text-left outline-none transition-shadow hover:shadow-sm focus-visible:ring-2 focus-visible:ring-border-focus', card)}
      >
        <span className="flex size-14 shrink-0 items-center justify-center rounded-full bg-surface-default">
          <Icon className={cn('size-6', iconClass)} aria-hidden="true" />
        </span>
        <span className="min-w-0 flex-1">
          {item.unread && <span className="sr-only">Unread: </span>}
          <span className="block text-base font-semibold text-text-default">{title}</span>
          <span className="mt-0.5 line-clamp-2 block text-sm text-text-secondary">{description}</span>
        </span>
      </button>
    </li>
  )
}

export { NotificationSummaryCard }
