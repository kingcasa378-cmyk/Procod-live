'use client'

import { BookOpen, History, ListChecks } from 'lucide-react'
import Link from 'next/link'
import { EmptyState } from '@/components/content/empty-state'
import { useStudy } from '@/components/providers/study-provider'
import { getLevel, getTrack } from '@/lib/content'

function timeAgo(timestamp: number) {
  const seconds = Math.round((Date.now() - timestamp) / 1000)
  if (seconds < 60) return 'Just now'
  const minutes = Math.round(seconds / 60)
  if (minutes < 60) return `${minutes} min ago`
  const hours = Math.round(minutes / 60)
  return `${hours} h ago`
}

export function RecentActivity({ limit = 5 }: { limit?: number }) {
  const { activity } = useStudy()

  if (activity.length === 0) {
    return (
      <EmptyState
        icon={History}
        title="No study activity yet"
        description="Lessons you open and quizzes you finish will appear here so you can jump back in quickly."
      />
    )
  }

  return (
    <ul className="flex flex-col divide-y rounded-xl border bg-card">
      {activity.slice(0, limit).map((item) => {
        const Icon = item.kind === 'quiz' ? ListChecks : BookOpen
        const track = getTrack(item.trackId)
        const level = track ? getLevel(track, item.levelId) : undefined
        return (
          <li key={item.id}>
            <Link
              href={item.href}
              className="flex items-center gap-3 p-3 outline-none first:rounded-t-xl last:rounded-b-xl hover:bg-muted/60 focus-visible:bg-muted"
            >
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                <Icon className="size-4" aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-medium">{item.title}</span>
                <span className="block truncate text-xs text-muted-foreground">
                  {[track?.title, level?.shortLabel, item.detail].filter(Boolean).join(' · ')}
                </span>
              </span>
              <span className="shrink-0 text-xs text-muted-foreground">{timeAgo(item.at)}</span>
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
