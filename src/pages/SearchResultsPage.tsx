import * as React from 'react'
import { SearchX, TrendingUp } from 'lucide-react'
import { Link, useSearchParams } from 'react-router-dom'

import { EmptyState } from '@/components/shared/EmptyState'
import { Button } from '@/components/ui/button'
import { Chip } from '@/components/discover/Chip'
import { GlobalSearchField } from '@/components/discover/GlobalSearchField'
import { SearchResultCard, TYPE_ICON } from '@/components/discover/SearchResultCard'
import { FilterRail } from '@/components/discover/FilterRail'
import { AppliedFilters } from '@/components/discover/AppliedFilters'
import { FilterSheet } from '@/components/discover/FilterSheet'
import { DirectoryPagination } from '@/components/community/DirectoryParts'
import { SortMenu, ViewToggle, type ResultView } from '@/components/discover/ResultsToolbar'
import { useAppData } from '@/context/AppDataContext'
import { parseAppTimestamp } from '@/lib/format'
import { FILTER_GROUPS_BY_TYPE, FILTER_URL_KEYS, allowedFilterKeys, describeActiveFilters, type TypeFilter } from '@/lib/search-filters'
import {
  buildSearchIndex,
  filterByTag,
  filterItems,
  searchItems,
  type ActiveFilters,
  type SearchResultItem,
} from '@/lib/global-search'

/** Navigation links use plural type names (`?type=datasets`); the page's canonical filter values are singular. */
const TYPE_PARAM_ALIASES: Record<string, TypeFilter> = {
  datasets: 'dataset',
  'use-cases': 'use-case',
  publications: 'publication',
  collaboratives: 'collaborative',
  events: 'event',
  'ai-models': 'ai-model',
}

const TYPE_FILTERS: { value: TypeFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'dataset', label: 'Datasets' },
  { value: 'use-case', label: 'Use Cases' },
  { value: 'publication', label: 'Publications' },
  { value: 'collaborative', label: 'Collaboratives' },
  { value: 'event', label: 'Events' },
  { value: 'ai-model', label: 'AI Models' },
]

/** The content-type pills. There is no "All": a search always sits on one content type, and each pill's count shows what the others hold. */
const TYPE_PILLS = TYPE_FILTERS.filter((f) => f.value !== 'all')

/** Contextual heading + one-line description shown below the content-type
 *  pills, keyed by the selected pill — updates instantly since it's derived
 *  straight from `type`, no separate state. */
const TYPE_INTRO: Record<TypeFilter, { heading: string; description: string }> = {
  all: {
    heading: 'Search CivicDataSpace',
    description: 'Discover datasets, use cases, publications, events, collaboratives and AI models.',
  },
  dataset: { heading: 'Datasets', description: 'Discover and explore datasets published on CivicDataSpace.' },
  'use-case': { heading: 'Use Cases', description: 'Explore how civic data is used to solve real-world problems.' },
  publication: { heading: 'Publications', description: 'Explore research, reports and publications related to civic data.' },
  collaborative: { heading: 'Collaboratives', description: 'Explore collaborative initiatives working with civic data.' },
  event: { heading: 'Events', description: 'Discover upcoming and past events from the civic data community.' },
  'ai-model': { heading: 'AI Models', description: 'Discover AI models built for civic data applications.' },
}

/** Primary contribution CTA shown next to the intro block — only for the
 *  content types that actually have a contribution flow to send someone to.
 *  Datasets has no standalone `/new` route (creation starts from the list
 *  page's own "Add Dataset" flow), so it links there instead of a route that
 *  doesn't exist. */
const TYPE_CTA: Partial<Record<TypeFilter, { label: string; to: string }>> = {
  dataset: { label: 'Contribute Dataset', to: '/dashboard/datasets' },
  'use-case': { label: 'Contribute Use Case', to: '/dashboard/use-cases/new' },
  publication: { label: 'Contribute Publication', to: '/dashboard/publications/new' },
  'ai-model': { label: 'Contribute AI Model', to: '/dashboard/ai-models/new' },
}

/** Curated starting points shown on the pre-search landing state — not
 *  derived from the mock data (there's no real query-popularity signal to
 *  rank by), just realistic topics a civic data search would surface. The
 *  count shown on each chip, though, is computed live against the actual
 *  search index (below) rather than a made-up number. */
const TRENDING_SEARCHES = ['Air pollution', 'Maternal health', 'Flood data', 'Education', 'Climate', 'Public finance']

