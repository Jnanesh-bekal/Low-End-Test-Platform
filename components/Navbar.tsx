"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { certifications } from "@/lib/data/certifications";
import { useUserState } from "@/lib/hooks/useUserState";

export function Navbar() {
  const { userState, setTheme, setTextSize, setSpacing } = useUserState();
  const [openDropdown, setOpenDropdown] = useState<"mocks" | "more" | "display" | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSub, setMobileSub] = useState<"mocks" | "more" | null>(null);
  const [showBookmarksModal, setShowBookmarksModal] = useState(false);
  const [showTeamModal, setShowTeamModal] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenDropdown(null);
        setMobileOpen(false);
        setShowBookmarksModal(false);
        setShowTeamModal(false);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const handleEnter = (key: "mocks" | "more") => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenDropdown(key);
  };

  const handleLeave = () => {
    closeTimer.current = setTimeout(() => {
      setOpenDropdown(null);
    }, 100);
  };

  return (
    <>
      <header ref={navRef} className="fixed inset-x-0 top-0 z-40 pointer-events-none">
        {/* Desktop Floating Glass Pill (>=768px) */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex pointer-events-auto mx-auto mt-5 h-14 max-w-[1040px] items-center justify-between rounded-full px-6 glass-nav"
        >
          <Link
            href="/"
            className="flex items-center gap-2.5 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
          >
            <span
              className="flex h-8 w-8 items-center justify-center rounded-md bg-[#E0AE42]"
              aria-hidden="true"
            >
              <span className="h-4 w-1 rounded-sm bg-[#161616]" />
            </span>
            <span className="t-wordmark text-[var(--text-primary)]">Goteshwarai</span>
          </Link>

          <div className="flex items-center gap-8 text-[14px] font-medium text-[var(--text-primary)]">
            <button
              type="button"
              onClick={() => {
                setOpenDropdown(null);
                setShowTeamModal(true);
              }}
              className="rounded-full px-1 py-1 transition-opacity hover:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
            >
              Team
            </button>

            <div
              className="relative"
              data-dropdown
              onMouseEnter={() => handleEnter("mocks")}
              onMouseLeave={handleLeave}
            >
              <button
                type="button"
                aria-expanded={openDropdown === "mocks"}
                aria-haspopup="true"
                onClick={() =>
                  setOpenDropdown(openDropdown === "mocks" ? null : "mocks")
                }
                className="flex items-center gap-1 rounded-full px-1 py-1 transition-opacity hover:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
              >
                <span>Mocks</span>
                <svg
                  className={`nav-chevron h-3.5 w-3.5 transition-transform duration-150 ${
                    openDropdown === "mocks" ? "rotate-180" : ""
                  }`}
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>

              {openDropdown === "mocks" && (
                <div
                  role="menu"
                  className="nav-dropdown absolute left-0 top-full mt-2 w-64 rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] p-2 shadow-[0_16px_36px_-6px_rgba(0,0,0,0.12)]"
                >
                  {certifications.map((c) => (
                    <Link
                      key={c.id}
                      href={`/${c.id}/sets`}
                      role="menuitem"
                      onClick={() => setOpenDropdown(null)}
                      className="block rounded-lg px-3 py-2 text-[14px] text-[var(--text-primary)] hover:bg-[var(--surface-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                    >
                      <span className="font-medium">{c.series}</span>
                      <span className="block text-[12px] text-[var(--text-secondary)]">
                        {c.name}
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div
              className="relative"
              data-dropdown
              onMouseEnter={() => handleEnter("more")}
              onMouseLeave={handleLeave}
            >
              <button
                type="button"
                aria-expanded={openDropdown === "more"}
                aria-haspopup="true"
                onClick={() =>
                  setOpenDropdown(openDropdown === "more" ? null : "more")
                }
                className="flex items-center gap-1 rounded-full px-1 py-1 transition-opacity hover:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
              >
                <span>More</span>
                <svg
                  className={`nav-chevron h-3.5 w-3.5 transition-transform duration-150 ${
                    openDropdown === "more" ? "rotate-180" : ""
                  }`}
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>

              {openDropdown === "more" && (
                <div
                  role="menu"
                  className="nav-dropdown absolute left-0 top-full mt-2 w-52 rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] p-2 shadow-[0_16px_36px_-6px_rgba(0,0,0,0.12)]"
                >
                  <Link
                    href="/search"
                    role="menuitem"
                    onClick={() => setOpenDropdown(null)}
                    className="block rounded-lg px-3 py-2 text-[14px] text-[var(--text-primary)] hover:bg-[var(--surface-hover)]"
                  >
                    Search question pool
                  </Link>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setOpenDropdown(null);
                      setShowBookmarksModal(true);
                    }}
                    className="w-full rounded-lg px-3 py-2 text-left text-[14px] text-[var(--text-primary)] hover:bg-[var(--surface-hover)]"
                  >
                    Saved bookmarks ({userState.bookmarks.length})
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => setOpenDropdown("display")}
                    className="w-full rounded-lg px-3 py-2 text-left text-[14px] text-[var(--text-primary)] hover:bg-[var(--surface-hover)]"
                  >
                    Display settings
                  </button>
                </div>
              )}

              {openDropdown === "display" && (
                <div className="absolute right-0 top-full mt-2 w-64 rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] p-4 shadow-[0_16px_36px_-6px_rgba(0,0,0,0.12)]">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-[13px] font-medium text-[var(--text-primary)]">
                      Display settings
                    </span>
                    <button
                      type="button"
                      onClick={() => setOpenDropdown(null)}
                      className="text-[12px] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    >
                      Close
                    </button>
                  </div>
                  <div className="space-y-3 text-[13px]">
                    <div>
                      <span className="mb-1.5 block text-[var(--text-secondary)]">
                        Theme
                      </span>
                      <div className="grid grid-cols-3 gap-1.5">
                        {(["paper", "sepia", "night"] as const).map((t) => (
                          <button
                            key={t}
                            type="button"
                            onClick={() => setTheme(t)}
                            className={`rounded-lg border px-2 py-1.5 capitalize ${
                              userState.theme === t
                                ? "border-[#161616] bg-[#161616] text-white"
                                : "border-[var(--border)] text-[var(--text-primary)] hover:bg-[var(--surface-hover)]"
                            }`}
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <span className="mb-1.5 block text-[var(--text-secondary)]">
                        Text size
                      </span>
                      <div className="grid grid-cols-3 gap-1.5">
                        {(
                          [
                            ["sm", "Small"],
                            ["md", "Medium"],
                            ["lg", "Large"],
                          ] as const
                        ).map(([val, lbl]) => (
                          <button
                            key={val}
                            type="button"
                            onClick={() => setTextSize(val)}
                            className={`rounded-lg border px-2 py-1.5 ${
                              userState.textSize === val
                                ? "border-[#161616] bg-[#161616] text-white"
                                : "border-[var(--border)] text-[var(--text-primary)] hover:bg-[var(--surface-hover)]"
                            }`}
                          >
                            {lbl}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <span className="mb-1.5 block text-[var(--text-secondary)]">
                        Line spacing
                      </span>
                      <div className="grid grid-cols-2 gap-1.5">
                        {(
                          [
                            ["normal", "Standard"],
                            ["relaxed", "Relaxed"],
                          ] as const
                        ).map(([val, lbl]) => (
                          <button
                            key={val}
                            type="button"
                            onClick={() => setSpacing(val)}
                            className={`rounded-lg border px-2 py-1.5 ${
                              userState.spacing === val
                                ? "border-[#161616] bg-[#161616] text-white"
                                : "border-[var(--border)] text-[var(--text-primary)] hover:bg-[var(--surface-hover)]"
                            }`}
                          >
                            {lbl}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          <Link
            href="/sorm/sets"
            className="rounded-full bg-[#161616] px-5 py-2.5 text-[14px] font-medium text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
          >
            Start preparing
          </Link>
        </nav>

        {/* Mobile Floating Glass Pill (<768px) */}
        <div className="md:hidden pointer-events-auto mx-4 mt-4">
          <nav
            aria-label="Mobile navigation"
            className="flex h-[52px] items-center justify-between rounded-full px-4 glass-nav"
          >
            <Link href="/" className="flex items-center gap-2">
              <span
                className="flex h-7 w-7 items-center justify-center rounded-md bg-[#E0AE42]"
                aria-hidden="true"
              >
                <span className="h-3.5 w-1 rounded-sm bg-[#161616]" />
              </span>
              <span className="font-[family-name:var(--font-wordmark)] text-[18px] font-medium leading-none text-[var(--text-primary)]">
                Goteshwarai
              </span>
            </Link>

            <div className="flex items-center gap-2">
              <Link
                href="/sorm/sets"
                className="rounded-full bg-[#161616] px-3.5 py-2 text-[13px] font-medium leading-4 text-white"
              >
                Start preparing
              </Link>
              <button
                type="button"
                aria-label="Open menu"
                aria-expanded={mobileOpen}
                aria-haspopup="true"
                aria-controls="mobile-menu-panel"
                onClick={() => setMobileOpen(!mobileOpen)}
                className="flex h-10 w-10 items-center justify-center rounded-full text-[var(--text-primary)] hover:bg-[var(--surface-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  {mobileOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
                  )}
                </svg>
              </button>
            </div>
          </nav>

          {mobileOpen && (
            <div
              id="mobile-menu-panel"
              className="nav-mobile-panel mt-2 rounded-2xl border border-[var(--border)] bg-[var(--bg-surface)] p-2 shadow-[0_16px_36px_-6px_rgba(0,0,0,0.12)]"
            >
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setShowTeamModal(true);
                }}
                className="flex min-h-[44px] w-full items-center rounded-xl px-3 text-[14px] font-medium text-[var(--text-primary)] hover:bg-[var(--surface-hover)]"
              >
                Team
              </button>

              <button
                type="button"
                onClick={() => setMobileSub(mobileSub === "mocks" ? null : "mocks")}
                className="flex min-h-[44px] w-full items-center justify-between rounded-xl px-3 text-[14px] font-medium text-[var(--text-primary)] hover:bg-[var(--surface-hover)]"
              >
                <span>Mocks</span>
                <span>{mobileSub === "mocks" ? "−" : "+"}</span>
              </button>
              {mobileSub === "mocks" && (
                <div className="pl-3">
                  {certifications.map((c) => (
                    <Link
                      key={c.id}
                      href={`/${c.id}/sets`}
                      onClick={() => setMobileOpen(false)}
                      className="flex min-h-[44px] items-center rounded-xl px-3 text-[14px] text-[var(--text-secondary)] hover:bg-[var(--surface-hover)]"
                    >
                      {c.series} — {c.name}
                    </Link>
                  ))}
                </div>
              )}

              <button
                type="button"
                onClick={() => setMobileSub(mobileSub === "more" ? null : "more")}
                className="flex min-h-[44px] w-full items-center justify-between rounded-xl px-3 text-[14px] font-medium text-[var(--text-primary)] hover:bg-[var(--surface-hover)]"
              >
                <span>More</span>
                <span>{mobileSub === "more" ? "−" : "+"}</span>
              </button>
              {mobileSub === "more" && (
                <div className="pl-3">
                  <Link
                    href="/search"
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-[44px] items-center rounded-xl px-3 text-[14px] text-[var(--text-secondary)] hover:bg-[var(--surface-hover)]"
                  >
                    Search question pool
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      setShowBookmarksModal(true);
                    }}
                    className="flex min-h-[44px] w-full items-center rounded-xl px-3 text-[14px] text-[var(--text-secondary)] hover:bg-[var(--surface-hover)]"
                  >
                    Saved bookmarks ({userState.bookmarks.length})
                  </button>
                  <div className="flex items-center gap-2 px-3 py-2">
                    {(["paper", "sepia", "night"] as const).map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setTheme(t)}
                        className={`rounded-lg border px-2.5 py-1 text-[12px] capitalize ${
                          userState.theme === t
                            ? "border-[#161616] bg-[#161616] text-white"
                            : "border-[var(--border)] text-[var(--text-primary)]"
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </header>

      {/* Bookmarks Quick Modal */}
      {showBookmarksModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#161616]/35 p-4 backdrop-blur-md"
          onClick={() => setShowBookmarksModal(false)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-[var(--border)] bg-[var(--bg-surface)] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <h2 className="t-card-title text-[var(--text-primary)]">
                Saved bookmarks ({userState.bookmarks.length})
              </h2>
              <button
                type="button"
                onClick={() => setShowBookmarksModal(false)}
                className="rounded-full bg-[#161616] px-4 py-1.5 text-[14px] font-medium text-white"
              >
                Close
              </button>
            </div>
            {userState.bookmarks.length === 0 ? (
              <p className="text-[14px] text-[var(--text-secondary)]">
                No bookmarked questions yet. Use the Bookmark button during any mock test to save questions for revision.
              </p>
            ) : (
              <div className="max-h-72 space-y-2 overflow-y-auto text-[14px]">
                {userState.bookmarks.map((bid) => (
                  <div
                    key={bid}
                    className="flex items-center justify-between rounded-lg border border-[var(--border)] px-3 py-2"
                  >
                    <span className="t-numeric text-[var(--text-primary)]">{bid}</span>
                    <Link
                      href={`/search?q=${encodeURIComponent(bid)}`}
                      onClick={() => setShowBookmarksModal(false)}
                      className="text-[13px] font-medium text-[#2563EB] hover:underline"
                    >
                      View in search
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Team Modal */}
      {showTeamModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#161616]/35 p-4 backdrop-blur-md"
          onClick={() => setShowTeamModal(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-[var(--border)] bg-[var(--bg-surface)] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="t-card-title mb-2 text-[var(--text-primary)]">
              Goteshwarai Editorial &amp; Audit
            </h2>
            <p className="mb-4 text-[15px] leading-relaxed text-[var(--text-secondary)]">
              Built for NISM certification candidates. All 4,305 questions across 10 modules are audited against current SEBI regulations, Finance Act 2026 rates, and NISM workbooks.
            </p>
            <button
              type="button"
              onClick={() => setShowTeamModal(false)}
              className="rounded-full bg-[#161616] px-5 py-2 text-[14px] font-medium text-white"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}
