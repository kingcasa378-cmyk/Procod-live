import { BookOpen, CircleCheck, CircleX, RotateCcw } from 'lucide-react'
import Link from 'next/link'
import { useEffect, useRef } from 'react'
import { ProgressRing } from '@/components/progress/progress-ring'
import { Button, buttonVariants } from '@/components/ui/button'
import type { Quiz } from '@/lib/content'

function verdict(percent: number) {
  if (percent === 100) return 'Perfect score. Excellent work.'
  if (percent >= 80) return 'Great job. You have a strong grasp of this topic.'
  if (percent >= 50) return 'Good effort. Review the explanations below to improve.'
  return 'Keep practising. Revisit the lesson and try again.'
}

export function QuizSummary({
  quiz,
  answers,
  score,
  onRetry,
  lessonHref,
}: {
  quiz: Quiz
  answers: Record<string, string>
  score: number
  onRetry: () => void
  lessonHref?: string
}) {
  const total = quiz.questions.length
  const percent = Math.round((score / total) * 100)
  const headingRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => headingRef.current?.focus(), [])

  return (
    <section aria-labelledby="quiz-result" className="flex flex-col gap-6">
      <div className="flex flex-col items-center gap-3 rounded-2xl border bg-card p-6 text-center">
        <ProgressRing value={percent} size={96} strokeWidth={8} showLabel={false} />
        <h2 id="quiz-result" ref={headingRef} tabIndex={-1} className="text-2xl font-semibold outline-none">
          You scored {score} of {total}
        </h2>
        <p className="text-muted-foreground">
          {percent}% · {verdict(percent)}
        </p>
        <div className="flex w-full flex-col gap-2 pt-2 sm:w-auto sm:flex-row">
          <Button size="lg" onClick={onRetry}>
            <RotateCcw data-icon="inline-start" aria-hidden="true" />
            Try again
          </Button>
          {lessonHref && (
            <Link href={lessonHref} className={buttonVariants({ size: 'lg', variant: 'outline' })}>
              <BookOpen data-icon="inline-start" aria-hidden="true" />
              Review lesson
            </Link>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <h3 className="font-semibold">Answer review</h3>
        <ol className="flex flex-col gap-3">
          {quiz.questions.map((question, index) => {
            const chosen = question.options.find((o) => o.id === answers[question.id])
            const correct = question.options.find((o) => o.id === question.correctOptionId)
            const right = chosen?.id === correct?.id
            return (
              <li key={question.id} className="flex flex-col gap-2 rounded-xl border bg-card p-4">
                <p className="flex gap-2 font-medium text-pretty">
                  {right ? (
                    <CircleCheck className="mt-0.5 size-4 shrink-0 text-success" aria-label="Correct" />
                  ) : (
                    <CircleX className="mt-0.5 size-4 shrink-0 text-destructive" aria-label="Incorrect" />
                  )}
                  <span>
                    {index + 1}. {question.prompt}
                  </span>
                </p>
                <dl className="grid gap-1 pl-6 text-sm">
                  {!right && (
                    <div className="flex gap-1">
                      <dt className="text-muted-foreground">Your answer:</dt>
                      <dd className="text-destructive">{chosen?.text}</dd>
                    </div>
                  )}
                  <div className="flex gap-1">
                    <dt className="text-muted-foreground">Correct answer:</dt>
                    <dd className="font-medium text-success">{correct?.text}</dd>
                  </div>
                </dl>
                <p className="ml-6 rounded-lg bg-muted/70 p-3 text-sm leading-relaxed text-pretty">
                  {question.explanation}
                </p>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
