import { ArrowRight, Clock } from 'lucide-react'
import Link from 'next/link'
import { SubjectIcon } from '@/components/content/subject-icon'
import { Badge } from '@/components/ui/badge'
import {
  getCurriculum,
  getLessonsForTrack,
  getQuizzesForTrack,
  isTrackAvailable,
  routes,
  type Track,
} from '@/lib/content'
import { cn } from '@/lib/utils'

export function TrackCard({ track, featured = false }: { track: Track; featured?: boolean }) {
  const curriculum = getCurriculum(track.curriculumId)
  const available = isTrackAvailable(track)
  const lessonCount = getLessonsForTrack(track.id).length
  const quizCount = getQuizzesForTrack(track.id).length

  const content = (
    <>
      <div className="flex items-start justify-between gap-3">
        <span
          className={cn(
            'flex size-10 items-center justify-center rounded-lg',
            available ? 'bg-primary/10 text-primary' : 'bg-muted text-muted-foreground',
          )}
        >
          <SubjectIcon subjectId={track.subjectId} className="size-5" />
        </span>
        {available ? (
          <Badge>{featured ? 'Featured' : 'Available'}</Badge>
        ) : (
          <Badge variant="outline" className="text-muted-foreground">
            <Clock aria-hidden="true" />
            Coming soon
          </Badge>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-1">
        <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
          {curriculum?.shortName}
        </p>
        <h3 className="font-semibold">{track.title}</h3>
        <p className="text-sm text-pretty text-muted-foreground">{track.description}</p>
      </div>
      {available ? (
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">
            {track.levels.length} levels · {lessonCount} lessons · {quizCount} quizzes
          </span>
          <ArrowRight className="size-4 text-primary" aria-hidden="true" />
        </div>
      ) : (
        <p className="text-sm text-muted-foreground">Lessons are being prepared.</p>
      )}
    </>
  )

  const classes = cn(
    'flex h-full flex-col gap-4 rounded-xl border bg-card p-5',
    featured && 'border-primary/40 ring-1 ring-primary/20',
  )

  if (!available) {
    return (
      <div className={cn(classes, 'bg-card/60')} aria-disabled="true">
        {content}
      </div>
    )
  }

  return (
    <Link
      href={routes.track(track.id)}
      className={cn(
        classes,
        'transition-shadow outline-none hover:shadow-md focus-visible:ring-3 focus-visible:ring-ring/50',
      )}
    >
      {content}
    </Link>
  )
}
