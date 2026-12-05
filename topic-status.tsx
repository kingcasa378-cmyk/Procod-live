'use client'

import { CircleCheck } from 'lucide-react'
import { useStudy } from '@/components/providers/study-provider'
import { Badge } from '@/components/ui/badge'

export function TopicStatus({ trackId, slug }: { trackId: string; slug: string }) {
  const { isLessonComplete } = useStudy()
  if (isLessonComplete({ trackId, slug })) {
    return (
      <Badge className="bg-success text-success-foreground">
        <CircleCheck aria-hidden="true" />
        Done
      </Badge>
    )
  }
  return <Badge variant="secondary">Start</Badge>
}
