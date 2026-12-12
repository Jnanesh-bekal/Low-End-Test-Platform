"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Question } from "@/lib/types";

interface ReviewItem extends Question {
  selectedAnswer: number | null;
  isCorrect: boolean;
}

interface StoredResults {
  setName: string;
  total: number;
  correct: number;
  wrong: number;
  unanswered: number;
  percentage: number;
  results: ReviewItem[];
}

const OPTION_LABELS = ["A", "B", "C", "D", "E", "F"];

function ResultsContent() {
  const params = useParams<{ certification: string; setId: string }>();
  const certId = params.certification;
  const setId = params.setId;

  const [data, setData] = useState<StoredResults | null>(null);
  const [filter, setFilter] = useState<"all" | "correct" | "incorrect" | "unanswered">("all");

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(`goteshwarai_results_${setId}`);
      if (raw) setData(JSON.parse(raw));
    } catch {
      // ignore
    }
  }, [setId]);

  if (!data) {
    return (
      <main className="mx-auto max-w-[900px] px-4 pt-28 pb-16">
        <p className="text-[var(--text-primary)]">No test results found for this session.</p>
        <Link
          href={`/${certId}/sets`}
          className="mt-4 inline-block rounded-full bg-[#161616] px-5 py-2 text-[14px] text-white"
        >
          Return to exam suite
        </Link>
      </main>
    );
  }

  const passed = data.percentage >= 60;
  const filtered = data.results.filter((r) => {
    if (filter === "correct") return r.isCorrect;
    if (filter === "incorrect") return r.selectedAnswer !== null && !r.isCorrect;
    if (filter === "unanswered") return r.selectedAnswer === null;
    return true;
  });

  return (
    <main className="min-h-screen px-4 md:px-8 pt-[84px] md:pt-[108px] pb-16">
      <div className="mx-auto max-w-[900px]">
        <div className="mb-8 rounded-2xl border border-[var(--border)] bg-[var(--bg-surface)] p-6 md:p-8 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-[14px] text-[var(--text-secondary)]">{data.setName}</p>
              <h1 className="t-page-title mt-1 text-[var(--text-primary)]">
                Score: <span className="t-numeric">{data.percentage}%</span>{" "}
                <span
                  className={`ml-2 inline-block rounded-full px-3 py-1 text-[14px] font-medium ${
                    passed
                      ? "bg-emerald-500/15 text-emerald-700"
                      : "bg-rose-500/15 text-rose-700"
                  }`}
                >
                  {passed ? "Passed (60% benchmark)" : "Below 60% benchmark"}
                </span>
              </h1>
            </div>

            <Link
              href={`/${certId}/sets`}
              className="rounded-full bg-[#161616] px-5 py-2.5 text-[14px] font-medium text-white hover:opacity-90"
            >
              Return to exam suite
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4 border-t border-[var(--border)] pt-5">
            <div>
              <span className="block text-[13px] text-[var(--text-secondary)]">Total</span>
              <span className="t-numeric text-[20px] font-semibold text-[var(--text-primary)]">
                {data.total}
              </span>
            </div>
            <div>
              <span className="block text-[13px] text-[var(--text-secondary)]">Correct</span>
              <span className="t-numeric text-[20px] font-semibold text-emerald-700">
                {data.correct}
              </span>
            </div>
            <div>
              <span className="block text-[13px] text-[var(--text-secondary)]">Incorrect</span>
              <span className="t-numeric text-[20px] font-semibold text-rose-700">
                {data.wrong}
              </span>
            </div>
            <div>
              <span className="block text-[13px] text-[var(--text-secondary)]">Unanswered</span>
              <span className="t-numeric text-[20px] font-semibold text-[var(--text-primary)]">
                {data.unanswered}
              </span>
            </div>
          </div>
        </div>

        {/* Review filters */}
        <div className="mb-6 flex flex-wrap gap-2">
          {(
            [
              ["all", "All"],
              ["correct", "Correct"],
              ["incorrect", "Incorrect"],
              ["unanswered", "Unanswered"],
            ] as const
          ).map(([val, lbl]) => (
            <button
              key={val}
              type="button"
              onClick={() => setFilter(val)}
              className={`rounded-full px-4 py-2 text-[14px] font-medium ${
                filter === val
                  ? "bg-[#161616] text-white"
                  : "border border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--surface-hover)]"
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>

        <div className="space-y-4">
          {filtered.map((item, idx) => (
            <article
              key={item.id}
              className="rounded-2xl border border-[var(--border)] bg-[var(--bg-surface)] p-6"
            >
              <div className="mb-2 flex items-center justify-between text-[13px]">
                <span className="t-numeric text-[var(--text-secondary)]">
                  Question #{idx + 1}
                </span>
                <span
                  className={`font-medium ${
                    item.selectedAnswer === null
                      ? "text-[var(--text-secondary)]"
                      : item.isCorrect
                      ? "text-emerald-700"
                      : "text-rose-700"
                  }`}
                >
                  {item.selectedAnswer === null
                    ? "Unanswered"
                    : item.isCorrect
                    ? "Correct"
                    : "Incorrect"}
                </span>
              </div>
              <p className="font-[family-name:var(--font-question)] text-[19px] text-[var(--text-primary)]">
                {item.question}
              </p>
              <p className="mt-3 text-[14px] text-[var(--text-primary)]">
                <strong>Correct answer:</strong> {OPTION_LABELS[item.correctAnswer]}.{" "}
                {item.options[item.correctAnswer]}
              </p>
              {item.selectedAnswer !== null && !item.isCorrect && (
                <p className="mt-1 text-[14px] text-rose-700">
                  <strong>Your answer:</strong> {OPTION_LABELS[item.selectedAnswer]}.{" "}
                  {item.options[item.selectedAnswer]}
                </p>
              )}
              {item.explanation && (
                <p className="t-explanation mt-3 text-[var(--text-secondary)]">
                  {item.explanation}
                </p>
              )}
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}

export default function ResultsPage() {
  return (
    <Suspense fallback={<div className="px-4 pt-28">Loading results...</div>}>
      <ResultsContent />
    </Suspense>
  );
}
