import { useNavigate } from 'react-router-dom'
import { CalendarDays, Database, FileStack, FolderKanban, LineChart, Sparkles, Users, type LucideIcon } from 'lucide-react'

import { useAppData } from '@/context/AppDataContext'
import { hasUnpublishedEdits, type ContentStatus } from '@/lib/content-status'
import { parseAppTimestamp } from '@/lib/format'

export interface ContinueItem {
  id: string
  title: string
  module: string
  icon: LucideIcon
  updatedAt: string
  /** Where the work stands: still a draft, or a published item with edits not yet published. */
  state: 'Draft' | 'Unpublished edits'
  onContinue: () => void
}

const CONTINUE_ROWS = 4

function needsAttention(record: { status: ContentStatus; form: unknown; publishedForm: unknown }): boolean {
  return record.status === 'draft' || hasUnpublishedEdits(record)
}

const stateOf = (record: { status: ContentStatus }): ContinueItem['state'] => (record.status === 'draft' ? 'Draft' : 'Unpublished edits')

/** The most recent content still being worked on (a draft, or a published item with unpublished edits) in one workspace: the person's
 *  own (`organisationId` omitted) or one organisation's. Each item reopens in its editor. */
export function useContinueWorking(organisationId?: string): ContinueItem[] {
  const navigate = useNavigate()
  const { datasets, useCases, events, aiModels, collaboratives, publications, charts } = useAppData()
  const inScope = <T extends { organisationId?: string }>(records: T[]) => records.filter((r) => (organisationId ? r.organisationId === organisationId : !r.organisationId))
  const editorState = (key: string, id: string) => ({ [key]: id, initialStep: 1, ...(organisationId ? { organisationId } : {}) })
  const datasetsPath = organisationId ? `/organisations/${organisationId}/datasets` : '/dashboard/datasets'

  const items: ContinueItem[] = [
    ...inScope(datasets).filter(needsAttention).map((d) => ({ id: `dataset-${d.id}`, title: d.form.metadata.name || 'Untitled dataset', module: 'Dataset', icon: Database, updatedAt: d.updatedAt, state: stateOf(d), onContinue: () => navigate(datasetsPath, { state: { datasetId: d.id } }) })),
    ...inScope(useCases).filter(needsAttention).map((u) => ({ id: `usecase-${u.id}`, title: u.form.metadata.title || 'Untitled use case', module: 'Use Case', icon: FolderKanban, updatedAt: u.updatedAt, state: stateOf(u), onContinue: () => navigate('/dashboard/use-cases/new', { state: editorState('useCaseId', u.id) }) })),
    ...inScope(events).filter(needsAttention).map((e) => ({ id: `event-${e.id}`, title: e.form.metadata.title || 'Untitled event', module: 'Event', icon: CalendarDays, updatedAt: e.updatedAt, state: stateOf(e), onContinue: () => navigate('/dashboard/events/new', { state: editorState('eventId', e.id) }) })),
    ...inScope(aiModels).filter(needsAttention).map((m) => ({ id: `ai-model-${m.id}`, title: m.form.metadata.name || 'Untitled model', module: 'AI Model', icon: Sparkles, updatedAt: m.updatedAt, state: stateOf(m), onContinue: () => navigate('/dashboard/ai-models/new', { state: editorState('aiModelId', m.id) }) })),
    ...inScope(collaboratives).filter(needsAttention).map((c) => ({ id: `collaborative-${c.id}`, title: c.form.metadata.name || 'Untitled collaborative', module: 'Collaborative', icon: Users, updatedAt: c.updatedAt, state: stateOf(c), onContinue: () => navigate('/dashboard/collaboratives/new', { state: editorState('collaborativeId', c.id) }) })),
    ...inScope(publications).filter(needsAttention).map((p) => ({ id: `publication-${p.id}`, title: p.form.metadata.name || 'Untitled Publication', module: 'Publication', icon: FileStack, updatedAt: p.updatedAt, state: stateOf(p), onContinue: () => navigate('/dashboard/publications/new', { state: editorState('publicationId', p.id) }) })),
    ...inScope(charts).filter(needsAttention).map((c) => ({ id: `chart-${c.id}`, title: c.form.name || 'Untitled chart', module: 'Chart', icon: LineChart, updatedAt: c.updatedAt, state: stateOf(c), onContinue: () => navigate('/dashboard/charts/new', { state: editorState('chartId', c.id) }) })),
  ]
  return items.sort((a, b) => parseAppTimestamp(b.updatedAt).getTime() - parseAppTimestamp(a.updatedAt).getTime()).slice(0, CONTINUE_ROWS)
}
