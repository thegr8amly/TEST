/**
 * Writing & Speaking tasks.
 * v1.1 (approved 2026-11-28):
 *  • Speaking in two parts — Part 1 read-aloud sentences (pronunciation / intelligibility),
 *    Part 2 timed open responses with automatic cut-off (the v1.0 tasks S1–S3).
 *  • Writing adapted to the level shown in Reading + Listening: three task sets ("bands").
 *    The v1.0 tasks W1/W2 are the "core" band, unchanged.
 */
export interface WritingTask {
  id: string;
  title: string;
  targetLevel: string;
  prompt: string;
  bullets?: string[];
  minWords: number;
  maxWords: number;
}
export interface SpeakingTask {
  id: string;
  title: string;
  targetLevel: string;
  prompt: string;
  bullets?: string[];
  prepSeconds: number;
  speakSeconds: number;
}
export interface ReadAloudItem {
  id: string;
  level: "A1" | "A2" | "B1" | "B2" | "C1" | "C2";
  sentence: string;
  prepSeconds: number;
  speakSeconds: number;
}

// ── Writing ─────────────────────────────────────────────────────────
export type WritingBand = "foundation" | "core" | "advanced";

/** Band assignment from the mean Reading/Listening score (INTER 0–100 scale). */
export const WRITING_BAND_RULE = { foundationMax: 40, coreMax: 60 } as const; // ≤40 foundation (A0–A2) · 41–60 core (B1–B2) · ≥61 advanced (C1–C2)

export const WRITING_SETS: Record<WritingBand, { label: string; levelRange: string; maxDemonstrable: string; tasks: WritingTask[] }> = {
  foundation: {
    label: "Básico",
    levelRange: "A1–A2",
    maxDemonstrable: "B1",
    tasks: [
      {
        id: "WF1",
        title: "Message",
        targetLevel: "A1–A2",
        prompt: "You are starting a new English course. Write a message to your new classmates to introduce yourself.",
        bullets: ["Your name and where you live", "Your job or studies", "What you like to do in your free time"],
        minWords: 35,
        maxWords: 70,
      },
      {
        id: "WF2",
        title: "Short description",
        targetLevel: "A2",
        prompt: "Describe a normal day in your life from morning to night.",
        bullets: ["What you do in the morning", "Your work or studies", "What you do in the evening"],
        minWords: 60,
        maxWords: 100,
      },
    ],
  },
  core: {
    label: "Intermedio",
    levelRange: "B1–B2",
    maxDemonstrable: "C1",
    tasks: [
      {
        id: "W1",
        title: "Email",
        targetLevel: "A2–B1",
        prompt: "You can't attend an important meeting at work next week. Write an email to your supervisor.",
        bullets: ["Apologise and explain why you can't attend", "Suggest a different day or a solution", "Ask what you should do to prepare"],
        minWords: 60,
        maxWords: 120,
      },
      {
        id: "W2",
        title: "Opinion essay",
        targetLevel: "B1–C2",
        prompt:
          "\"Artificial intelligence will create more jobs than it destroys.\" To what extent do you agree or disagree? Give reasons and examples from your own experience or your country.",
        minWords: 150,
        maxWords: 250,
      },
    ],
  },
  advanced: {
    label: "Avanzado",
    levelRange: "C1–C2",
    maxDemonstrable: "C2",
    tasks: [
      {
        id: "WA1",
        title: "Formal proposal",
        targetLevel: "B2–C1",
        prompt:
          "Your organisation is considering allowing employees to work from home two days a week. Write a proposal to the board of directors.",
        bullets: ["Outline the potential benefits and risks", "Recommend how the policy should be implemented", "Explain how its success should be evaluated"],
        minWords: 150,
        maxWords: 220,
      },
      {
        id: "WA2",
        title: "Discursive essay",
        targetLevel: "C1–C2",
        prompt:
          "\"Protecting the environment is the responsibility of governments, not individuals.\" Discuss both views and give your own opinion, with reference to the Caribbean context.",
        minWords: 180,
        maxWords: 280,
      },
    ],
  },
};

/** All writing tasks across bands (for lookups). */
export const ALL_WRITING_TASKS: WritingTask[] = Object.values(WRITING_SETS).flatMap((s) => s.tasks);
/** @deprecated v1.0 name — the core band. */
export const WRITING_TASKS = WRITING_SETS.core.tasks;

export function writingBandFor(objectiveMean: number | null): WritingBand {
  if (objectiveMean === null) return "core";
  if (objectiveMean <= WRITING_BAND_RULE.foundationMax) return "foundation";
  if (objectiveMean <= WRITING_BAND_RULE.coreMax) return "core";
  return "advanced";
}

// ── Speaking ────────────────────────────────────────────────────────
/** Part 1 — read aloud. Graded by word-level intelligibility against the target sentence. */
export const READ_ALOUD: ReadAloudItem[] = [
  { id: "RA1", level: "A1", sentence: "My name is Laura and I work in a bank in the city.", prepSeconds: 5, speakSeconds: 12 },
  { id: "RA2", level: "A2", sentence: "We usually have lunch together on Fridays at a small restaurant near the office.", prepSeconds: 5, speakSeconds: 12 },
  { id: "RA3", level: "B1", sentence: "I'd like to change my appointment because I have an important meeting that afternoon.", prepSeconds: 6, speakSeconds: 14 },
  { id: "RA4", level: "B2", sentence: "Although the project was delayed by several weeks, the team managed to deliver it within the agreed budget.", prepSeconds: 6, speakSeconds: 15 },
  { id: "RA5", level: "C1", sentence: "Thorough preparation significantly increases the likelihood of reaching a mutually beneficial agreement in a negotiation.", prepSeconds: 7, speakSeconds: 16 },
  { id: "RA6", level: "C2", sentence: "Notwithstanding the committee's initial reservations, the proposal was ultimately endorsed with remarkable unanimity.", prepSeconds: 7, speakSeconds: 16 },
];

/** Part 2 — timed open responses (v1.0 tasks, unchanged). Recording stops automatically. */
export const SPEAKING_TASKS: SpeakingTask[] = [
  {
    id: "S1",
    title: "About you",
    targetLevel: "A1–A2",
    prompt: "Introduce yourself.",
    bullets: ["Your name and where you're from", "What you do (work or studies)", "Why you want to improve your English"],
    prepSeconds: 15,
    speakSeconds: 45,
  },
  {
    id: "S2",
    title: "Tell a story",
    targetLevel: "B1",
    prompt: "Describe a difficult situation you faced at work or in your studies.",
    bullets: ["What happened", "What you did", "What you learned from it"],
    prepSeconds: 25,
    speakSeconds: 75,
  },
  {
    id: "S3",
    title: "Give your opinion",
    targetLevel: "B2–C1",
    prompt:
      "Some people say that companies and government institutions should require all employees to speak English. Do you agree? Explain your position and consider the opposite view.",
    prepSeconds: 30,
    speakSeconds: 90,
  },
];

/** Academic rule (approved 2026-11-28, A9): one retry per speaking item after an interruption. */
export const SPEAKING_MAX_ATTEMPTS = 2;
