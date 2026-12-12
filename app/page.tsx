"use client";

import React, { useCallback, useRef, useState } from "react";
import { certifications } from "@/lib/data/certifications";
import { Certification } from "@/lib/types";
import { BookShelf } from "@/components/BookShelf";
import { BookModal } from "@/components/BookModal";

export default function HomePage() {
  const [selectedBook, setSelectedBook] = useState<Certification | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const handleSelectBook = useCallback(
    (book: Certification, triggerEl: HTMLButtonElement) => {
      lastTriggerRef.current = triggerEl;
      setSelectedBook(book);
    },
    []
  );

  const handleClose = useCallback(() => {
    setSelectedBook(null);
    setTimeout(() => {
      lastTriggerRef.current?.focus();
    }, 0);
  }, []);

  const handlePrev = useCallback(() => {
    setSelectedBook((curr) => {
      if (!curr) return null;
      const idx = certifications.findIndex((c) => c.id === curr.id);
      return certifications[(idx - 1 + certifications.length) % certifications.length];
    });
  }, []);

  const handleNext = useCallback(() => {
    setSelectedBook((curr) => {
      if (!curr) return null;
      const idx = certifications.findIndex((c) => c.id === curr.id);
      return certifications[(idx + 1) % certifications.length];
    });
  }, []);

  return (
    <main className="studio-wall min-h-screen px-4 md:px-8 pt-[84px] md:pt-[96px] pb-16">
      <div className="mx-auto max-w-[1320px]">
        <div className="mx-auto max-w-[1040px] text-center">
          <h1 className="sr-only">Goteshwarai — NISM Cover Shelf</h1>
          <p className="t-intro mx-auto text-[var(--text-secondary)]">
            Ten NISM certification workbooks on two shelves. Pick one to open it.
          </p>
        </div>

        <BookShelf books={certifications} onSelectBook={handleSelectBook} />
      </div>

      <BookModal
        book={selectedBook}
        onClose={handleClose}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </main>
  );
}
