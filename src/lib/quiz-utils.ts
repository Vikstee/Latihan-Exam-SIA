import type { Question, TopicId } from "@/data/questions";

export type QuizMode = "practice" | "exam";

export type AppTab = "home" | "packages" | "study" | "quiz" | "results";

export interface DisplayOption {
  text: string;
  originalIdx: number;
}

export interface QuizQuestion extends Question {
  displayOptions: DisplayOption[];
}

export interface QuizSessionRecord {
  id: string;
  date: string;
  mode: QuizMode;
  label: string;
  correct: number;
  total: number;
  pct: number;
  durationSec: number;
}

export interface QuizHistory {
  completed: number;
  totalScore: number;
  totalPoints: number;
  wrongQuestions: string[];
  masteredQuestions: string[];
  completedTopics: TopicId[];
  recentSessions: QuizSessionRecord[];
}

export const DEFAULT_HISTORY: QuizHistory = {
  completed: 0,
  totalScore: 0,
  totalPoints: 0,
  wrongQuestions: [],
  masteredQuestions: [],
  completedTopics: [],
  recentSessions: [],
};

export function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Exact safe-shuffle rule from web-latihan-exam.vercel.app:
 * Does NOT shuffle choices if any option mentions "above", "below",
 * "all of the", "none of the", or if it's a True/False (<= 2 options) question.
 */
export function prepareQuizQuestion(
  question: Question,
  shouldShuffleOptions: boolean
): QuizQuestion {
  const hasOrderDependentOption =
    question.options.some((opt) =>
      /above|below|all of the|none of the/i.test(opt)
    ) || question.options.length <= 2;

  const indexed: DisplayOption[] = question.options.map((text, idx) => ({
    text,
    originalIdx: idx,
  }));

  return {
    ...question,
    displayOptions:
      !shouldShuffleOptions || hasOrderDependentOption
        ? indexed
        : shuffleArray(indexed),
  };
}

export function formatTime(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60)
    .toString()
    .padStart(2, "0");
  const secs = (safe % 60).toString().padStart(2, "0");
  return `${mins}:${secs}`;
}

export function optionLetter(index: number): string {
  return String.fromCharCode(65 + index);
}
