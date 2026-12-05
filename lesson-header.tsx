import { ChevronLeft, Clock } from 'lucide-react'
import Link from 'next/link'
import { SubjectIcon } from '@/components/content/subject-icon'
import { Badge } from '@/components/ui/badge'
import { getCurriculum, getLevel, routes, type Lesson, type Track } from '@/lib/content'

export function LessonHeader({ lesson, track }: { lesson: Lesson; track: Track }) {
  const level = getLevel(track, lesson.levelId)
  const curriculum = getCurriculum(track.curriculumId)

  return (
    <header className="flex flex-col gap-4">
      <Link
        href={routes.level(track.id, lesson.levelId)}
        className="flex w-fit items-center gap-1 rounded text-sm text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
      >
        <ChevronLeft className="size-4" aria-hidden="true" />
        {track.title} · {level?.label}
      </Link>
      <div className="flex flex-wrap items-center gap-2">
        <Badge>
          <SubjectIcon subjectId={track.subjectId} />
          {track.title}
        </Badge>
        <Badge variant="secondary">{level?.label}</Badge>
        <Badge variant="outline">{curriculum?.shortName}</Badge>
        <span className="flex items-center gap-1 text-xs text-muted-foreground">
          <Clock className="size-3" aria-hidden="true" />
          {lesson.minutes} min read
        </span>
      </div>
      <h1 className="text-2xl font-semibold tracking-tight text-balance sm:text-3xl">{lesson.title}</h1>
      <p className="rounded-xl border-l-4 border-primary bg-secondary/60 p-4 text-pretty leading-relaxed">
        {lesson.summary}
      </p>
    </header>
  )
}
