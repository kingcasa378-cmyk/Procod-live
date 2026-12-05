'use client'

import { ChevronDown } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { SubjectIcon } from '@/components/content/subject-icon'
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
import {
  curricula,
  getCurriculum,
  getTrack,
  getTracksByCurriculum,
  isTrackAvailable,
  routes,
} from '@/lib/content'
import { cn } from '@/lib/utils'

export function TrackSwitcher({ className }: { className?: string }) {
  const router = useRouter()
  const { activeTrackId, setActiveTrack } = useStudy()
  const activeTrack = getTrack(activeTrackId)
  const activeCurriculum = activeTrack ? getCurriculum(activeTrack.curriculumId) : undefined

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className={cn(
          'flex h-9 min-w-0 items-center gap-2 rounded-lg border bg-card px-2.5 text-left text-sm outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50',
          className,
        )}
        aria-label="Switch curriculum and subject"
      >
        {activeTrack && (
          <SubjectIcon subjectId={activeTrack.subjectId} className="size-4 shrink-0 text-primary" />
        )}
        <span className="min-w-0 truncate">
          <span className="font-medium">{activeTrack?.title ?? 'Choose a track'}</span>
          {activeCurriculum && (
            <span className="text-muted-foreground"> · {activeCurriculum.shortName}</span>
          )}
        </span>
        <ChevronDown className="ml-auto size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-72">
        {activeTrack && activeTrack.levels.length > 0 && (
          <>
            <DropdownMenuGroup>
              <DropdownMenuLabel>Jump to level</DropdownMenuLabel>
              <div className="grid grid-cols-4 gap-1 px-1 pb-1">
                {activeTrack.levels.map((level) => (
                  <DropdownMenuItem
                    key={level.id}
                    className="justify-center font-medium"
                    onClick={() => router.push(routes.level(activeTrack.id, level.id))}
                  >
                    {level.shortLabel}
                  </DropdownMenuItem>
                ))}
              </div>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
          </>
        )}
        {curricula.map((curriculum, index) => (
          <div key={curriculum.id}>
            {index > 0 && <DropdownMenuSeparator />}
            <DropdownMenuGroup>
              <DropdownMenuLabel>{curriculum.name}</DropdownMenuLabel>
              {getTracksByCurriculum(curriculum.id).map((track) => {
                const available = isTrackAvailable(track)
                return (
                  <DropdownMenuItem
                    key={track.id}
                    disabled={!available}
                    onClick={() => {
                      setActiveTrack(track.id)
                      router.push(routes.track(track.id))
                    }}
                  >
                    <SubjectIcon subjectId={track.subjectId} />
                    <span className="truncate">{track.title}</span>
                    {track.id === activeTrackId && (
                      <span className="ml-auto text-xs font-medium text-primary">Active</span>
                    )}
                    {!available && (
                      <span className="ml-auto text-xs text-muted-foreground">Soon</span>
                    )}
                  </DropdownMenuItem>
                )
              })}
            </DropdownMenuGroup>
          </div>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
