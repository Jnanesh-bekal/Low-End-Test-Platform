"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { Certification } from "@/lib/types";

interface BookModalProps {
  book: Certification | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function BookModal({ book, onClose, onPrev, onNext }: BookModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!book) return;
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft") onPrev();
      else if (e.key === "ArrowRight") onNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [book, onClose, onPrev, onNext]);

  if (!book) return null;

  const shelfLabel = `${
    book.shelf === "top" ? "Top shelf" : "Bottom shelf"
  }, position ${book.position}`;

  return (
    <div
      id="book-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-book-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#161616]/35 p-4 backdrop-blur-md transition-opacity duration-200"
    >
      <div
        id="book-modal-panel"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[358px] md:max-w-3xl rounded-2xl border border-[var(--border)] bg-[var(--bg-surface)] p-6 md:p-8 shadow-2xl"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-center">
          <div className="md:col-span-5 flex justify-center">
            <img
              id="modal-book-img"
              src={book.image}
              alt={`${book.series}, ${book.name}`}
              className="modal-book-img max-h-[210px] max-w-[160px] md:max-h-[380px] md:max-w-[300px] object-contain mix-blend-multiply"
            />
          </div>

          <div className="md:col-span-7 flex flex-col">
            <h2
              id="modal-book-title"
              className="font-[family-name:var(--font-question)] text-[26px] md:text-[32px] font-medium leading-[1.25] tracking-[-0.01em] text-[var(--text-primary)]"
            >
              {book.name}
            </h2>
            <p
              id="modal-book-series-sub"
              className="mt-1 text-[16px] text-[var(--text-secondary)]"
            >
              {book.series}
            </p>
            <p
              id="modal-book-desc"
              className="mt-4 text-[14px] md:text-[16px] leading-relaxed text-[var(--text-primary)]"
            >
              {book.description}
            </p>

            <dl className="mt-5 grid grid-cols-2 gap-y-2.5 gap-x-4 border-t border-[var(--border)] pt-4 text-[14px]">
              <div>
                <dt className="text-[var(--text-secondary)]">Series</dt>
                <dd className="font-medium text-[var(--text-primary)]">
                  {book.series}
                </dd>
              </div>
              <div>
                <dt className="text-[var(--text-secondary)]">Question bank</dt>
                <dd className="t-numeric font-medium text-[var(--text-primary)]">
                  {book.totalQuestions} questions ({book.totalSets} sets)
                </dd>
              </div>
              <div className="col-span-2">
                <dt className="text-[var(--text-secondary)]">Shelf and position</dt>
                <dd className="font-medium text-[var(--text-primary)]">
                  {shelfLabel}
                </dd>
              </div>
            </dl>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-5">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onPrev}
                  className="rounded-full border border-[var(--border)] bg-[var(--bg-surface)] px-4 md:px-6 py-2 text-[14px] font-medium text-[var(--text-primary)] hover:bg-[var(--surface-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
                >
                  Previous
                </button>
                <button
                  type="button"
                  onClick={onNext}
                  className="rounded-full border border-[var(--border)] bg-[var(--bg-surface)] px-4 md:px-6 py-2 text-[14px] font-medium text-[var(--text-primary)] hover:bg-[var(--surface-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
                >
                  Next
                </button>
              </div>

              <div className="flex items-center gap-2">
                <Link
                  href={`/${book.id}/sets`}
                  onClick={onClose}
                  className="rounded-full bg-[#161616] px-5 py-2 text-[14px] font-medium text-white hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
                >
                  Open mock sets →
                </Link>
                <button
                  ref={closeBtnRef}
                  id="modal-close-btn"
                  type="button"
                  onClick={onClose}
                  className="rounded-full border border-[var(--border)] px-4 py-2 text-[14px] font-medium text-[var(--text-primary)] hover:bg-[var(--surface-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
