export interface Lesson {
  id: string;
  slug: string;
  title: string;
  levelId: string;
  levelLabel?: string;
  trackId?: string;
  summary?: string;
}

export interface Quiz {
  id: string;
  slug?: string;
  title: string;
  levelId?: string;
  trackId?: string;
  questionCount?: number;
}

export interface Track {
  id: string;
  slug: string;
  title: string;
  subject: string;
  curriculum: string;
  description: string;
  available?: boolean;
  lessons: Lesson[];
  quizzes?: Quiz[];
}

export const DEFAULT_TRACK_ID = "ug-ncdc-chemistry";

export const routes = {
  home: () => "/",
  dashboard: () => "/dashboard",
  tracks: () => "/tracks",
  explore: () => "/explore",
  progress: () => "/progress",
  track: (idOrSlug: string = DEFAULT_TRACK_ID) => `/tracks/${idOrSlug}`,
  lesson: (lessonIdOrSlug: string) => `/lessons/${lessonIdOrSlug}`,
  quiz: (quizIdOrSlug: string) => `/quizzes/${quizIdOrSlug}`,
};

export const tracks: Track[] = [
  {
    id: DEFAULT_TRACK_ID,
    slug: DEFAULT_TRACK_ID,
    title: "Lower Secondary Chemistry",
    subject: "Chemistry",
    curriculum: "Uganda NCDC Lower Secondary",
    description:
      "Core chemistry concepts, practical skills, and revision for Senior 1 to Senior 4.",
    available: true,
    lessons: [
      {
        id: "s1-matter-states",
        slug: "s1-matter-states",
        title: "States of Matter & Particle Theory",
        levelId: "s1",
        levelLabel: "Senior 1",
        trackId: DEFAULT_TRACK_ID,
        summary: "Solids, liquids, gases, changes of state, and diffusion.",
      },
      {
        id: "s2-atomic-structure",
        slug: "s2-atomic-structure",
        title: "Atoms, Elements & The Periodic Table",
        levelId: "s2",
        levelLabel: "Senior 2",
        trackId: DEFAULT_TRACK_ID,
        summary: "Subatomic particles, electronic configuration, and periodic trends.",
      },
      {
        id: "s3-mole-concept",
        slug: "s3-mole-concept",
        title: "The Mole Concept & Chemical Equations",
        levelId: "s3",
        levelLabel: "Senior 3",
        trackId: DEFAULT_TRACK_ID,
        summary: "Molar mass, reacting quantities, and balancing equations.",
      },
      {
        id: "s4-organic-chemistry",
        slug: "s4-organic-chemistry",
        title: "Introduction to Organic Chemistry",
        levelId: "s4",
        levelLabel: "Senior 4",
        trackId: DEFAULT_TRACK_ID,
        summary: "Hydrocarbons, homologous series, and everyday polymers.",
      },
    ],
    quizzes: [
      {
        id: "quiz-s1-matter",
        slug: "quiz-s1-matter",
        title: "States of Matter Quick Quiz",
        levelId: "s1",
        trackId: DEFAULT_TRACK_ID,
        questionCount: 5,
      },
      {
        id: "quiz-s2-atoms",
        slug: "quiz-s2-atoms",
        title: "Atoms & Periodic Table Check",
        levelId: "s2",
        trackId: DEFAULT_TRACK_ID,
        questionCount: 5,
      },
      {
        id: "quiz-s3-moles",
        slug: "quiz-s3-moles",
        title: "Mole Concept Practice",
        levelId: "s3",
        trackId: DEFAULT_TRACK_ID,
        questionCount: 5,
      },
      {
        id: "quiz-s4-organic",
        slug: "quiz-s4-organic",
        title: "Organic Chemistry Drill",
        levelId: "s4",
        trackId: DEFAULT_TRACK_ID,
        questionCount: 5,
      },
    ],
  },
];

export function isTrackAvailable(trackOrId?: Track | string | null): boolean {
  if (!trackOrId) return false;
  const track =
    typeof trackOrId === "string" ? getTrack(trackOrId) : trackOrId;
  return Boolean(track && track.available !== false);
}

export function getTrack(
  idOrSlug: string = DEFAULT_TRACK_ID
): Track | undefined {
  if (!tracks.length) return undefined;
  return (
    tracks.find((t) => t.id === idOrSlug || t.slug === idOrSlug) ?? tracks[0]
  );
}

export function getLessonsForTrack(
  trackId: string = DEFAULT_TRACK_ID
): Lesson[] {
  const track = getTrack(trackId);
  return Array.isArray(track?.lessons) ? track.lessons : [];
}

export function getLesson(
  idOrSlug: string,
  trackId: string = DEFAULT_TRACK_ID
): Lesson | undefined {
  const lessons = getLessonsForTrack(trackId);
  return (
    lessons.find((l) => l.id === idOrSlug || l.slug === idOrSlug) ?? lessons[0]
  );
}

export function getQuizzesForTrack(
  trackId: string = DEFAULT_TRACK_ID
): Quiz[] {
  const track = getTrack(trackId);
  if (!track) return [];
  if (Array.isArray(track.quizzes) && track.quizzes.length > 0) {
    return track.quizzes;
  }
  const lessons = Array.isArray(track.lessons) ? track.lessons : [];
  return lessons.map((lesson, idx) => ({
    id: `quiz-${lesson.id || idx + 1}`,
    slug: `quiz-${lesson.slug || idx + 1}`,
    title: `${lesson.title} Quiz`,
    levelId: lesson.levelId,
    trackId: track.id,
    questionCount: 5,
  }));
}

export function getQuiz(
  idOrSlug: string,
  trackId: string = DEFAULT_TRACK_ID
): Quiz | undefined {
  const quizzes = getQuizzesForTrack(trackId);
  return (
    quizzes.find((q) => q.id === idOrSlug || q.slug === idOrSlug) ?? quizzes[0]
  );
}

export function getCurriculum() {
  const allLessons = tracks.flatMap((t) =>
    Array.isArray(t.lessons) ? t.lessons : []
  );
  const allQuizzes = tracks.flatMap((t) => getQuizzesForTrack(t.id));
  return {
    tracks,
    defaultTrackId: DEFAULT_TRACK_ID,
    lessons: allLessons,
    quizzes: allQuizzes,
  };
}

export function getLevel(xpOrLevel: number = 0): number {
  const safeValue = Number.isFinite(xpOrLevel) ? xpOrLevel : 0;
  if (safeValue < 0) return 1;
  return Math.max(1, Math.floor(safeValue / 100) + 1);
}
