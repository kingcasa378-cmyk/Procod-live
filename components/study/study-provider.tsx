'use client'

import { createContext, useCallback, useContext, useMemo, useReducer } from 'react'
import { DEFAULT_TRACK_ID, routes } from '@/lib/content'
import type { Lesson, Quiz } from '@/lib/content'

export interface QuizResult {
  quizId: string
  score: number
  total: number
  completedAt: number
}

export interface ActivityItem {
  id: string
  kind: 'lesson' | 'quiz'
  title: string
  href: string
  trackId: string
  levelId: string
  detail?: string
  at: number
}

interface StudyState {
  activeTrackId: string
  completedLessons: string[]
  quizResults: Record<string, QuizResult>
  activity: ActivityItem[]
}

type StudyAction =
  | { type: 'set-track'; trackId: string }
  | { type: 'toggle-lesson'; key: string }
  | { type: 'quiz-result'; result: QuizResult }
  | { type: 'activity'; item: ActivityItem }

const MAX_ACTIVITY = 12

function reducer(state: StudyState, action: StudyAction): StudyState {
  switch (action.type) {
    case 'set-track':
      return { ...state, activeTrackId: action.trackId }
    case 'toggle-lesson': {
      const done = state.completedLessons.includes(action.key)
      return {
        ...state,
        completedLessons: done
          ? state.completedLessons.filter((k) => k !== action.key)
          : [...state.completedLessons, action.key],
      }
    }
    case 'quiz-result': {
      const previous = state.quizResults[action.result.quizId]
      const best =
        previous && previous.score > action.result.score ? previous : action.result
      return {
        ...state,
        quizResults: { ...state.quizResults, [action.result.quizId]: best },
      }
    }
    case 'activity':
      return {
        ...state,
        activity: [
          action.item,
          ...state.activity.filter((a) => a.id !== action.item.id),
        ].slice(0, MAX_ACTIVITY),
      }
  }
}

const lessonKey = (lesson: Pick<Lesson, 'trackId' | 'slug'>) =>
  `${lesson.trackId}/${lesson.slug}`

interface StudyContextValue extends StudyState {
  setActiveTrack: (trackId: string) => void
  isLessonComplete: (lesson: Pick<Lesson, 'trackId' | 'slug'>) => boolean
  toggleLessonComplete: (lesson: Lesson) => void
  recordLessonView: (lesson: Lesson) => void
  recordQuizResult: (quiz: Quiz, score: number) => void
}

const StudyContext = createContext<StudyContextValue | null>(null)

export function StudyProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, {
    activeTrackId: DEFAULT_TRACK_ID,
    completedLessons: [],
    quizResults: {},
    activity: [],
  })

  const setActiveTrack = useCallback(
    (trackId: string) => dispatch({ type: 'set-track', trackId }),
    [],
  )

  const recordLessonView = useCallback((lesson: Lesson) => {
    dispatch({
      type: 'activity',
      item: {
        id: `lesson:${lessonKey(lesson)}`,
        kind: 'lesson',
        title: lesson.title,
        href: routes.lesson(lesson.trackId, lesson.slug),
        trackId: lesson.trackId,
        levelId: lesson.levelId,
        detail: 'Opened lesson',
        at: Date.now(),
      },
    })
  }, [])

  const toggleLessonComplete = useCallback((lesson: Lesson) => {
    dispatch({ type: 'toggle-lesson', key: lessonKey(lesson) })
  }, [])

  const recordQuizResult = useCallback((quiz: Quiz, score: number) => {
    const total = quiz.questions.length
    dispatch({
      type: 'quiz-result',
      result: { quizId: quiz.id, score, total, completedAt: Date.now() },
    })
    dispatch({
      type: 'activity',
      item: {
        id: `quiz:${quiz.id}`,
        kind: 'quiz',
        title: quiz.title,
        href: routes.quiz(quiz.id),
        trackId: quiz.trackId,
        levelId: quiz.levelId,
        detail: `Scored ${score} of ${total}`,
        at: Date.now(),
      },
    })
  }, [])

  const value = useMemo<StudyContextValue>(
    () => ({
      ...state,
      setActiveTrack,
      isLessonComplete: (lesson) => state.completedLessons.includes(lessonKey(lesson)),
      toggleLessonComplete,
      recordLessonView,
      recordQuizResult,
    }),
    [state, setActiveTrack, toggleLessonComplete, recordLessonView, recordQuizResult],
  )

  return <StudyContext.Provider value={value}>{children}</StudyContext.Provider>
}

export function useStudy() {
  const context = useContext(StudyContext)
  if (!context) throw new Error('useStudy must be used within StudyProvider')
  return context
}
