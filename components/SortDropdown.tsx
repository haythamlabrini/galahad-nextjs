"use client";

import type { SortOption } from "@/types";

interface SortDropdownProps {
  sortBy: SortOption;
  onSortChange: (option: SortOption) => void;
}

export type { SortOption };

const sortOptions: { value: SortOption; label: string }[] = [
  { value: "newest", label: "Newest First" },
  { value: "oldest", label: "Oldest First" },
  { value: "title-asc", label: "Title (A-Z)" },
  { value: "reading-time", label: "Reading Time" },
];

export default function SortDropdown({
  sortBy,
  onSortChange,
}: SortDropdownProps) {
  return (
    <div className="mb-6">
      <label htmlFor="sort-select" className="sr-only">
        Sort posts by
      </label>
      <div className="flex flex-wrap items-center gap-2 sm:gap-3">
        <span className="text-brand-light-text-secondary dark:text-brand-dark-gray text-sm font-medium">
          Sort by:
        </span>
        <select
          id="sort-select"
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value as SortOption)}
          className="border-brand-light-border bg-brand-light-gray text-brand-light-text focus:ring-brand-purple dark:bg-brand-charcoal/30 dark:text-brand-white dark:hover:bg-brand-charcoal/50 min-h-[44px] cursor-pointer rounded-lg border px-3 py-2 text-sm font-medium transition-all hover:bg-gray-200 focus:border-transparent focus:ring-2 focus:outline-none sm:px-4 dark:border-white/10"
        >
          {sortOptions.map((option) => (
            <option
              key={option.value}
              value={option.value}
              className="text-brand-light-text dark:bg-brand-charcoal dark:text-brand-white bg-white"
            >
              {option.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
