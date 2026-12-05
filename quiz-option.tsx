import { CircleCheck, CircleX } from 'lucide-react'
import { cn } from '@/lib/utils'

export function QuizOptionButton({
  letter,
  text,
  selected,
  correct,
  revealed,
  onSelect,
}: {
  letter: string
  text: string
  selected: boolean
  correct: boolean
  revealed: boolean
  onSelect: () => void
}) {
  const state = !revealed ? 'idle' : correct ? 'correct' : selected ? 'wrong' : 'muted'
  const statusText = state === 'correct' ? ', correct answer' : state === 'wrong' ? ', your answer, incorrect' : ''

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-disabled={revealed}
      aria-pressed={selected}
      className={cn(
        'flex min-h-12 w-full items-center gap-3 rounded-xl border-2 p-3 text-left transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50',
        state === 'idle' && 'border-border hover:border-primary/50 hover:bg-secondary/50',
        state === 'correct' && 'border-success bg-success/10',
        state === 'wrong' && 'border-destructive bg-destructive/10',
        state === 'muted' && 'border-border opacity-60',
        revealed && 'cursor-default',
      )}
    >
      <span
        className={cn(
          'flex size-7 shrink-0 items-center justify-center rounded-full border text-sm font-semibold',
          state === 'correct' && 'border-success bg-success text-success-foreground',
          state === 'wrong' && 'border-destructive bg-destructive text-white',
        )}
        aria-hidden="true"
      >
        {state === 'correct' ? (
          <CircleCheck className="size-4" />
        ) : state === 'wrong' ? (
          <CircleX className="size-4" />
        ) : (
          letter
        )}
      </span>
      <span className="flex-1 text-pretty">
        <span className="sr-only">Option {letter}: </span>
        {text}
        <span className="sr-only">{statusText}</span>
      </span>
    </button>
  )
}
