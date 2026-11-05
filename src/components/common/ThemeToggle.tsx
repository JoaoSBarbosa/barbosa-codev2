"use client";

import React, { useEffect, useState } from "react";
import { useTheme } from "@/hooks/use-theme";

export function ThemeToggle({ className }: { className?: string }) {
  const [mounted, setMounted] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={`theme-toggle-btn ${className || ""}`}
      aria-label={
        mounted
          ? isDark
            ? "Mudar para o tema claro"
            : "Mudar para o tema escuro"
          : "Alternar tema"
      }
      title={
        mounted
          ? isDark
            ? "Alternar para tema claro"
            : "Alternar para tema escuro"
          : "Alternar tema"
      }
    >
      <span className="theme-toggle-indicator" aria-hidden="true" />
      <span className="theme-toggle-label">
        {mounted ? (isDark ? "DARK" : "LIGHT") : "THEME"}
      </span>
    </button>
  );
}

