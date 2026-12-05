import { ArrowLeft, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { routes, type TopicSummary } from '@/lib/content'

export function LessonNav({
  trackId,
  previous,
  next,
}: {
  trackId: string
  previous?: TopicSummary
  next?: TopicSummary
}) {
  if (!previous && !next) return null
  const linkClass =
    'flex flex-1 flex-col gap-1 rounded-xl border bg-card p-4 outline-none hover:bg-muted/50 focus-visible:ring-3 focus-visible:ring-ring/50'
  return (
    <nav aria-label="Lesson navigation" className="flex flex-col gap-3 sm:flex-row">
      {previous ? (
        <Link href={routes.lesson(trackId, previous.slug)} className={linkClass}>
          <span className="flex items-center gap-1 text-xs text-muted-foreground">
            <ArrowLeft className="size-3" aria-hidden="true" />
            Previous lesson
          </span>
          <span className="font-medium text-pretty">{previous.title}</span>
        </Link>
      ) : (
        <span className="hidden flex-1 sm:block" />
      )}
      {next && (
        <Link href={routes.lesson(trackId, next.slug)} className={`${linkClass} sm:items-end sm:text-right`}>
          <span className="flex items-center gap-1 text-xs text-muted-foreground">
            Next lesson
            <ArrowRight className="size-3" aria-hidden="true" />
          </span>
          <span className="font-medium text-pretty">{next.title}</span>
        </Link>
      )}
    </nav>
  )
}
