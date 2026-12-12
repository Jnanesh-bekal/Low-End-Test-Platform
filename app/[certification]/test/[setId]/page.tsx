"use client";

import React, { Suspense, useCallback, useEffect, useState } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { Question, TestSet } from "@/lib/types";
import { useUserState } from "@/lib/hooks/useUserState";
import { QuestionCard } from "@/components/QuestionCard";

function formatTime(totalSeconds: number) {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function TestContent() {
  const params = useParams<{ certification: string; setId: string }>();
  const searchParams = useSearchParams();
  const router = useRouter();
  const { userState, toggleBookmark, saveCompletedSet } = useUserState();

  const certId = params.certification;
  const setId = params.setId;

  const [testSet, setTestSet] = useState<TestSet | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [practiceMode, setPracticeMode] = useState(
    searchParams.get("mode") === "practice"
  );
  const [visibleSolutions, setVisibleSolutions] = useState<Record<string, boolean>>({});
  const [timeRemaining, setTimeRemaining] = useState(7200);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetch(`/data/${certId}.json`)
      .then((r) => r.json())
      .then((data) => {
        if (!active) return;
        const foundSet = (data.sets as TestSet[]).find((s) => s.id === setId) ?? null;
        const qs = (data.questions as Question[]).filter((q) => q.setId === setId);
        setTestSet(foundSet);
        setQuestions(qs);
        if (foundSet) {
          setTimeRemaining(foundSet.durationMinutes * 60);
        }
        setLoading(false);
      })
      .catch(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [certId, setId]);

  const submitTestAnswers = useCallback(() => {
    if (questions.length === 0) return;
    let correct = 0;
    let wrong = 0;
    const reviewItems = questions.map((q) => {
      const selected = answers[q.id];
      const isCorrect = selected !== undefined && selected === q.correctAnswer;
      if (selected !== undefined) {
        if (isCorrect) correct += 1;
        else wrong += 1;
      }
      return {
        ...q,
        selectedAnswer: selected ?? null,
        isCorrect,
      };
    });
    const total = questions.length;
    const unanswered = Math.max(0, total - (correct + wrong));
    const percentage = total > 0 ? Math.round((correct / total) * 100) : 0;

    saveCompletedSet(setId, {
      score: percentage,
      correct,
      wrong,
      unanswered,
      total,
      date: new Date().toISOString(),
    });

    try {
      sessionStorage.setItem(
        `goteshwarai_results_${setId}`,
        JSON.stringify({
          setName: testSet?.name ?? setId,
          total,
          correct,
          wrong,
          unanswered,
          percentage,
          results: reviewItems,
        })
      );
    } catch {
      // ignore sessionStorage error
    }
    router.push(`/${certId}/results/${setId}`);
  }, [answers, certId, questions, router, saveCompletedSet, setId, testSet]);

  useEffect(() => {
    if (loading || questions.length === 0) return;
    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          submitTestAnswers();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [loading, questions.length, submitTestAnswers]);

  const handleExit = () => {
    if (window.confirm("Exit test? Your current answers will not be saved.")) {
      router.push(`/${certId}/sets`);
    }
  };

  const handleConfirmSubmit = () => {
    const answeredCount = Object.keys(answers).length;
    const unansweredCount = questions.length - answeredCount;
    if (
      window.confirm(
        `Submit test now?\nAnswered: ${answeredCount}\nUnanswered: ${unansweredCount}`
      )
    ) {
      submitTestAnswers();
    }
  };

  if (loading) {
    return (
      <main className="mx-auto max-w-[900px] px-4 pt-28 pb-16">
        <p className="text-[var(--text-secondary)]">Loading questions...</p>
      </main>
    );
  }

  if (questions.length === 0) {
    return (
      <main className="mx-auto max-w-[900px] px-4 pt-28 pb-16">
        <p className="text-[var(--text-primary)]">No questions found for this set.</p>
        <button
          type="button"
          onClick={() => router.push(`/${certId}/sets`)}
          className="mt-4 rounded-full bg-[#161616] px-5 py-2 text-[14px] text-white"
        >
          Back to sets
        </button>
      </main>
    );
  }

  const currentQ = questions[currentIdx];
  const progressPct = Math.round(((currentIdx + 1) / questions.length) * 100);

  return (
    <main className="min-h-screen px-4 md:px-8 pt-[84px] md:pt-[104px] pb-16">
      <div className="mx-auto max-w-[900px]">
        {/* Header bar */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border)] bg-[var(--bg-surface)] px-5 py-3.5">
          <div>
            <h1 className="font-[family-name:var(--font-question)] text-[18px] md:text-[20px] font-medium text-[var(--text-primary)]">
              {testSet?.name ?? setId}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setPracticeMode((p) => !p)}
              className={`rounded-full border px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
                practiceMode
                  ? "border-[#161616] bg-[#161616] text-white"
                  : "border-[var(--border)] text-[var(--text-primary)] hover:bg-[var(--surface-hover)]"
              }`}
            >
              {practiceMode ? "Practice mode" : "Exam mode"}
            </button>

            <span
              id="timer"
              className={`t-timer rounded-full border border-[var(--border)] px-3.5 py-1.5 ${
                timeRemaining < 300 ? "text-rose-600" : "text-[var(--text-primary)]"
              }`}
            >
              {formatTime(timeRemaining)}
            </span>

            <button
              type="button"
              onClick={handleExit}
              className="rounded-full border border-[var(--border)] px-3.5 py-1.5 text-[13px] font-medium text-[var(--text-secondary)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)]"
            >
              Exit test
            </button>
          </div>
        </div>

        {/* Progress bar */}
        <div className="mb-6 h-1.5 w-full overflow-hidden rounded-full bg-[var(--border)]">
          <div
            className="h-full bg-[#161616] transition-all duration-200"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        <QuestionCard
          question={currentQ}
          currentIndex={currentIdx}
          totalQuestions={questions.length}
          selectedAnswer={answers[currentQ.id]}
          practiceMode={practiceMode}
          solutionVisible={Boolean(visibleSolutions[currentQ.id])}
          isBookmarked={userState.bookmarks.includes(currentQ.id)}
          onSelectAnswer={(optIdx) => {
            setAnswers((prev) => ({ ...prev, [currentQ.id]: optIdx }));
            if (practiceMode) {
              setVisibleSolutions((prev) => ({ ...prev, [currentQ.id]: true }));
            }
          }}
          onToggleSolution={() =>
            setVisibleSolutions((prev) => ({ ...prev, [currentQ.id]: true }))
          }
          onToggleBookmark={() => toggleBookmark(currentQ.id)}
        />

        {/* Navigation footer */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            disabled={currentIdx === 0}
            onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
            className="rounded-full border border-[var(--border)] bg-[var(--bg-surface)] px-6 py-2.5 text-[15px] font-medium text-[var(--text-primary)] disabled:opacity-40 hover:bg-[var(--surface-hover)]"
          >
            Previous
          </button>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleConfirmSubmit}
              className="rounded-full border border-[var(--border)] bg-[var(--bg-surface)] px-5 py-2.5 text-[15px] font-medium text-[var(--text-primary)] hover:bg-[var(--surface-hover)]"
            >
              Submit paper
            </button>

            {currentIdx < questions.length - 1 ? (
              <button
                type="button"
                onClick={() =>
                  setCurrentIdx((i) => Math.min(questions.length - 1, i + 1))
                }
                className="rounded-full bg-[#161616] px-6 py-2.5 text-[15px] font-medium text-white hover:opacity-90"
              >
                Next
              </button>
            ) : (
              <button
                type="button"
                onClick={handleConfirmSubmit}
                className="rounded-full bg-[#161616] px-6 py-2.5 text-[15px] font-medium text-white hover:opacity-90"
              >
                Finish &amp; submit
              </button>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

export default function TestPage() {
  return (
    <Suspense fallback={<div className="px-4 pt-28">Loading test...</div>}>
      <TestContent />
    </Suspense>
  );
}
