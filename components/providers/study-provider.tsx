"use client";

import React, { createContext, useContext } from "react";

export interface StudyActivityItem {
  id: string;
  title?: string;
  type?: string;
  timestamp?: number;
  trackId?: string;
}

export interface StudyContextValue {
  completedLessons: string[];
  activities: StudyActivityItem[];
  xp: number;
  markLessonComplete: (lessonId: string) => void;
  recordActivity: (item: StudyActivityItem) => void;
}

const StudyContext = createContext<StudyContextValue>({
  completedLessons: [],
  activities: [],
  xp: 0,
  markLessonComplete: () => {},
  recordActivity: () => {},
});

export function StudyProvider({ children }: { children: React.ReactNode }) {
  return (
    <StudyContext.Provider
      value={{
        completedLessons: [],
        activities: [],
        xp: 0,
        markLessonComplete: () => {},
        recordActivity: () => {},
      }}
    >
      {children}
    </StudyContext.Provider>
  );
}

export function useStudy() {
  return useContext(StudyContext);
}

export default StudyProvider;
