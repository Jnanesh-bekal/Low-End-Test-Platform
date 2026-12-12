"use client";

import React from "react";
import { Certification } from "@/lib/types";

interface BookShelfProps {
  books: Certification[];
  onSelectBook: (book: Certification, triggerEl: HTMLButtonElement) => void;
}

export function BookShelf({ books, onSelectBook }: BookShelfProps) {
  const topShelf = books.filter((b) => b.shelf === "top");
  const bottomShelf = books.filter((b) => b.shelf === "bottom");

  const mobilePairs: Certification[][] = [];
  for (let i = 0; i < books.length; i += 2) {
    mobilePairs.push(books.slice(i, i + 2));
  }

  return (
    <>
      {/* Desktop & Tablet: 2 shelves x 5 books */}
      <div className="hidden md:flex flex-col items-center mt-[76px] gap-[120px]">
        {[topShelf, bottomShelf].map((row, rowIdx) => (
          <section key={rowIdx} className="w-fit max-w-full mx-auto">
            <div className="px-8 grid grid-cols-[repeat(5,minmax(0,180px))] gap-[clamp(20px,3.6vw,48px)] items-end">
              {row.map((book) => {
                const isWide = book.image.includes("eq-d-010278");
                return (
                  <button
                    key={book.id}
                    type="button"
                    data-book-id={book.id}
                    aria-label={`Open ${book.series}, ${book.name}`}
                    onClick={(e) => onSelectBook(book, e.currentTarget)}
                    className="book-slot w-full max-w-[180px] rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-4"
                  >
                    <img
                      src={book.image}
                      alt={`${book.series}, ${book.name}`}
                      className={
                        isWide
                          ? "h-[92%] w-auto max-w-none object-contain object-bottom"
                          : "h-full w-full object-contain object-bottom"
                      }
                    />
                  </button>
                );
              })}
            </div>
            <div className="shelf-ledge w-full rounded-sm" aria-hidden="true" />
          </section>
        ))}
      </div>

      {/* Mobile: 5 stacked shelves x 2 books */}
      <div className="md:hidden flex flex-col gap-12 mt-10">
        {mobilePairs.map((pair, idx) => (
          <section key={idx} className="w-full">
            <div className="flex justify-center gap-8 items-end">
              {pair.map((book) => {
                const isWide = book.image.includes("eq-d-010278");
                return (
                  <button
                    key={book.id}
                    type="button"
                    data-book-id={book.id}
                    aria-label={`Open ${book.series}, ${book.name}`}
                    onClick={(e) => onSelectBook(book, e.currentTarget)}
                    className="book-slot w-[116px] rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
                  >
                    <img
                      src={book.image}
                      alt={`${book.series}, ${book.name}`}
                      className={
                        isWide
                          ? "h-[92%] w-auto max-w-none object-contain object-bottom"
                          : "h-full w-full object-contain object-bottom"
                      }
                    />
                  </button>
                );
              })}
            </div>
            <div className="shelf-ledge w-full rounded-sm" aria-hidden="true" />
          </section>
        ))}
      </div>
    </>
  );
}
