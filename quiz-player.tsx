'use client'

import { ArrowRight, CircleCheck, CircleX } from 'lucide-react'
import { useRef, useState } from 'react'
import { useStudy } from '@/components/providers/study-provider'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import type { Quiz } from '@/lib/content'
import { QuizOptionButton } from './quiz-option'
import { QuizSummary } from './quiz-summary'

export function QuizPlayer({ quiz, lessonHref }: { quiz: Quiz; lessonHref?: string }) {
  const { recordQuizResult } = useStudy()
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [finished, setFinished] = useState(false)
  const headingRef = useRef<HTMLHeadingElement>(null)

  const question = quiz.questions[index]
  const selected = answers[question.id]
  const answered = selected !== undefined
  const isCorrect = selected === question.correctOptionId
  const isLast = index === quiz.questions.length - 1
  const score = quiz.questions.filter((q) => answers[q.id] === q.correctOptionId).length

  function select(optionId: string) {
    if (answered) return
    setAnswers((prev) => ({ ...prev, [question.id]: optionId }))
  }

  function next() {
    if (isLast) {
      recordQuizResult(quiz, score)
      setFinished(true)
      return
    }
    setIndex((i) => i + 1)
    requestAnimationFrame(() => headingRef.current?.focus())
  }

  function restart() {
    setAnswers({})
    setIndex(0)
    setFinished(false)
  }

  if (finished) {
    return <QuizSummary quiz={quiz} answers={answers} score={score} onRetry={restart} lessonHref={lessonHref} />
  }

  return (
    <section aria-label="Quiz" className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <div className="flex justify-between text-sm text-muted-foreground">
          <span>
            Question {index + 1} of {quiz.questions.length}
          </span>
          <span className="tabular-nums">Score {score}</span>
        </div>
        <Progress
          value={((index + (answered ? 1 : 0)) / quiz.questions.length) * 100}
          aria-label="Quiz progress"
        />
      </div>

      <div className="flex flex-col gap-4 rounded-2xl border bg-card p-5">
        <h2 ref={headingRef} tabIndex={-1} className="text-lg font-semibold text-pretty outline-none">
          {question.prompt}
        </h2>
        <div role="group" aria-label="Answer options" className="flex flex-col gap-2">
          {question.options.map((option, optionIndex) => (
            <QuizOptionButton
              key={option.id}
              letter={String.fromCharCode(65 + optionIndex)}
              text={option.text}
              selected={selected === option.id}
              correct={option.id === question.correctOptionId}
              revealed={answered}
              onSelect={() => select(option.id)}
            />
          ))}
        </div>

        <div aria-live="polite">
          {answered && (
            <div
              className={`flex gap-3 rounded-xl p-4 ${isCorrect ? 'bg-success/10' : 'bg-destructive/10'}`}
            >
              {isCorrect ? (
                <CircleCheck className="mt-0.5 size-5 shrink-0 text-success" aria-hidden="true" />
              ) : (
                <CircleX className="mt-0.5 size-5 shrink-0 text-destructive" aria-hidden="true" />
              )}
              <div className="flex flex-col gap-1">
                <p className="font-semibold">{isCorrect ? 'Correct' : 'Not quite'}</p>
                <p className="text-sm leading-relaxed text-pretty">{question.explanation}</p>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="flex justify-end">
        <Button size="lg" onClick={next} disabled={!answered} className="w-full sm:w-auto">
          {isLast ? 'See results' : 'Next question'}
          <ArrowRight data-icon="inline-end" aria-hidden="true" />
        </Button>
      </div>
    </section>
  )
}
