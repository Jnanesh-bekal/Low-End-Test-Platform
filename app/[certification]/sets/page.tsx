"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { getCertificationById } from "@/lib/data/certifications";
import { SetType, TestSet } from "@/lib/types";
import { useUserState } from "@/lib/hooks/useUserState";

const FILTERS: { id: SetType; label: string }[] = [
  { id: "all", label: "All tests" },
  { id: "full", label: "Full mocks" },
  { id: "quiz", label: "Topic quizzes" },
  { id: "revision", label: "Revision" },
  { id: "realfeel", label: "Real-feel" },
];

function SetsContent() {
  const params = useParams<{ certification: string }>();
  const certId = params.certification;
  const cert = getCertificationById(certId);
  const { userState } = useUserState();

  const [sets, setSets] = useState<TestSet[]>([]);
  const [filter, setFilter] = useState<SetType>("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetch(`/data/${certId}.json`)
      .then((r) => r.json())
      .then((data) => {
        if (active) {
          setSets(data.sets ?? []);
          setLoading(false);
        }
      })
      .catch(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [certId]);

  if (!cert) {
    return (
      <main className="mx-auto max-w-[1040px] px-4 md:px-8 pt-28 pb-16">
        <p className="text-[var(--text-primary)]">Certification not found.</p>
        <Link href="/" className="mt-4 inline-block text-[#2563EB] hover:underline">
          Return to Cover Shelf
        </Link>
      </main>
    );
  }

  const filteredSets =
    filter === "all" ? sets : sets.filter((s) => s.type === filter);

  return (
    <main className="min-h-screen px-4 md:px-8 pt-[84px] md:pt-[108px] pb-16">
      <div className="mx-auto max-w-[1040px]">
        <div className="mb-8 flex flex-wrap items-start justify-between gap-6">
          <div>
            <Link
              href="/"
              className="mb-3 inline-flex items-center gap-1.5 text-[14px] font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              ← Back to Cover Shelf
            </Link>
            <h1 className="t-page-title text-[var(--text-primary)]">
              Select an examination set
            </h1>
            <p className="mt-2 text-[16px] text-[var(--text-secondary)]">
              {cert.series} — {cert.name} ·{" "}
              <span className="t-numeric">{cert.totalQuestions}</span> audited questions
            </p>
          </div>

          <Link
            href="/search"
            className="rounded-full border border-[var(--border)] bg-[var(--bg-surface)] px-5 py-2.5 text-[14px] font-medium text-[var(--text-primary)] hover:bg-[var(--surface-hover)]"
          >
            Search question pool
          </Link>
        </div>

        {/* Filter pills */}
        <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter test sets">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={`rounded-full px-4 py-2 text-[15px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                filter === f.id
                  ? "bg-[#161616] text-white"
                  : "border border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--surface-hover)]"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {loading ? (
          <p className="text-[15px] text-[var(--text-secondary)]">
            Loading examination sets...
          </p>
        ) : filteredSets.length === 0 ? (
          <p className="text-[15px] text-[var(--text-secondary)]">
            No sets match this filter. Try &ldquo;All tests&rdquo;.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredSets.map((setItem) => {
              const completed = userState.completedSets[setItem.id];
              return (
                <article
                  key={setItem.id}
                  className="flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--bg-surface)] p-6 shadow-sm"
                >
                  <div>
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <span className="rounded-full border border-[var(--border)] px-3 py-0.5 text-[12px] font-medium capitalize text-[var(--text-secondary)]">
                        {setItem.type === "realfeel" ? "Real-feel" : setItem.type}
                      </span>
                      {completed && (
                        <span className="t-numeric rounded-full bg-emerald-500/15 px-3 py-0.5 text-[12px] font-semibold text-emerald-700">
                          Completed · {completed.score}%
                        </span>
                      )}
                    </div>

                    <h2 className="t-card-title text-[var(--text-primary)]">
                      {setItem.name}
                    </h2>

                    <p className="t-numeric mt-2 text-[14px] text-[var(--text-secondary)]">
                      {setItem.questionCount} questions · {setItem.durationMinutes} minutes
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <Link
                      href={`/${cert.id}/test/${setItem.id}?mode=practice`}
                      className="rounded-full border border-[var(--border)] bg-[var(--bg-surface)] px-5 py-2 text-[14px] font-medium text-[var(--text-primary)] hover:bg-[var(--surface-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                    >
                      Practice mode
                    </Link>
                    <Link
                      href={`/${cert.id}/test/${setItem.id}`}
                      className="rounded-full bg-[#161616] px-5 py-2 text-[14px] font-medium text-white hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                    >
                      Begin test →
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}

export default function SetsPage() {
  return (
    <Suspense fallback={<div className="px-4 pt-28">Loading sets...</div>}>
      <SetsContent />
    </Suspense>
  );
}
