'use client'

import { useRouter } from 'next/navigation'
import { useStudy } from '@/components/providers/study-provider'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Progress } from '@/components/ui/progress'
import { useTrackProgress } from '@/hooks/use-track-progress'
import { getTrack, routes } from '@/lib/content'
import { ProgressRing } from '@/components/progress/progress-ring'

export function ProgressMenu() {
  const router = useRouter()
  const { activeTrackId } = useStudy()
  const track = getTrack(activeTrackId)
  const progress = useTrackProgress(activeTrackId)

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className="flex size-9 items-center justify-center rounded-full outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        aria-label={`Study progress: ${progress.lessonPercent}% of lessons complete`}
      >
        <ProgressRing value={progress.lessonPercent} size={36} />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-72">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Your progress · {track?.title}</DropdownMenuLabel>
        </DropdownMenuGroup>
        <div className="flex flex-col gap-3 px-2 py-2">
          <div className="flex flex-col gap-1.5">
            <div className="flex justify-between text-sm">
              <span>Lessons completed</span>
              <span className="font-medium tabular-nums">
                {progress.lessonsCompleted}/{progress.lessonsTotal}
              </span>
            </div>
            <Progress value={progress.lessonPercent} aria-label="Lessons completed" />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Stat label="Quizzes taken" value={`${progress.quizzesAttempted}/${progress.quizzesTotal}`} />
            <Stat
              label="Average score"
              value={progress.averageScore === null ? 'None yet' : `${progress.averageScore}%`}
            />
          </div>
        </div>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => router.push(routes.progress())}>
          View full progress
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md bg-muted px-2.5 py-2">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="text-sm font-semibold tabular-nums">{value}</p>
    </div>
  )
}
