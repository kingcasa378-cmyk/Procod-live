'use client'

import { ArrowRight, ListChecks } from 'lucide-react'
import Link from 'next/link'
import { ProgressRing } from '@/components/progress/progress-ring'
import { useStudy } from '@/components/providers/study-provider'
import { buttonVariants } from '@/components/ui/button'
import { useTrackProgress } from '@/hooks/use-track-progress'
import { getCurriculum, getLessonsForTrack, getTrack, routes } from '@/lib/content'
import { cn } from '@/lib/utils'

export function WelcomeBanner() {
  const { activeTrackId, activity, isLessonComplete } = useStudy()
  const track = getTrack(activeTrackId)
  const curriculum = track ? getCurriculum(track.curriculumId) : undefined
  const progress = useTrackProgress(activeTrackId)
  const lessons = getLessonsForTrack(activeTrackId)

  const lastLesson = activity.find((a) => a.kind === 'lesson' && a.trackId === activeTrackId)
  const nextLesson = lessons.find((l) => !isLessonComplete(l)) ?? lessons[0]
  const continueHref = lastLesson?.href ?? (nextLesson ? routes.lesson(nextLesson.trackId, nextLesson.slug) : routes.explore())
  const continueTitle = lastLesson?.title ?? nextLesson?.title

  return (
    <section
      aria-labelledby="welcome-heading"
      className="relative overflow-hidden rounded-2xl bg-primary p-5 text-primary-foreground sm:p-8"
    >
      <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="flex max-w-xl flex-col gap-3">
          <p className="text-sm font-medium text-primary-foreground/80">
            {curriculum?.name} · {track?.title}
          </p>
          <h1 id="welcome-heading" className="text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
            Welcome to PROCOD, your all-in-one learning hub
          </h1>
          <p className="text-sm text-pretty text-primary-foreground/85 sm:text-base">
            Clear lessons, worked examples and instant-feedback quizzes. Pick up where you left off
            or explore a new subject.
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            <Link
              href={continueHref}
              className={cn(buttonVariants({ size: 'lg' }), 'bg-background text-foreground hover:bg-background/90')}
            >
              {lastLesson ? 'Continue learning' : 'Start learning'}
              <ArrowRight data-icon="inline-end" aria-hidden="true" />
            </Link>
            <Link
              href={routes.track(activeTrackId)}
              className={cn(
                buttonVariants({ size: 'lg', variant: 'outline' }),
                'border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground',
              )}
            >
              <ListChecks data-icon="inline-start" aria-hidden="true" />
              Browse syllabus
            </Link>
          </div>
          {continueTitle && (
            <p className="text-xs text-primary-foreground/75">
              {lastLesson ? 'Last opened' : 'Up next'}: {continueTitle}
            </p>
          )}
        </div>

        <div className="flex items-center gap-4 rounded-xl bg-primary-foreground/10 p-4 md:flex-col md:items-start">
          <span className="rounded-full bg-background p-1 text-foreground">
            <ProgressRing value={progress.lessonPercent} size={56} strokeWidth={5} />
          </span>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-1 text-sm">
            <dt className="text-primary-foreground/75">Lessons</dt>
            <dd className="font-semibold tabular-nums">
              {progress.lessonsCompleted}/{progress.lessonsTotal}
            </dd>
            <dt className="text-primary-foreground/75">Quizzes</dt>
            <dd className="font-semibold tabular-nums">
              {progress.quizzesAttempted}/{progress.quizzesTotal}
            </dd>
            <dt className="text-primary-foreground/75">Avg score</dt>
            <dd className="font-semibold tabular-nums">
              {progress.averageScore === null ? 'None' : `${progress.averageScore}%`}
            </dd>
          </dl>
        </div>
      </div>
    </section>
  )
}
