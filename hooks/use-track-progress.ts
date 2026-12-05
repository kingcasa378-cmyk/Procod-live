"use client";

export function useTrackProgress(trackId?: string) {
  return {
    trackId,
    progress: 0,
    completedCount: 0,
    totalCount: 0,
    isCompleted: false,
  };
}

export default useTrackProgress;
