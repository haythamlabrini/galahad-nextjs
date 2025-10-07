"use client";

import { useRef, useEffect } from "react";

interface BlogSearchProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export default function BlogSearch({
  searchQuery,
  onSearchChange,
}: BlogSearchProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // CMD+K or CTRL+K to focus search
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="relative mb-6 sm:mb-8">
      <div className="relative">
        <input
          ref={inputRef}
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search posts..."
          className="w-full rounded-lg border border-brand-light-border bg-brand-light-gray px-4 py-3 pl-11 pr-16 text-base text-brand-light-text placeholder-brand-light-text-secondary/60 transition-all focus:border-transparent focus:outline-none focus:ring-2 focus:ring-brand-purple dark:border-white/10 dark:bg-brand-charcoal/30 dark:text-brand-white dark:placeholder-brand-dark-gray/60 sm:pl-12"
          aria-label="Search blog posts"
        />
        <svg
          className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-brand-light-text-secondary/60 dark:text-brand-dark-gray/60 sm:left-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
        {/* Keyboard shortcut hint */}
        {!searchQuery && (
          <kbd className="absolute right-3 top-1/2 hidden -translate-y-1/2 items-center gap-1 rounded border border-brand-light-border bg-white px-2 py-1 text-xs font-medium text-brand-light-text-secondary/60 dark:border-white/10 dark:bg-brand-charcoal dark:text-brand-dark-gray/60 sm:inline-flex">
            <span className="text-xs">⌘</span>K
          </kbd>
        )}

        {searchQuery && (
          <button
            onClick={() => onSearchChange("")}
            className="absolute right-3 top-1/2 flex min-h-[44px] min-w-[44px] -translate-y-1/2 items-center justify-center rounded p-1 text-brand-light-text-secondary transition-colors hover:text-brand-purple focus:outline-none focus:ring-2 focus:ring-brand-purple dark:text-brand-dark-gray"
            aria-label="Clear search"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}
