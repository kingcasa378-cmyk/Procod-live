'use client'

import { CircleCheck, ListChecks } from 'lucide-react'
import Link from 'next/link'
import { useEffect } from 'react'
import { useStudy } from '@/components/providers/study-provider'
import { Button, buttonVariants } from '@/components/ui/button'
import { routes, type Lesson, type Quiz } from '@/lib/content'
import { cn } from '@/lib/utils'

export function LessonActions({ lesson, quiz }: { lesson: Lesson; quiz?: Quiz }) {
  const { recordLessonView, isLessonComplete, toggleLessonComplete, quizResults } = useStudy()
  const complete = isLessonComplete(lesson)
  const result = quiz ? quizResults[quiz.id] : undefined

  useEffect(() => {
    recordLessonView(lesson)
    // Record once per lesson visit.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lesson.trackId, lesson.slug, recordLessonView])

  return (
    <section
      aria-label="Finish lesson"
      className="flex flex-col gap-4 rounded-2xl border bg-card p-5 sm:flex-row sm:items-center sm:justify-between"
    >
      <div className="flex flex-col gap-1">
        <p className="font-semibold">{complete ? 'Nice work, lesson completed.' : 'Finished reading?'}</p>
        <p className="text-sm text-muted-foreground">
          {quiz
            ? result
              ? `Your best quiz score is ${result.score} of ${result.total}.`
              : `Check your understanding with a ${quiz.questions.length}-question quiz.`
            : 'Mark this lesson as complete to track your progress.'}
        </p>
      </div>
      <div className="flex flex-col gap-2 sm:flex-row">
        <Button
          variant={complete ? 'secondary' : 'outline'}
          size="lg"
          aria-pressed={complete}
          onClick={() => toggleLessonComplete(lesson)}
        >
          <CircleCheck data-icon="inline-start" aria-hidden="true" className={cn(complete && 'text-success')} />
          {complete ? 'Completed' : 'Mark complete'}
        </Button>
        {quiz && (
          <Link href={routes.quiz(quiz.id)} className={buttonVariants({ size: 'lg' })}>
            <ListChecks data-icon="inline-start" aria-hidden="true" />
            {result ? 'Retake quiz' : 'Take the quiz'}
          </Link>
        )}
      </div>
    </section>
  )
}