/** Longer, realistic search phrases — the kind of thing people actually type
 *  or pick from a "recent/popular searches" list, each paired with the
 *  keyword query and content type it should resolve to. Rendered as a plain
 *  divided list rather than pills, to read as phrases rather than tags. */
const POPULAR_SEARCH_PHRASES: { label: string; query: string; type: TypeFilter }[] = [
  { label: 'Datasets for maternal health', query: 'maternal health', type: 'dataset' },
  { label: 'Use cases for health infrastructure', query: 'health', type: 'use-case' },
  { label: 'Datasets on education enrollment', query: 'education enrollment', type: 'dataset' },
  { label: 'Climate risk and vulnerability data', query: 'climate risk', type: 'dataset' },
  { label: 'Municipal budget and expenditure data', query: 'budget', type: 'dataset' },
  { label: 'Urban water supply datasets', query: 'water supply', type: 'dataset' },
]

type SortKey = 'relevance' | 'newest' | 'oldest' | 'az'

const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: 'relevance', label: 'Relevance' },
  { value: 'newest', label: 'Newest' },
  { value: 'oldest', label: 'Oldest' },
  { value: 'az', label: 'A–Z' },
]

/** "Relevance" is the pool's natural order (this app has no real relevance
 *  score to rank by) — every other option sorts by a real field (the
 *  record's own timestamp, or its title), never a fabricated ranking. */
function sortResults(items: SearchResultItem[], sort: SortKey): SearchResultItem[] {
  if (sort === 'relevance') return items
  const sorted = [...items]
  if (sort === 'newest') sorted.sort((a, b) => parseAppTimestamp(b.facets.updatedAt).getTime() - parseAppTimestamp(a.facets.updatedAt).getTime())
  else if (sort === 'oldest') sorted.sort((a, b) => parseAppTimestamp(a.facets.updatedAt).getTime() - parseAppTimestamp(b.facets.updatedAt).getTime())
  else sorted.sort((a, b) => a.title.localeCompare(b.title))
  return sorted
}

function ResultsGrid({ items, view }: { items: SearchResultItem[]; view: ResultView }) {
  return (
    <div className={view === 'grid' ? 'grid grid-cols-1 gap-4 sm:grid-cols-2' : 'flex flex-col gap-3'}>
      {items.map((item) => (
        <SearchResultCard key={`${item.type}-${item.id}`} item={item} layout={view} tintedMetadata />
      ))}
    </div>
  )
}

/** Results per page on Search. */
const SEARCH_PAGE_SIZE = 10

