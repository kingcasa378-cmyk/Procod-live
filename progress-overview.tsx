'use client'

import Link from 'next/link'
import { useStudy } from '@/components/providers/study-provider'
import { Progress } from '@/components/ui/progress'
import { useTrackProgress } from '@/hooks/use-track-progress'
import { getLessonsForTrack, getQuizzesForTrack, getTrack, routes } from '@/lib/content'
import { ProgressRing } from './progress-ring'

export function ProgressOverview() {
  const { activeTrackId, isLessonComplete, quizResults } = useStudy()
  const track = getTrack(activeTrackId)
  const progress = useTrackProgress(activeTrackId)
  const lessons = getLessonsForTrack(activeTrackId)
  const quizzes = getQuizzesForTrack(activeTrackId)

  if (!track) return null

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-3 sm:grid-cols-3">
        <StatCard label="Lessons completed" value={`${progress.lessonsCompleted} of ${progress.lessonsTotal}`}>
          <ProgressRing value={progress.lessonPercent} size={44} />
        </StatCard>
        <StatCard label="Quizzes taken" value={`${progress.quizzesAttempted} of ${progress.quizzesTotal}`} />
        <StatCard
          label="Average quiz score"
          value={progress.averageScore === null ? 'No quizzes yet' : `${progress.averageScore}%`}
        />
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        {track.levels.map((level) => {
          const levelLessons = lessons.filter((l) => l.levelId === level.id)
          const done = levelLessons.filter((l) => isLessonComplete(l)).length
          const levelQuizzes = quizzes.filter((q) => q.levelId === level.id)
          const percent = levelLessons.length ? Math.round((done / levelLessons.length) * 100) : 0
          return (
            <Link
              key={level.id}
              href={routes.level(track.id, level.id)}
              className="flex flex-col gap-3 rounded-xl border bg-card p-4 outline-none hover:shadow-md focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <div className="flex items-baseline justify-between">
                <h2 className="font-semibold">{level.label}</h2>
                <span className="text-sm text-muted-foreground tabular-nums">
                  {done}/{levelLessons.length} lessons
                </span>
              </div>
              <Progress value={percent} aria-label={`${level.label} lessons completed`} />
              <ul className="flex flex-wrap gap-1.5">
                {levelQuizzes.map((quiz) => {
                  const result = quizResults[quiz.id]
                  return (
                    <li
                      key={quiz.id}
                      className="rounded-full bg-muted px-2.5 py-0.5 text-xs text-muted-foreground"
                    >
                      {quiz.title}: {result ? `${result.score}/${result.total}` : 'not taken'}
                    </li>
                  )
                })}
              </ul>
            </Link>
          )
        })}
      </div>
    </div>
  )
}

function StatCard({ label, value, children }: { label: string; value: string; children?: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-xl border bg-card p-4">
      <div>
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className="text-xl font-semibold tabular-nums">{value}</p>
      </div>
      {children}
    </div>
  )
}
