"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const { theme, setTheme, systemTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  // Avoid hydration mismatch
  useEffect(() => {
    setMounted(true);

    // Check for reduced motion preference
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  // Keyboard shortcut: Cmd/Ctrl + Shift + L to cycle themes
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (
        (e.metaKey || e.ctrlKey) &&
        e.shiftKey &&
        e.key.toLowerCase() === "l"
      ) {
        e.preventDefault();

        // Cycle through: light → system → dark → light
        const currentTheme = theme || "system";
        if (currentTheme === "light") {
          setTheme("system");
        } else if (currentTheme === "system") {
          setTheme("dark");
        } else {
          setTheme("light");
        }
      }
    };

    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [theme, setTheme]);

  if (!mounted) {
    return (
      <div
        className="h-11 w-auto rounded-full bg-transparent"
        aria-hidden="true"
      />
    );
  }

  const currentTheme = theme || "system";
  const resolvedTheme = theme === "system" ? systemTheme : theme;
  const transitionClass = prefersReducedMotion
    ? ""
    : "transition-transform duration-300";

  return (
    <div
      className="bg-brand-light-gray/50 dark:bg-brand-charcoal/50 flex h-11 items-center gap-1 rounded-full p-1"
      role="group"
      aria-label="Theme selector"
    >
      {/* Light mode button */}
      <button
        onClick={() => setTheme("light")}
        className={`focus:ring-brand-purple dark:focus:ring-offset-brand-black flex h-9 items-center justify-center rounded-full px-3 text-xs font-medium transition-all duration-200 focus:ring-2 focus:ring-offset-2 focus:ring-offset-white focus:outline-none ${
          currentTheme === "light"
            ? "text-brand-light-text dark:bg-brand-charcoal bg-white shadow-sm dark:text-white"
            : "text-brand-light-text-secondary hover:text-brand-light-text dark:text-brand-dark-gray dark:hover:text-white"
        }`}
        aria-label="Light mode"
        aria-pressed={currentTheme === "light"}
      >
        <svg
          className={`h-4 w-4 ${transitionClass} ${currentTheme === "light" && !prefersReducedMotion ? "group-hover:rotate-90" : ""}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
          />
        </svg>
      </button>

      {/* System mode button */}
      <button
        onClick={() => setTheme("system")}
        className={`focus:ring-brand-purple dark:focus:ring-offset-brand-black flex h-9 items-center justify-center rounded-full px-3 text-xs font-medium transition-all duration-200 focus:ring-2 focus:ring-offset-2 focus:ring-offset-white focus:outline-none ${
          currentTheme === "system"
            ? "text-brand-light-text dark:bg-brand-charcoal bg-white shadow-sm dark:text-white"
            : "text-brand-light-text-secondary hover:text-brand-light-text dark:text-brand-dark-gray dark:hover:text-white"
        }`}
        aria-label={`System mode (currently ${resolvedTheme})`}
        aria-pressed={currentTheme === "system"}
      >
        <svg
          className="h-4 w-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
          />
        </svg>
      </button>

      {/* Dark mode button */}
      <button
        onClick={() => setTheme("dark")}
        className={`focus:ring-brand-purple dark:focus:ring-offset-brand-black flex h-9 items-center justify-center rounded-full px-3 text-xs font-medium transition-all duration-200 focus:ring-2 focus:ring-offset-2 focus:ring-offset-white focus:outline-none ${
          currentTheme === "dark"
            ? "text-brand-light-text dark:bg-brand-charcoal bg-white shadow-sm dark:text-white"
            : "text-brand-light-text-secondary hover:text-brand-light-text dark:text-brand-dark-gray dark:hover:text-white"
        }`}
        aria-label="Dark mode"
        aria-pressed={currentTheme === "dark"}
      >
        <svg
          className={`h-4 w-4 ${transitionClass} ${currentTheme === "dark" && !prefersReducedMotion ? "group-hover:-rotate-12" : ""}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
          />
        </svg>
      </button>

      {/* Screen reader announcement */}
      <div role="status" aria-live="polite" className="sr-only">
        Theme changed to {currentTheme} mode
        {currentTheme === "system" && ` (using ${resolvedTheme} theme)`}
      </div>
    </div>
  );
}
