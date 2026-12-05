export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation?: string;
}

export interface Lesson {
  id: string;
  title: string;
  level: string;
  summary: string;
  durationMinutes?: number;
  content: string[];
  quiz?: QuizQuestion[];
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
}

export const DEFAULT_TRACK_ID = "ug-ncdc-chemistry";

export const routes = {
  home: "/",
  tracks: "/tracks",
  explore: "/explore",
  progress: () => "/progress",
  track: (idOrSlug: string) => `/tracks/${idOrSlug}`,
  lesson: (lessonId: string) => `/lessons/${lessonId}`,
  quiz: (lessonId: string) => `/quizzes/${lessonId}`,
};

export const tracks: Track[] = [
  {
    id: "ug-ncdc-chemistry",
    slug: "ug-ncdc-chemistry",
    title: "Lower Secondary Chemistry (S1–S4)",
    subject: "Chemistry",
    curriculum: "Uganda NCDC Lower Secondary Curriculum",
    description:
      "Core chemistry concepts, practical experiments, equations, and self-check quizzes aligned with NCDC competencies.",
    available: true,
    lessons: [
      {
        id: "s1-matter-states",
        title: "States of Matter & Particle Theory",
        level: "S1",
        summary: "Solids, liquids, gases, diffusion, and changes of state.",
        durationMinutes: 15,
        content: [
          "All matter is made of tiny particles in constant motion.",
          "Solids have fixed shape and volume; liquids take the shape of their container; gases expand to fill available space.",
          "Heating increases particle kinetic energy, driving melting, boiling, and evaporation.",
        ],
        quiz: [
          {
            id: "q1-matter",
            question: "Which state of matter has particles tightly packed in a fixed arrangement?",
            options: ["Solid", "Liquid", "Gas", "Plasma"],
            correctIndex: 0,
            explanation: "Particles in a solid are closely packed in a regular structure and vibrate in fixed positions.",
          },
        ],
      },
      {
        id: "s2-acids-bases",
        title: "Acids, Bases, Indicators & Salts",
        level: "S2",
        summary: "pH scale, litmus and methyl orange indicators, and neutralization.",
        durationMinutes: 20,
        content: [
          "Acids release hydrogen ions (H+) in aqueous solution and turn blue litmus red.",
          "Bases/alkalis neutralize acids to form a salt and water.",
        ],
        quiz: [
          {
            id: "q2-acids",
            question: "What do an acid and a base produce during neutralization?",
            options: ["Salt and water", "Oxygen and hydrogen", "Carbon dioxide only", "Alcohol and ester"],
            correctIndex: 0,
            explanation: "Neutralization between an acid and a base forms a salt and water.",
          },
        ],
      },
      {
        id: "s3-mole-stoichiometry",
        title: "The Mole Concept & Chemical Equations",
        level: "S3",
        summary: "Molar mass, reacting quantities, and balancing equations.",
        durationMinutes: 25,
        content: [
          "One mole contains Avogadro's constant (6.02 × 10²³) elementary entities.",
          "Balanced chemical equations show exact mole ratios of reactants and products.",
        ],
        quiz: [
          {
            id: "q3-mole",
            question: "Why must a chemical equation be balanced before stoichiometry calculations?",
            options: [
              "To obey conservation of mass and atom count",
              "To increase reaction temperature",
              "To remove state symbols",
              "To convert solids into gases",
            ],
            correctIndex: 0,
            explanation: "Matter is conserved in chemical reactions, so each element must have the same number of atoms on both sides.",
          },
        ],
      },
      {
        id: "s4-organic-rates",
        title: "Rates of Reaction & Introductory Organic Chemistry",
        level: "S4",
        summary: "Collision theory, catalysts, alkanes, and alkenes.",
        durationMinutes: 25,
        content: [
          "Reaction rate increases with higher temperature, concentration/pressure, surface area, or a suitable catalyst.",
          "Alkanes are saturated hydrocarbons (single C–C bonds); alkenes contain at least one C=C double bond.",
        ],
        quiz: [
          {
            id: "q4-rates",
            question: "Which factor speeds up a reaction without being permanently used up?",
            options: ["Catalyst", "Dilution", "Lowering temperature", "Removing reactants"],
            correctIndex: 0,
            explanation: "A catalyst provides an alternative reaction pathway with lower activation energy and remains chemically unchanged.",
          },
        ],
      },
    ],
  },
];

export const ALL_LESSONS: Lesson[] = tracks.flatMap((t) => t.lessons);

export function getTracks(): Track[] {
  return tracks;
}

export function getCurriculum(): Track[] {
  return tracks;
}

export function getTrack(idOrSlug?: string): Track {
  if (!idOrSlug) {
    return tracks.find((t) => t.id === DEFAULT_TRACK_ID) ?? tracks[0];
  }
  return (
    tracks.find((t) => t.id === idOrSlug || t.slug === idOrSlug) ??
    tracks.find((t) => t.id === DEFAULT_TRACK_ID) ??
    tracks[0]
  );
}

export function getTrackBySlug(slug: string): Track | undefined {
  return tracks.find((t) => t.slug === slug || t.id === slug);
}

export function isTrackAvailable(idOrSlug?: string): boolean {
  const track = getTrack(idOrSlug);
  return track ? track.available !== false : false;
}

export function getLessonsForTrack(idOrSlug?: string): Lesson[] {
  const track = getTrack(idOrSlug);
  return track ? track.lessons : [];
}

export function getQuizzesForTrack(idOrSlug?: string): QuizQuestion[] {
  return getLessonsForTrack(idOrSlug).flatMap((lesson) => lesson.quiz ?? []);
}

export function getAllLessons(): Lesson[] {
  return ALL_LESSONS;
}

export function getLessonById(id: string): Lesson | undefined {
  return ALL_LESSONS.find((lesson) => lesson.id === id);
}

export function getLevel(lessonOrId?: Lesson | string): string {
  if (!lessonOrId) return "S1";
  if (typeof lessonOrId === "string") {
    return getLessonById(lessonOrId)?.level ?? "S1";
  }
  return lessonOrId.level ?? "S1";
}

export function getQuiz(lessonOrId?: Lesson | string): QuizQuestion[] {
  if (!lessonOrId) {
    return getQuizzesForTrack(DEFAULT_TRACK_ID);
  }
  if (typeof lessonOrId === "string") {
    return getLessonById(lessonOrId)?.quiz ?? [];
  }
  return lessonOrId.quiz ?? [];
}

export function getContentStats() {
  return {
    trackCount: tracks.length,
    lessonCount: ALL_LESSONS.length,
    quizCount: ALL_LESSONS.reduce((sum, l) => sum + (l.quiz?.length ?? 0), 0),
  };
}
