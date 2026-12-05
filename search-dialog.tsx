'use client'

import { BookOpen, ListChecks, Search, SearchX, Layers } from 'lucide-react'
import Link from 'next/link'
import { useEffect, useId, useMemo, useState } from 'react'
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { getTrack } from '@/lib/content'
import { searchContent, type SearchEntry } from '@/lib/content/search'
import { cn } from '@/lib/utils'
import { useStudy } from '@/components/providers/study-provider'

const kindIcon = { lesson: BookOpen, quiz: ListChecks, track: Layers }
const kindLabel = { lesson: 'Lesson', quiz: 'Quiz', track: 'Track' }

export function SearchDialog() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [levelId, setLevelId] = useState<string | undefined>()
  const { activeTrackId } = useStudy()
  const levels = getTrack(activeTrackId)?.levels ?? []
  const inputId = useId()

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      const target = event.target as HTMLElement
      const typing = target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)
      if ((event.key === 'k' && (event.metaKey || event.ctrlKey)) || (event.key === '/' && !typing)) {
        event.preventDefault()
        setOpen(true)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const results = useMemo(() => searchContent(query, levelId).slice(0, 30), [query, levelId])

  function close() {
    setOpen(false)
    setQuery('')
    setLevelId(undefined)
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex h-9 items-center gap-2 rounded-lg border bg-card px-2.5 text-sm text-muted-foreground outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 md:w-64"
      >
        <Search className="size-4" aria-hidden="true" />
        <span className="sr-only md:not-sr-only">Search lessons and quizzes</span>
        <kbd className="ml-auto hidden rounded border bg-muted px-1.5 font-mono text-[10px] md:inline">
          /
        </kbd>
      </button>

      <Dialog open={open} onOpenChange={(next) => (next ? setOpen(true) : close())}>
        <DialogContent className="top-4 max-h-[calc(100dvh-2rem)] translate-y-0 gap-0 overflow-hidden p-0 sm:top-[12vh] sm:max-w-xl">
          <DialogTitle className="sr-only">Search PROCOD</DialogTitle>
          <div className="flex items-center gap-2 border-b px-3 py-2">
            <Search className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
            <label htmlFor={inputId} className="sr-only">
              Search lessons, quizzes and tracks
            </label>
            <Input
              id={inputId}
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search topics, quizzes, subjects"
              className="h-9 border-0 bg-transparent px-0 shadow-none focus-visible:ring-0"
            />
          </div>
          {levels.length > 0 && (
            <div className="flex flex-wrap gap-1.5 border-b px-3 py-2" role="group" aria-label="Filter by level">
              <FilterChip active={!levelId} onClick={() => setLevelId(undefined)}>
                All levels
              </FilterChip>
              {levels.map((level) => (
                <FilterChip
                  key={level.id}
                  active={levelId === level.id}
                  onClick={() => setLevelId(levelId === level.id ? undefined : level.id)}
                >
                  {level.shortLabel}
                </FilterChip>
              ))}
            </div>
          )}
          <div className="max-h-[60dvh] overflow-y-auto p-2" aria-live="polite">
            {results.length === 0 ? (
              <div className="flex flex-col items-center gap-2 px-4 py-10 text-center">
                <SearchX className="size-6 text-muted-foreground" aria-hidden="true" />
                <p className="text-sm font-medium">No results found</p>
                <p className="text-sm text-muted-foreground">
                  Try another keyword, such as mole, acid or periodic.
                </p>
              </div>
            ) : (
              <ul className="flex flex-col gap-0.5">
                {results.map((entry) => (
                  <li key={entry.id}>
                    <SearchResult entry={entry} onNavigate={close} />
                  </li>
                ))}
              </ul>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        'rounded-full border px-2.5 py-0.5 text-xs font-medium transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50',
        active ? 'border-primary bg-primary text-primary-foreground' : 'bg-card hover:bg-muted',
      )}
    >
      {children}
    </button>
  )
}

function SearchResult({ entry, onNavigate }: { entry: SearchEntry; onNavigate: () => void }) {
  const Icon = kindIcon[entry.kind]
  const body = (
    <>
      <span
        className={cn(
          'mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-md',
          entry.available ? 'bg-primary/10 text-primary' : 'bg-muted text-muted-foreground',
        )}
      >
        <Icon className="size-4" aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-medium">{entry.title}</span>
        <span className="block truncate text-xs text-muted-foreground">
          {kindLabel[entry.kind]} · {entry.context}
        </span>
      </span>
      {!entry.available && (
        <span className="shrink-0 self-center rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium text-muted-foreground">
          Coming soon
        </span>
      )}
    </>
  )

  if (!entry.href) {
    return <div className="flex gap-3 rounded-md p-2 opacity-70">{body}</div>
  }

  return (
    <Link
      href={entry.href}
      onClick={onNavigate}
      className="flex gap-3 rounded-md p-2 outline-none hover:bg-muted focus-visible:bg-muted focus-visible:ring-2 focus-visible:ring-ring/50"
    >
      {body}
    </Link>
  )
}
