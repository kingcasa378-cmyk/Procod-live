export interface Curriculum {
  id: string;
  name: string;
  shortName: string;
}

export interface Level {
  id: string;
  label: string;
  shortLabel: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation?: string;
}

export interface Lesson {
  id: string;
  slug: string;
  title: string;
  trackId: string;
  levelId: string;
  summary: string;
  minutes: number;
  quizId?: string;
}

export interface Quiz {
  id: string;
  slug: string;
  title: string;
  trackId: string;
  levelId: string;
  questions: QuizQuestion[];
}

export interface Track {
  id: string;
  slug: string;
  title: string;
  subject: string;
  subjectId: string;
  curriculumId: string;
  description: string;
  available?: boolean;
  levels: Level[];
}

export const DEFAULT_TRACK_ID = "ug-ncdc-chemistry";

export const routes = {
  home: () => "/",
  dashboard: () => "/dashboard",
  tracks: () => "/tracks",
  explore: () => "/explore",
  progress: () => "/progress",
  track: (idOrSlug: string = DEFAULT_TRACK_ID) => `/tracks/${idOrSlug}`,
  lesson: (trackId: string, lessonSlug: string) =>
    `/tracks/${trackId}/lessons/${lessonSlug}`,
  quiz: (quizIdOrSlug: string) => `/quizzes/${quizIdOrSlug}`,
};

export const curricula: Curriculum[] = [
  {
    id: "ug-ncdc-lower-secondary",
    name: "Uganda NCDC Lower Secondary",
    shortName: "Uganda NCDC",
  },
];

const seniorLevels: Level[] = [
  { id: "s1", label: "Senior 1", shortLabel: "S1" },
  { id: "s2", label: "Senior 2", shortLabel: "S2" },
  { id: "s3", label: "Senior 3", shortLabel: "S3" },
  { id: "s4", label: "Senior 4", shortLabel: "S4" },
];

export const tracks: Track[] = [
  {
    id: DEFAULT_TRACK_ID,
    slug: DEFAULT_TRACK_ID,
    title: "Lower Secondary Chemistry",
    subject: "Chemistry",
    subjectId: "chemistry",
    curriculumId: "ug-ncdc-lower-secondary",
    description:
      "Core chemistry concepts, practical skills, and revision for Senior 1 to Senior 4.",
    available: true,
    levels: seniorLevels,
  },
];

export const lessons: Lesson[] = [
  {
    id: "s1-matter-states",
    slug: "s1-matter-states",
    title: "States of Matter & Particle Theory",
    trackId: DEFAULT_TRACK_ID,
    levelId: "s1",
    summary: "Solids, liquids, gases, changes of state, and diffusion.",
    minutes: 15,
    quizId: "quiz-s1-matter",
  },
  {
    id: "s2-atomic-structure",
    slug: "s2-atomic-structure",
    title: "Atoms, Elements & The Periodic Table",
    trackId: DEFAULT_TRACK_ID,
    levelId: "s2",
    summary: "Subatomic particles, electronic configuration, and periodic trends.",
    minutes: 20,
    quizId: "quiz-s2-atoms",
  },
  {
    id: "s3-mole-concept",
    slug: "s3-mole-concept",
    title: "The Mole Concept & Chemical Equations",
    trackId: DEFAULT_TRACK_ID,
    levelId: "s3",
    summary: "Molar mass, reacting quantities, and balancing equations.",
    minutes: 25,
    quizId: "quiz-s3-moles",
  },
  {
    id: "s4-organic-chemistry",
    slug: "s4-organic-chemistry",
    title: "Introduction to Organic Chemistry",
    trackId: DEFAULT_TRACK_ID,
    levelId: "s4",
    summary: "Hydrocarbons, homologous series, and everyday polymers.",
    minutes: 25,
    quizId: "quiz-s4-organic",
  },
];

