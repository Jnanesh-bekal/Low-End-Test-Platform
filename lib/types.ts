export type ThemeMode = "paper" | "sepia" | "night";
export type TextSize = "sm" | "md" | "lg";
export type SpacingMode = "normal" | "relaxed";
export type SetType = "all" | "full" | "quiz" | "revision" | "realfeel";

export interface Certification {
  id: string;
  code: string;
  name: string;
  series: string;
  image: string;
  shelf: "top" | "bottom";
  position: number;
  description: string;
  totalQuestions: number;
  totalSets: number;
}

export interface TestSet {
  id: string;
  name: string;
  type: Exclude<SetType, "all">;
  questionCount: number;
  durationMinutes: number;
}

export interface Question {
  id: string;
  number: number;
  setId: string;
  certId: string;
  question: string;
  options: string[];
  correctAnswer: number;
  answerText: string;
  explanation: string;
}

export interface SearchQuestionItem {
  id: string;
  certId: string;
  certName: string;
  series: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface CompletedSetRecord {
  score: number;
  correct: number;
  wrong: number;
  unanswered: number;
  total: number;
  date: string;
}

export interface UserStorage {
  completedSets: Record<string, CompletedSetRecord>;
  bookmarks: string[];
  theme: ThemeMode;
  textSize: TextSize;
  spacing: SpacingMode;
}
