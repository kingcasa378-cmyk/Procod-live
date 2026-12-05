import { BookOpen, Clock, ListChecks } from 'lucide-react'
import Link from 'next/link'
import { Badge } from '@/components/ui/badge'
import { getLevel, getQuiz, getTrack, routes, type Lesson, type Quiz } from '@/lib/content'

export function LessonCard({ lesson }: { lesson: Lesson }) {
  const track = getTrack(lesson.trackId)
  const level = track ? getLevel(track, lesson.levelId) : undefined
  return (
    <Link
      href={routes.lesson(lesson.trackId, lesson.slug)}
      className="flex h-full flex-col gap-3 rounded-xl border bg-card p-4 transition-shadow outline-none hover:shadow-md focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      <div className="flex items-center gap-2">
        <Badge variant="secondary">{level?.shortLabel}</Badge>
        <span className="flex items-center gap-1 text-xs text-muted-foreground">
          <Clock className="size-3" aria-hidden="true" />
          {lesson.minutes} min
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-1">
        <h3 className="font-semibold text-pretty">{lesson.title}</h3>
        <p className="line-clamp-2 text-sm text-muted-foreground">{lesson.summary}</p>
      </div>
      <span className="flex items-center gap-1.5 text-sm font-medium text-primary">
        <BookOpen className="size-4" aria-hidden="true" />
        Read lesson
      </span>
    </Link>
  )
}

export function QuizCard({ quiz, bestScore }: { quiz: Quiz; bestScore?: string }) {
  const track = getTrack(quiz.trackId)
  const level = track ? getLevel(track, quiz.levelId) : undefined
  return (
    <Link
      href={routes.quiz(quiz.id)}
      className="flex items-center gap-3 rounded-xl border bg-card p-4 transition-shadow outline-none hover:shadow-md focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground">
        <ListChecks className="size-5" aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate font-medium">{quiz.title}</span>
        <span className="block text-xs text-muted-foreground">
          {level?.shortLabel} · {quiz.questions.length} questions
          {bestScore ? ` · Best ${bestScore}` : ''}
        </span>
      </span>
    </Link>
  )
}

export function lessonQuiz(lesson: Lesson) {
  return lesson.quizId ? getQuiz(lesson.quizId) : undefined
}
