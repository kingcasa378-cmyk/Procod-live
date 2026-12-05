"use client";

import React, { createContext, useContext } from "react";

export interface StudyContextValue {
  completedLessons?: string[];
  markLessonComplete?: (lessonId: string) => void;
  getLevel?: (xp?: number) => number;
  getTrack?: (trackId: string) => unknown;
  routes?: Record<string, string>;
}

const StudyContext = createContext<StudyContextValue>({
  completedLessons: [],
  markLessonComplete: () => {},
  getLevel: () => 1,
  getTrack: () => undefined,
  routes: {},
});

export function StudyProvider({ children }: { children: React.ReactNode }) {
  return (
    <StudyContext.Provider value={{}}>
      {children}
    </StudyContext.Provider>
  );
}

export function useStudy() {
  return useContext(StudyContext);
}

export default StudyProvider;
