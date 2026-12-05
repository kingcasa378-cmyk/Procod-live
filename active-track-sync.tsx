'use client'

import { useEffect } from 'react'
import { useStudy } from './study-provider'

/** Keeps the header switcher in sync with the track the learner is viewing. */
export function ActiveTrackSync({ trackId }: { trackId: string }) {
  const { activeTrackId, setActiveTrack } = useStudy()
  useEffect(() => {
    if (activeTrackId !== trackId) setActiveTrack(trackId)
  }, [trackId, activeTrackId, setActiveTrack])
  return null
}