export const quizzes: Quiz[] = [
  {
    id: "quiz-s1-matter",
    slug: "quiz-s1-matter",
    title: "States of Matter Quick Quiz",
    trackId: DEFAULT_TRACK_ID,
    levelId: "s1",
    questions: [
      {
        id: "q-s1-1",
        question:
          "Which state of matter has particles tightly packed in a fixed arrangement?",
        options: ["Solid", "Liquid", "Gas", "Plasma"],
        correctIndex: 0,
        explanation:
          "Particles in a solid are closely packed in a regular structure and vibrate about fixed positions.",
      },
      {
        id: "q-s1-2",
        question: "What is the change of state from liquid to gas at the surface called?",
        options: ["Condensation", "Evaporation", "Melting", "Freezing"],
        correctIndex: 1,
        explanation:
          "Evaporation happens at the surface of a liquid at temperatures below its boiling point.",
      },
      {
        id: "q-s1-3",
        question: "Diffusion is fastest in which state of matter?",
        options: ["Solid", "Liquid", "Gas", "It is the same in all states"],
        correctIndex: 2,
        explanation:
          "Gas particles move fastest and are far apart, so they spread out most quickly.",
      },
    ],
  },
  {
    id: "quiz-s2-atoms",
    slug: "quiz-s2-atoms",
    title: "Atoms & Periodic Table Check",
    trackId: DEFAULT_TRACK_ID,
    levelId: "s2",
    questions: [
      {
        id: "q-s2-1",
        question: "Which subatomic particle has a negative charge?",
        options: ["Proton", "Neutron", "Electron", "Nucleus"],
        correctIndex: 2,
        explanation: "Electrons carry a negative charge and orbit the nucleus.",
      },
      {
        id: "q-s2-2",
        question: "What is the electronic configuration of sodium (atomic number 11)?",
        options: ["2.8.1", "2.9", "2.8.2", "8.2.1"],
        correctIndex: 0,
        explanation: "Sodium's 11 electrons fill shells as 2, 8, then 1.",
      },
      {
        id: "q-s2-3",
        question: "Elements in the same group of the periodic table have the same number of…",
        options: ["Neutrons", "Outer-shell electrons", "Protons", "Shells"],
        correctIndex: 1,
        explanation:
          "Group number matches the number of electrons in the outermost shell, which drives similar chemical behaviour.",
      },
    ],
  },
  {
    id: "quiz-s3-moles",
    slug: "quiz-s3-moles",
    title: "Mole Concept Practice",
    trackId: DEFAULT_TRACK_ID,
    levelId: "s3",
    questions: [
      {
        id: "q-s3-1",
        question:
          "Why must a chemical equation be balanced before stoichiometry calculations?",
        options: [
          "To obey conservation of mass and atom count",
          "To increase reaction temperature",
          "To remove state symbols",
          "To convert solids into gases",
        ],
        correctIndex: 0,
        explanation:
          "Matter is conserved in chemical reactions, so each element must have the same number of atoms on both sides.",
      },
      {
        id: "q-s3-2",
        question: "What is the molar mass of water, H₂O? (H = 1, O = 16)",
        options: ["17 g/mol", "18 g/mol", "32 g/mol", "34 g/mol"],
        correctIndex: 1,
        explanation: "2 × 1 + 16 = 18 g/mol.",
      },
      {
        id: "q-s3-3",
        question: "How many particles are in one mole of a substance?",
        options: ["6.02 × 10²³", "1.6 × 10⁻¹⁹", "3.0 × 10⁸", "1000"],
        correctIndex: 0,
        explanation: "One mole contains Avogadro's constant, 6.02 × 10²³ particles.",
      },
    ],
  },
  {
    id: "quiz-s4-organic",
    slug: "quiz-s4-organic",
    title: "Organic Chemistry Drill",
    trackId: DEFAULT_TRACK_ID,
    levelId: "s4",
    questions: [
      {
        id: "q-s4-1",
        question: "Alkanes are described as saturated because they contain…",
        options: [
          "Only single carbon–carbon bonds",
          "At least one C=C double bond",
          "Oxygen atoms",
          "A benzene ring",
        ],
        correctIndex: 0,
        explanation: "Saturated hydrocarbons have only single C–C bonds.",
      },
      {
        id: "q-s4-2",
        question: "What is the general formula of the alkenes?",
        options: ["CₙH₂ₙ₊₂", "CₙH₂ₙ", "CₙH₂ₙ₋₂", "CₙH₂ₙ₊₁OH"],
        correctIndex: 1,
        explanation: "Alkenes such as ethene (C₂H₄) follow CₙH₂ₙ.",
      },
      {
        id: "q-s4-3",
        question: "Polythene is made by the polymerisation of which monomer?",
        options: ["Methane", "Ethanol", "Ethene", "Propane"],
        correctIndex: 2,
        explanation:
          "Many ethene molecules join through addition polymerisation to form polythene.",
      },
    ],
  },
];

export function getCurriculum(curriculumId?: string): Curriculum | undefined {
  if (!curriculumId) return curricula[0];
  return curricula.find((c) => c.id === curriculumId);
}

export function getTracksByCurriculum(curriculumId: string): Track[] {
  return tracks.filter((t) => t.curriculumId === curriculumId);
}

export function getTrack(idOrSlug: string = DEFAULT_TRACK_ID): Track | undefined {
  return tracks.find((t) => t.id === idOrSlug || t.slug === idOrSlug);
}

export function isTrackAvailable(trackOrId?: Track | string | null): boolean {
  if (!trackOrId) return false;
  const track = typeof trackOrId === "string" ? getTrack(trackOrId) : trackOrId;
  return Boolean(track && track.available !== false);
}

export function getLevel(track: Track | undefined, levelId: string): Level | undefined {
  return track?.levels.find((level) => level.id === levelId);
}

export function getLessonsForTrack(trackId: string = DEFAULT_TRACK_ID): Lesson[] {
  return lessons.filter((lesson) => lesson.trackId === trackId);
}

export function getLesson(trackId: string, slug: string): Lesson | undefined {
  return lessons.find(
    (lesson) => lesson.trackId === trackId && (lesson.slug === slug || lesson.id === slug),
  );
}

export function getQuizzesForTrack(trackId: string = DEFAULT_TRACK_ID): Quiz[] {
  return quizzes.filter((quiz) => quiz.trackId === trackId);
}

export function getQuiz(idOrSlug: string): Quiz | undefined {
  return quizzes.find((quiz) => quiz.id === idOrSlug || quiz.slug === idOrSlug);
}