function SearchResultsPage() {
  const { datasets, useCases, collaboratives, events, aiModels, organisationWorkspaces, charts, publications } = useAppData()
  const [searchParams, setSearchParams] = useSearchParams()

  const query = searchParams.get('q') ?? ''
  const typeParam = searchParams.get('type')
  const requestedType: TypeFilter = TYPE_FILTERS.some((f) => f.value === typeParam)
    ? (typeParam as TypeFilter)
    : (TYPE_PARAM_ALIASES[typeParam ?? ''] ?? 'all')
  // A structured filter (e.g. clicking a dataset tag) — kept distinct from the
  // free-text `q` keyword search; see `filterByTag`.
  const tag = searchParams.get('tag') ?? ''

  // Results-area presentation only — independent of the filter/search state
  // above. Only meaningful for a single selected content type; the grouped
  // "All" view always shows its own compact grid, per type, unsorted.
  const [view, setView] = React.useState<ResultView>('list')
  const [sort, setSort] = React.useState<SortKey>('relevance')

  const updateParams = (next: { q?: string; type?: TypeFilter; tag?: string }) => {
    const params = new URLSearchParams(searchParams)
    if (next.q !== undefined) {
      if (next.q) params.set('q', next.q)
      else params.delete('q')
    }
    if (next.type !== undefined) {
      if (next.type && next.type !== 'all') params.set('type', next.type)
      else params.delete('type')
      // Switching content type keeps the filters the new tab also has, and drops the rest.
      const allowed = allowedFilterKeys(next.type || 'all')
      for (const key of FILTER_URL_KEYS) if (!allowed.has(key)) params.delete(key)
    }
    if (next.tag !== undefined) {
      if (next.tag) params.set('tag', next.tag)
      else params.delete('tag')
    }
    setSearchParams(params, { replace: false })
  }

  const setFilter = (key: string, values: string[]) => {
    const params = new URLSearchParams(searchParams)
    if (values.length === 0) params.delete(key)
    else params.set(key, values.join(','))
    setSearchParams(params, { replace: true })
  }
  const clearFilters = () => {
    const params = new URLSearchParams(searchParams)
    for (const key of FILTER_URL_KEYS) params.delete(key)
    params.delete('tag')
    setSearchParams(params, { replace: true })
  }

  // Local, controlled copy of the query so typing doesn't push a history
  // entry per keystroke — only submitting (Enter / Search button) navigates.
  const [draft, setDraft] = React.useState(query)
  React.useEffect(() => setDraft(query), [query])

  const index = React.useMemo(
    () => buildSearchIndex({ datasets, useCases, collaboratives, events, aiModels, organisationWorkspaces, charts, publications }),
    [datasets, useCases, collaboratives, events, aiModels, organisationWorkspaces, charts, publications],
  )

  // Real per-topic result counts for the trending-search chips — computed
  // against the same index/keyword matcher the results page itself uses,
  // never a fabricated number.
  const trendingCounts = React.useMemo(
    () => Object.fromEntries(TRENDING_SEARCHES.map((topic) => [topic, searchItems(index, topic).length])),
    [index],
  )

  const keywordMatches = React.useMemo(() => searchItems(index, query), [index, query])
  const tagMatches = React.useMemo(() => (tag ? filterByTag(keywordMatches, tag) : keywordMatches), [keywordMatches, tag])
  // The pre-search landing state: no query typed, no content type chosen, no tag or filter narrowing anything yet. Any one of those
  // means the user has started a search or browse and should see results instead.
  const filterParamPresent = FILTER_URL_KEYS.some((key) => searchParams.get(key))
  const isLanding = query.trim() === '' && requestedType === 'all' && !tag && !filterParamPresent
  // There is no "All" tab: results always sit on one content type. When none was chosen (a typed query, or a tag or filter link without a
  // `type`), the first type with something to show is used, so a search never opens on an empty tab.
  // Filters in the URL count only on the tabs that have them, so each candidate tab is checked with its own.
  const readFilters = (forType: TypeFilter): ActiveFilters => {
    const allowed = allowedFilterKeys(forType)
    const out: ActiveFilters = {}
    for (const key of FILTER_URL_KEYS) {
      if (!allowed.has(key)) continue
      const values = (searchParams.get(key) ?? '').split(',').filter(Boolean)
      if (values.length > 0) out[key] = values
    }
    return out
  }
  const type: TypeFilter =
    requestedType !== 'all'
      ? requestedType
      : isLanding
        ? 'all'
        : (() => {
            // Prefer a tab that has every filter in the URL, then one that has results for it.
            const present = FILTER_URL_KEYS.filter((key) => searchParams.get(key))
            const hasResults = (f: { value: TypeFilter }) => filterItems(tagMatches.filter((item) => item.type === f.value), readFilters(f.value)).length > 0
            const supportsAll = (f: { value: TypeFilter }) => present.every((key) => allowedFilterKeys(f.value).has(key))
            return (TYPE_PILLS.find((f) => supportsAll(f) && hasResults(f)) ?? TYPE_PILLS.find((f) => supportsAll(f)) ?? TYPE_PILLS.find(hasResults))?.value ?? 'dataset'
          })()

  // The applied filters live in the URL (`?type=dataset&sector=gender`), so a link from a badge, a reload and the Back button all keep them.
  // Only the keys that apply on the current tab count; anything else in the URL is ignored.
  const paramsKey = searchParams.toString()
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const activeFilters = React.useMemo<ActiveFilters>(() => readFilters(type), [paramsKey, type])

  // The pool the filter rail computes its own counts from — current type +
  // keyword/tag matches, before any filter-group selection narrows it further.
  const typeMatches = React.useMemo(
    () => (type === 'all' ? tagMatches : tagMatches.filter((item) => item.type === type)),
    [tagMatches, type],
  )
  const results = React.useMemo(() => filterItems(typeMatches, activeFilters), [typeMatches, activeFilters])

  // Pagination: the whole result set is ordered once, then sliced. Any change
  // to what is being searched or how it is sorted starts again at page 1.
  const [page, setPage] = React.useState(1)
  React.useEffect(() => setPage(1), [query, type, tag, activeFilters, sort])
  const ordered = React.useMemo(() => sortResults(results, sort), [results, sort])
  const pageCount = Math.max(1, Math.ceil(ordered.length / SEARCH_PAGE_SIZE))
  const currentPage = Math.min(page, pageCount)
  const pageItems = ordered.slice((currentPage - 1) * SEARCH_PAGE_SIZE, currentPage * SEARCH_PAGE_SIZE)
  const resultsTopRef = React.useRef<HTMLDivElement>(null)
  const goToPage = (next: number) => {
    setPage(next)
    resultsTopRef.current?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' })
  }

  const countFor = (value: TypeFilter) => tagMatches.filter((i) => i.type === value).length
  const filterGroups = FILTER_GROUPS_BY_TYPE[type]

  // Tablet and phone: the filters open from a Filter button in a sheet from the bottom (laptop and desktop use the rail).
  const typeLabel = TYPE_FILTERS.find((f) => f.value === type)?.label?.toLowerCase() ?? 'results'
  const filterSheet = (
    <FilterSheet
      appliedCount={Object.keys(activeFilters).length + (tag ? 1 : 0)}
      resultsLabel={`Show ${results.length} ${typeLabel}`}
      onClearAll={clearFilters}
    >
      <FilterRail groups={filterGroups} items={typeMatches} active={activeFilters} onChange={setFilter} onClearAll={clearFilters} layout="sheet" idPrefix="sheet-" />
    </FilterSheet>
  )

  // The filter rail pins just below the sticky search block, so it needs that block's live height.
  const stickyRef = React.useRef<HTMLDivElement>(null)
  const [stickyHeight, setStickyHeight] = React.useState(0)
  React.useLayoutEffect(() => {
    const el = stickyRef.current
    if (!el) return
    const update = () => setStickyHeight(el.offsetHeight)
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  return (
    // The white background for this page (and every other consumer-facing
    // route) is set on the shared `<main>` in App.tsx via `isConsumerRoute` —
    // nothing page-specific needed here any more.
    // gap-9 (36px) is the space between each major section below (pills →
    // intro, intro → filters/results) — within the requested 32–40px range.
    // The search-bar → pills gap stays its own tighter gap-4 (16px) inside
    // the sticky block below, per spec.
    <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-9">
      <h1 className="sr-only">Search results</h1>

      {/* Sticky so the search bar and content-type pills stay reachable
          while scrolling through results — `bg-background` matches the
          page's white background so results scrolling underneath don't
          show through. */}
      <div ref={stickyRef} className="sticky top-0 z-20 flex flex-col gap-4 bg-background py-3">
        <GlobalSearchField
          value={draft}
          onChange={setDraft}
          onSubmit={(value) => updateParams({ q: value.trim() })}
          placeholder="Search datasets, use cases, publications, and more"
          ariaLabel="Search CivicDataSpace"
          size="md"
          // Not when embedded (e.g. the /design-system Responsive Playground frames): focusing inside an iframe scrolls the
          // parent page to it.
          autoFocus={window.self === window.top}
        />

        {/* Content-type pills only make sense once the user has actually
            initiated a search or browse — not on the pre-search landing
            state, per spec. */}
        {!isLanding && (
          // Always one row: below lg the pills keep their natural width and the row scrolls sideways; from lg they share the width.
          <div className="flex flex-nowrap items-center gap-2 overflow-x-auto pb-1 [scrollbar-width:thin]" role="group" aria-label="Filter results by content type">
            {TYPE_PILLS.map((f) => (
              <Chip
                key={f.value}
                label={`${f.label} (${countFor(f.value)})`}
                pressed={type === f.value}
                onClick={() => updateParams({ type: f.value })}
                // The pills share the width evenly so the row lines up with the search bar above it.
                icon={f.value === 'all' ? undefined : TYPE_ICON[f.value]}
                className="shrink-0 whitespace-nowrap text-center leading-tight lg:min-w-0 lg:flex-1"
              />
            ))}
          </div>
        )}
      </div>

      {/* Contextual intro for the selected content type — sits between the
          pills and the filter/results area, and swaps instantly since it
          reads straight off `type`. Not shown on the landing state, which
          has its own framing (Popular topics / searches / Explore by content). */}
      {!isLanding && (
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="type-heading-1 font-bold text-foreground">{TYPE_INTRO[type].heading}</h2>
            <p className="mt-1 text-base text-muted-foreground">{TYPE_INTRO[type].description}</p>
          </div>
          {TYPE_CTA[type] && (
            <Button asChild className="shrink-0 self-start sm:self-end">
              <Link to={TYPE_CTA[type].to}>{TYPE_CTA[type].label}</Link>
            </Button>
          )}
        </div>
      )}

      {/* A plain sibling in the page's `gap-9` flex column, not a margin on
          either side — so the space above and below it is the same 36px on
          both sides, rather than a one-off value tuned for this divider. */}
      {!isLanding && <hr className="border-t border-border" />}

      {isLanding ? (
        <div className="flex flex-col gap-8">
          <section aria-labelledby="trending-searches-heading">
            <h2 id="trending-searches-heading" className="type-heading-3 text-foreground">
              Popular topics
            </h2>
            <div className="mt-3 flex flex-wrap gap-2 lg:flex-nowrap" role="group" aria-label="Trending searches">
              {TRENDING_SEARCHES.map((topic) => (
                <Chip
                  key={topic}
                  label={`${topic} (${trendingCounts[topic] ?? 0})`}
                  onClick={() => {
                    setDraft(topic)
                    updateParams({ q: topic })
                  }}
                  className="min-w-0 whitespace-nowrap lg:flex-1"
                />
              ))}
            </div>
          </section>

          <section aria-labelledby="popular-phrases-heading">
            <h2 id="popular-phrases-heading" className="type-heading-3 text-foreground">
              Popular searches
            </h2>
            <div className="mt-3 divide-y divide-border" role="list" aria-label="Popular searches">
              {POPULAR_SEARCH_PHRASES.map((phrase) => (
                <button
                  key={phrase.label}
                  type="button"
                  role="listitem"
                  onClick={() => {
                    setDraft(phrase.query)
                    updateParams({ q: phrase.query, type: phrase.type })
                  }}
                  className="flex w-full items-center gap-3 px-5 py-3.5 text-left text-sm font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
                >
                  <TrendingUp className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                  {phrase.label}
                </button>
              ))}
            </div>
          </section>

          <section aria-labelledby="explore-by-content-heading">
            <h2 id="explore-by-content-heading" className="type-heading-3 text-foreground">
              Explore by content
            </h2>
            <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Browse by content type">
              {TYPE_FILTERS.filter((f) => f.value !== 'all').map((f) => (
                <Chip
                  key={f.value}
                  label={f.label}
                  icon={f.value === 'all' ? undefined : TYPE_ICON[f.value]}
                  onClick={() => updateParams({ type: f.value })}
                />
              ))}
            </div>
          </section>
        </div>
      ) : (
        <div className="flex flex-col gap-7 lg:flex-row">
          {/* From lg (laptop and desktop) the filters are the rail beside the results; below it they are the Filter button and sheet. */}
          <div className="hidden lg:contents">
            <FilterRail
              groups={filterGroups}
              items={typeMatches}
              active={activeFilters}
              onChange={setFilter}
              onClearAll={clearFilters}
              stickyTop={stickyHeight}
            />

            <div className="shrink-0 self-stretch border-l border-border" aria-hidden="true" />
          </div>

          <div ref={resultsTopRef} className="min-w-0 flex-1 scroll-mt-40">
            <AppliedFilters
              filters={[
                ...(tag ? [{ id: `tag:${tag}`, group: 'Tag', label: tag, onRemove: () => updateParams({ tag: '' }) }] : []),
                ...describeActiveFilters(type, activeFilters).map((f) => ({
                  id: `${f.key}:${f.value}`,
                  group: f.group,
                  label: f.label,
                  onRemove: () => setFilter(f.key, (activeFilters[f.key] ?? []).filter((v) => v !== f.value)),
                })),
              ]}
              onClearAll={clearFilters}
            />
            {results.length === 0 ? (
              <>
                <div className="mb-4 lg:hidden">{filterSheet}</div>
              <EmptyState
                icon={SearchX}
                title={tag ? `No results tagged "${tag}"` : query.trim() ? `No results for "${query}"` : 'No results'}
                description={Object.keys(activeFilters).length > 0 ? 'Try a different keyword, or remove a filter above.' : 'Try a different keyword.'}
              />
              </>
            ) : (
              <>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    {filterSheet}
                    <p className="text-sm font-medium text-foreground">
                      {results.length} {TYPE_FILTERS.find((f) => f.value === type)?.label}
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <SortMenu sort={sort} options={SORT_OPTIONS} onChange={setSort} />
                    <ViewToggle view={view} onChange={setView} />
                  </div>
                </div>
                <div className="mt-4">
                  <ResultsGrid items={pageItems} view={view} />
                </div>
                <div className="mt-8">
                  <DirectoryPagination page={currentPage} pageCount={pageCount} onPage={goToPage} total={ordered.length} pageSize={SEARCH_PAGE_SIZE} />
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export { SearchResultsPage }
