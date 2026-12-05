import { CircleCheck, Lightbulb, PenLine, Target } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { LessonSection, PracticeQuestion, WorkedExample } from '@/lib/content'

function Block({
  id,
  icon: Icon,
  title,
  children,
}: {
  id: string
  icon: LucideIcon
  title: string
  children: React.ReactNode
}) {
  return (
    <section aria-labelledby={id} className="flex flex-col gap-4">
      <h2 id={id} className="flex items-center gap-2 text-lg font-semibold tracking-tight">
        <Icon className="size-5 text-primary" aria-hidden="true" />
        {title}
      </h2>
      {children}
    </section>
  )
}

export function Objectives({ items }: { items: string[] }) {
  return (
    <Block id="objectives" icon={Target} title="Learning objectives">
      <div className="rounded-xl border bg-card p-4">
        <p className="mb-3 text-sm text-muted-foreground">By the end of this lesson you should be able to:</p>
        <ul className="flex flex-col gap-2">
          {items.map((item) => (
            <li key={item} className="flex gap-2 text-pretty">
              <CircleCheck className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </Block>
  )
}

export function LessonNotes({ sections }: { sections: LessonSection[] }) {
  return (
    <section aria-labelledby="notes" className="flex flex-col gap-6">
      <h2 id="notes" className="sr-only">
        Lesson notes
      </h2>
      {sections.map((section, index) => (
        <div key={section.heading} className="flex flex-col gap-3">
          <h3 className="flex items-baseline gap-2 text-lg font-semibold tracking-tight">
            <span className="font-mono text-sm text-primary tabular-nums">{String(index + 1).padStart(2, '0')}</span>
            {section.heading}
          </h3>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph} className="leading-relaxed text-pretty">
              {paragraph}
            </p>
          ))}
          {section.points && (
            <ul className="flex flex-col gap-2 rounded-xl bg-muted/60 p-4">
              {section.points.map((point) => (
                <li key={point} className="flex gap-2.5 leading-relaxed text-pretty">
                  <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </section>
  )
}

export function WorkedExamples({ examples }: { examples: WorkedExample[] }) {
  return (
    <Block id="worked-examples" icon={PenLine} title="Worked examples">
      <div className="flex flex-col gap-3">
        {examples.map((example, index) => (
          <div key={example.title} className="overflow-hidden rounded-xl border bg-card">
            <div className="border-b bg-secondary/50 px-4 py-3">
              <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                Example {index + 1}
              </p>
              <h3 className="font-semibold">{example.title}</h3>
            </div>
            <div className="flex flex-col gap-3 p-4">
              <p className="font-medium text-pretty">{example.problem}</p>
              <ol className="flex flex-col gap-2">
                {example.steps.map((step, stepIndex) => (
                  <li key={step} className="flex gap-3 text-pretty">
                    <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-medium tabular-nums">
                      {stepIndex + 1}
                    </span>
                    <span className="leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
              <p className="rounded-lg bg-success/10 p-3 text-sm font-medium text-pretty">
                <span className="text-success">Answer: </span>
                {example.answer}
              </p>
            </div>
          </div>
        ))}
      </div>
    </Block>
  )
}

export function PracticeQuestions({ questions }: { questions: PracticeQuestion[] }) {
  return (
    <Block id="practice" icon={PenLine} title="Practice questions">
      <p className="-mt-2 text-sm text-muted-foreground">Try each question first, then reveal the answer.</p>
      <ol className="flex flex-col gap-2">
        {questions.map((item, index) => (
          <li key={item.question}>
            <details className="group rounded-xl border bg-card">
              <summary className="flex cursor-pointer list-none gap-3 p-4 outline-none focus-visible:ring-3 focus-visible:ring-ring/50 [&::-webkit-details-marker]:hidden">
                <span className="font-mono text-sm text-primary tabular-nums">Q{index + 1}</span>
                <span className="flex-1 text-pretty">{item.question}</span>
                <span className="shrink-0 text-xs font-medium text-primary group-open:hidden">Show answer</span>
                <span className="hidden shrink-0 text-xs font-medium text-muted-foreground group-open:inline">
                  Hide
                </span>
              </summary>
              <p className="mx-4 mb-4 rounded-lg bg-muted/70 p-3 text-sm leading-relaxed text-pretty">{item.answer}</p>
            </details>
          </li>
        ))}
      </ol>
    </Block>
  )
}

export function KeyTakeaways({ items }: { items: string[] }) {
  return (
    <Block id="takeaways" icon={Lightbulb} title="Key takeaways">
      <ul className="flex flex-col gap-2 rounded-xl bg-accent/60 p-4">
        {items.map((item) => (
          <li key={item} className="flex gap-2 leading-relaxed text-pretty">
            <Lightbulb className="mt-1 size-4 shrink-0 text-accent-foreground" aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </Block>
  )
}
