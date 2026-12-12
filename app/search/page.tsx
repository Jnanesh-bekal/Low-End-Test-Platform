"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { SearchQuestionItem } from "@/lib/types";

const OPTION_LABELS = ["A", "B", "C", "D", "E", "F"];

function SearchContent() {
  const searchParams = useSearchParams();
  const initialQ = searchParams.get("q") ?? "";

  const [pool, setPool] = useState<SearchQuestionItem[]>([]);
  const [input, setInput] = useState(initialQ);
  const [query, setQuery] = useState(initialQ);
  const [loading, setLoading] = useState(true);
  const [activeSolution, setActiveSolution] = useState<SearchQuestionItem | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/data/search-index.json")
      .then((r) => r.json())
      .then((data) => {
        if (active) {
          setPool(data);
          setLoading(false);
        }
      })
      .catch(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return pool
      .filter(
        (item) =>
          item.id.toLowerCase().includes(q) ||
          item.question.toLowerCase().includes(q) ||
          item.explanation.toLowerCase().includes(q) ||
          item.series.toLowerCase().includes(q) ||
          item.certName.toLowerCase().includes(q)
      )
      .slice(0, 60);
  }, [pool, query]);

  const handleSearch = (e?: React.FormEvent) => {
    e?.preventDefault();
    setQuery(input);
  };

  return (
    <main className="min-h-screen px-4 md:px-8 pt-[84px] md:pt-[108px] pb-16">
      <div className="mx-auto max-w-[960px]">
        <Link
          href="/"
          className="mb-3 inline-flex items-center gap-1.5 text-[14px] font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
        >
          ← Back to Cover Shelf
        </Link>
        <h1 className="t-page-title text-[var(--text-primary)]">
          Search question pool
        </h1>
        <p className="mt-2 text-[16px] text-[var(--text-secondary)]">
          Search across <span className="t-numeric">{pool.length || 4305}</span> audited NISM questions by keyword, regulation, or series.
        </p>

        <form onSubmit={handleSearch} className="mt-6 flex gap-3">
          <input
            type="search"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="e.g. SEBI ICDR, T+1 settlement, STT, VaR margin..."
            aria-label="Search questions"
            className="flex-1 rounded-full border border-[var(--border)] bg-[var(--bg-surface)] px-5 py-3 text-[16px] text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
          />
          <button
            type="submit"
            className="rounded-full bg-[#161616] px-6 py-3 text-[15px] font-medium text-white hover:opacity-90"
          >
            Search
          </button>
        </form>

        <div className="mt-8 space-y-4">
          {loading ? (
            <p className="text-[15px] text-[var(--text-secondary)]">
              Loading question pool...
            </p>
          ) : query.trim() === "" ? (
            <p className="text-[15px] text-[var(--text-secondary)]">
              Enter a keyword and press Enter to search.
            </p>
          ) : results.length === 0 ? (
            <p className="text-[15px] text-[var(--text-secondary)]">
              No matching questions found for &ldquo;{query}&rdquo;.
            </p>
          ) : (
            results.map((item) => (
              <article
                key={item.id}
                className="rounded-2xl border border-[var(--border)] bg-[var(--bg-surface)] p-6"
              >
                <div className="mb-2 flex items-center justify-between gap-2 text-[13px] text-[var(--text-secondary)]">
                  <span>
                    {item.series} — {item.certName}
                  </span>
                  <span className="t-numeric">{item.id}</span>
                </div>
                <p className="font-[family-name:var(--font-question)] text-[20px] text-[var(--text-primary)]">
                  {item.question}
                </p>
                <div className="mt-4">
                  <button
                    type="button"
                    onClick={() => setActiveSolution(item)}
                    className="rounded-full border border-[var(--border)] px-4 py-1.5 text-[14px] font-medium text-[var(--text-primary)] hover:bg-[var(--surface-hover)]"
                  >
                    Show solution
                  </button>
                </div>
              </article>
            ))
          )}
        </div>
      </div>

      {activeSolution && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveSolution(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#161616]/35 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-2xl border border-[var(--border)] bg-[var(--bg-surface)] p-6 md:p-8 shadow-2xl"
          >
            <p className="text-[13px] text-[var(--text-secondary)]">
              {activeSolution.series} — {activeSolution.certName}
            </p>
            <h2 className="t-card-title mt-1 text-[var(--text-primary)]">
              {activeSolution.question}
            </h2>
            <ul className="mt-4 space-y-2 text-[15px]">
              {activeSolution.options.map((opt, idx) => (
                <li
                  key={idx}
                  className={`rounded-lg border px-3.5 py-2 ${
                    idx === activeSolution.correctAnswer
                      ? "border-emerald-600 bg-emerald-500/10 font-medium text-[var(--text-primary)]"
                      : "border-[var(--border)] text-[var(--text-secondary)]"
                  }`}
                >
                  {OPTION_LABELS[idx]}. {opt}
                </li>
              ))}
            </ul>
            {activeSolution.explanation && (
              <p className="t-explanation mt-4 text-[var(--text-secondary)]">
                {activeSolution.explanation}
              </p>
            )}
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setActiveSolution(null)}
                className="rounded-full bg-[#161616] px-5 py-2 text-[14px] font-medium text-white"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="px-4 pt-28">Loading search...</div>}>
      <SearchContent />
    </Suspense>
  );
}
