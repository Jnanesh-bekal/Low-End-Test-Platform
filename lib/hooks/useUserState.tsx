"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import {
  CompletedSetRecord,
  SpacingMode,
  TextSize,
  ThemeMode,
  UserStorage,
} from "../types";

const STORAGE_KEY = "goteshwarai_user_state_v2";

const DEFAULT_STATE: UserStorage = {
  completedSets: {},
  bookmarks: [],
  theme: "paper",
  textSize: "md",
  spacing: "normal",
};

interface UserStateContextValue {
  userState: UserStorage;
  setTheme: (theme: ThemeMode) => void;
  setTextSize: (size: TextSize) => void;
  setSpacing: (spacing: SpacingMode) => void;
  toggleBookmark: (questionId: string) => void;
  saveCompletedSet: (setId: string, record: CompletedSetRecord) => void;
}

const UserStateContext = createContext<UserStateContextValue | null>(null);

export function UserStateProvider({ children }: { children: React.ReactNode }) {
  const [userState, setUserState] = useState<UserStorage>(DEFAULT_STATE);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<UserStorage>;
        setUserState({
          completedSets: parsed.completedSets ?? {},
          bookmarks: parsed.bookmarks ?? [],
          theme: parsed.theme ?? "paper",
          textSize: parsed.textSize ?? "md",
          spacing: parsed.spacing ?? "normal",
        });
      }
    } catch {
      // ignore storage errors
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    document.documentElement.setAttribute("data-theme", userState.theme);
    document.documentElement.setAttribute("data-text-size", userState.textSize);
    document.documentElement.setAttribute("data-spacing", userState.spacing);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(userState));
    } catch {
      // ignore storage errors
    }
  }, [userState, hydrated]);

  const setTheme = useCallback((theme: ThemeMode) => {
    setUserState((prev) => ({ ...prev, theme }));
  }, []);

  const setTextSize = useCallback((textSize: TextSize) => {
    setUserState((prev) => ({ ...prev, textSize }));
  }, []);

  const setSpacing = useCallback((spacing: SpacingMode) => {
    setUserState((prev) => ({ ...prev, spacing }));
  }, []);

  const toggleBookmark = useCallback((questionId: string) => {
    setUserState((prev) => {
      const exists = prev.bookmarks.includes(questionId);
      const bookmarks = exists
        ? prev.bookmarks.filter((id) => id !== questionId)
        : [...prev.bookmarks, questionId];
      return { ...prev, bookmarks };
    });
  }, []);

  const saveCompletedSet = useCallback(
    (setId: string, record: CompletedSetRecord) => {
      setUserState((prev) => ({
        ...prev,
        completedSets: {
          ...prev.completedSets,
          [setId]: record,
        },
      }));
    },
    []
  );

  return (
    <UserStateContext.Provider
      value={{
        userState,
        setTheme,
        setTextSize,
        setSpacing,
        toggleBookmark,
        saveCompletedSet,
      }}
    >
      {children}
    </UserStateContext.Provider>
  );
}

export function useUserState() {
  const ctx = useContext(UserStateContext);
  if (!ctx) {
    throw new Error("useUserState must be used within UserStateProvider");
  }
  return ctx;
}
