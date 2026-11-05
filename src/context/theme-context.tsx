"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { Theme, ThemeContextValue } from "@/types/theme.types";

const THEME_STORAGE_KEY = "barbosa-theme";
const THEME_COOKIE_NAME = "barbosa-theme";
const DEFAULT_THEME: Theme = "dark";

export const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

function setCookie(name: string, value: string, days = 365) {
  if (typeof document === "undefined") return;
  const expires = new Date(Date.now() + days * 864e5).toUTCString();
  document.cookie = `${name}=${encodeURIComponent(value)}; expires=${expires}; path=/; SameSite=Lax`;
}

function getInitialTheme(): Theme {
  if (typeof window === "undefined") return DEFAULT_THEME;

  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === "light" || saved === "dark") return saved;

    const cookieMatch = document.cookie.match(
      new RegExp(`(?:^|;\\s*)${THEME_COOKIE_NAME}=([^;]+)`)
    );
    if (cookieMatch) {
      const cookieVal = decodeURIComponent(cookieMatch[1]);
      if (cookieVal === "light" || cookieVal === "dark") return cookieVal;
    }

    if (window.matchMedia("(prefers-color-scheme: light)").matches) {
      return "light";
    }
  } catch {
    // Ignore storage errors in restrictive environments
  }

  return DEFAULT_THEME;
}

function applyThemeToDocument(theme: Theme) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;

  if (theme === "dark") {
    root.classList.add("dark");
    root.classList.remove("light");
  } else {
    root.classList.add("light");
    root.classList.remove("dark");
  }

  root.style.colorScheme = theme;
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(DEFAULT_THEME);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const initial = getInitialTheme();
    setThemeState(initial);
    applyThemeToDocument(initial);
    setMounted(true);
  }, []);

  const setTheme = useCallback((nextTheme: Theme) => {
    setThemeState(nextTheme);
    applyThemeToDocument(nextTheme);

    try {
      localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
      setCookie(THEME_COOKIE_NAME, nextTheme);
    } catch {
      // Storage unavailable
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(theme === "dark" ? "light" : "dark");
  }, [theme, setTheme]);

  const value = useMemo(
    () => ({
      theme: mounted ? theme : DEFAULT_THEME,
      toggleTheme,
      setTheme,
    }),
    [theme, mounted, toggleTheme, setTheme]
  );

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}

