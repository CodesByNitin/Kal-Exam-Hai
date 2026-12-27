"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";

type ThemeMode = "light" | "dark";

interface ThemeContextValue {
  theme: ThemeMode;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: "light",
  toggleTheme: () => {},
});

const THEME_KEY = "keh_theme";
let sharedThemeAudio: HTMLAudioElement | null = null;

function playThemeToggleSound() {
  if (typeof window === "undefined") return;
  try {
    if (!sharedThemeAudio) {
      sharedThemeAudio = new Audio("/theme-toggle.mp3");
      sharedThemeAudio.preload = "auto";
    }
    sharedThemeAudio.currentTime = 0;
    void sharedThemeAudio.play().catch(() => {
      // Ignore browser autoplay rejection if audio cannot start.
    });
  } catch {
    // Ignore audio API errors on unsupported devices.
  }
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<ThemeMode>("light");

  useEffect(() => {
    const isDark = document.documentElement.classList.contains("dark");
    setTheme(isDark ? "dark" : "light");
  }, []);

  const toggleTheme = useCallback(() => {
    playThemeToggleSound();
    setTheme((prev) => {
      const next: ThemeMode = prev === "dark" ? "light" : "dark";
      document.documentElement.classList.toggle("dark", next === "dark");
      try {
        window.localStorage.setItem(THEME_KEY, next);
      } catch {
        // Ignore private browsing storage errors.
      }
      return next;
    });
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
