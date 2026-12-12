"use client";

import React from "react";
import { Question } from "@/lib/types";

interface QuestionCardProps {
  question: Question;
  currentIndex: number;
  totalQuestions: number;
  selectedAnswer: number | undefined;
  practiceMode: boolean;
  solutionVisible: boolean;
  isBookmarked: boolean;
  onSelectAnswer: (optionIdx: number) => void;
  onToggleSolution: () => void;
  onToggleBookmark: () => void;
}

const OPTION_LABELS = ["A", "B", "C", "D", "E", "F"];

export function QuestionCard({
  question,
  currentIndex,
  totalQuestions,
  selectedAnswer,
  practiceMode,
  solutionVisible,
  isBookmarked,
  onSelectAnswer,
  onToggleSolution,
  onToggleBookmark,
}: QuestionCardProps) {
  const showFeedback = practiceMode && (solutionVisible || selectedAnswer !== undefined);

  return (
    <article className="rounded-2xl border border-[var(--border)] bg-[var(--bg-surface)] p-6 md:p-10 shadow-sm">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="t-numeric text-[14px] font-medium text-[var(--text-secondary)]">
            Question {currentIndex + 1} of {totalQuestions}
          </span>
          <span className="rounded-full border border-[var(--border)] px-2.5 py-0.5 text-[12px] font-medium text-[var(--text-secondary)]">
            1 mark
          </span>
        </div>

        <button
          type="button"
          onClick={onToggleBookmark}
          aria-pressed={isBookmarked}
          className={`rounded-full border px-3.5 py-1.5 text-[13px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 ${
            isBookmarked
              ? "border-[#E0AE42] bg-[#E0AE42]/15 text-[var(--text-primary)]"
              : "border-[var(--border)] text-[var(--text-secondary)] hover:bg-[var(--surface-hover)]"
          }`}
        >
          {isBookmarked ? "Saved" : "Bookmark"}
        </button>
      </div>

      <h2 className="t-question mb-8 text-[var(--text-primary)]">
        {question.question}
      </h2>

      <div className="space-y-3" role="radiogroup" aria-label="Answer options">
        {question.options.map((opt, idx) => {
          const isSelected = selectedAnswer === idx;
          const isCorrect = question.correctAnswer === idx;

          let styleClass =
            "border-[var(--border)] bg-[var(--bg-surface)] hover:bg-[var(--surface-hover)]";
          if (showFeedback) {
            if (isCorrect) {
              styleClass = "border-emerald-600 bg-emerald-500/10";
            } else if (isSelected && !isCorrect) {
              styleClass = "border-rose-600 bg-rose-500/10";
            }
          } else if (isSelected) {
            styleClass = "border-[#161616] bg-[var(--surface-hover)] ring-1 ring-[#161616]";
          }

          return (
            <button
              key={idx}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => onSelectAnswer(idx)}
              className={`flex min-h-[52px] w-full items-start gap-4 rounded-xl border p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 ${styleClass}`}
            >
              <span
                className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-[14px] font-semibold ${
                  isSelected
                    ? "border-[#161616] bg-[#161616] text-white"
                    : "border-[var(--border)] text-[var(--text-secondary)]"
                }`}
              >
                {OPTION_LABELS[idx] ?? idx + 1}
              </span>
              <span className="t-option text-[var(--text-primary)]">{opt}</span>
            </button>
          );
        })}
      </div>

      {practiceMode && (
        <div className="mt-6">
          {!showFeedback && (
            <button
              type="button"
              onClick={onToggleSolution}
              className="rounded-full border border-[var(--border)] px-5 py-2 text-[14px] font-medium text-[var(--text-primary)] hover:bg-[var(--surface-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
            >
              Show solution
            </button>
          )}

          {showFeedback && (
            <div className="mt-4 rounded-xl border border-[var(--border)] bg-[var(--surface-hover)] p-5">
              <p className="mb-1.5 text-[14px] font-semibold text-[var(--text-primary)]">
                Correct answer: {OPTION_LABELS[question.correctAnswer]}.{" "}
                {question.options[question.correctAnswer]}
              </p>
              {question.explanation && (
                <p className="t-explanation text-[var(--text-secondary)]">
                  {question.explanation}
                </p>
              )}
            </div>
          )}
        </div>
      )}
    </article>
  );
}
