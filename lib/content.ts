export interface LessonItem {
  id: string;
  title: string;
  level: "S1" | "S2" | "S3" | "S4";
  summary: string;
  durationMinutes: number;
  content: string[];
  quiz: {
    question: string;
    options: string[];
    correctIndex: number;
  }[];
}

export interface TrackItem {
  slug: string;
  title: string;
  subject: string;
  curriculum: string;
  description: string;
  lessons: LessonItem[];
}

export const TRACKS: TrackItem[] = [
  {
    slug: "ug-ncdc-chemistry",
    title: "Lower Secondary Chemistry (S1–S4)",
    subject: "Chemistry",
    curriculum: "Uganda NCDC Lower Secondary Curriculum",
    description:
      "Core chemistry concepts, practical experiments, equations, and self-check quizzes aligned with NCDC competencies.",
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
            question: "Which state of matter has particles tightly packed in a fixed arrangement?",
            options: ["Solid", "Liquid", "Gas", "Plasma"],
            correctIndex: 0,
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
            question: "What do an acid and a base produce during neutralization?",
            options: ["Salt and water", "Oxygen and hydrogen", "Carbon dioxide only", "Alcohol and ester"],
            correctIndex: 0,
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
            question: "Why must a chemical equation be balanced before stoichiometry calculations?",
            options: [
              "To obey conservation of mass and atom count",
              "To increase reaction temperature",
              "To remove state symbols",
              "To convert solids into gases",
            ],
            correctIndex: 0,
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
            question: "Which factor speeds up a reaction without being permanently used up?",
            options: ["Catalyst", "Dilution", "Lowering temperature", "Removing reactants"],
            correctIndex: 0,
          },
        ],
      },
    ],
  },
];

export const ALL_LESSONS: LessonItem[] = TRACKS.flatMap((track) => track.lessons);

export function getTracks(): TrackItem[] {
  return TRACKS;
}

export function getTrackBySlug(slug: string): TrackItem | undefined {
  return TRACKS.find((track) => track.slug === slug);
}

export function getAllLessons(): LessonItem[] {
  return ALL_LESSONS;
}

export function getLessonById(id: string): LessonItem | undefined {
  return ALL_LESSONS.find((lesson) => lesson.id === id);
}

export function getContentStats() {
  return {
    trackCount: TRACKS.length,
    lessonCount: ALL_LESSONS.length,
    quizCount: ALL_LESSONS.reduce((sum, l) => sum + l.quiz.length, 0),
  };
}
