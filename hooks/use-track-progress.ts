'use client'

import { useStudy } from '@/components/providers/study-provider'
import { getLessonsForTrack, getQuizzesForTrack } from '@/lib/content'

export function useTrackProgress(trackId?: string) {
  const { isLessonComplete, quizResults } = useStudy()
  const lessons = getLessonsForTrack(trackId)
  const quizzes = getQuizzesForTrack(trackId)

  const lessonsCompleted = lessons.filter((lesson) => isLessonComplete(lesson)).length
  const lessonsTotal = lessons.length
  const attempted = quizzes
    .map((quiz) => quizResults[quiz.id])
    .filter((result): result is NonNullable<typeof result> => Boolean(result))
  const averageScore =
    attempted.length === 0
      ? null
      : Math.round(
          (attempted.reduce((sum, r) => sum + (r.total ? r.score / r.total : 0), 0) /
            attempted.length) *
            100,
        )

  return {
    trackId,
    lessonsCompleted,
    lessonsTotal,
    lessonPercent: lessonsTotal ? Math.round((lessonsCompleted / lessonsTotal) * 100) : 0,
    quizzesAttempted: attempted.length,
    quizzesTotal: quizzes.length,
    averageScore,
  }
}

export default useTrackProgress
