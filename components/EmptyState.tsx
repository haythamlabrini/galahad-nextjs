"use client";

interface EmptyStateProps {
  searchQuery?: string;
  selectedTag?: string | null;
  onClear: () => void;
}

const popularSearches = ["Next.js", "React", "TypeScript", "JavaScript"];

export default function EmptyState({
  searchQuery,
  selectedTag,
  onClear,
}: EmptyStateProps) {
  return (
    <div className="px-4 py-12 text-center sm:py-16">
      <div className="mb-5 sm:mb-6">
        <svg
          className="text-brand-light-text-secondary/20 dark:text-brand-dark-gray/20 mx-auto h-16 w-16 sm:h-20 sm:w-20"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
      </div>
      <h3 className="text-brand-light-text dark:text-brand-white mb-3 text-lg font-semibold sm:text-xl">
        No posts found
      </h3>
      <p className="text-brand-light-text-secondary mx-auto mb-6 max-w-md text-sm sm:text-base dark:text-white/75">
        {searchQuery && selectedTag ? (
          <>
            No posts match your search{" "}
            <span className="text-brand-purple font-medium">
              &quot;{searchQuery}&quot;
            </span>{" "}
            in the{" "}
            <span className="text-brand-purple font-medium uppercase">
              {selectedTag}
            </span>{" "}
            category.
          </>
        ) : searchQuery ? (
          <>
            No posts match your search{" "}
            <span className="text-brand-purple font-medium">
              &quot;{searchQuery}&quot;
            </span>
            .
          </>
        ) : selectedTag ? (
          <>
            No posts found in the{" "}
            <span className="text-brand-purple font-medium uppercase">
              {selectedTag}
            </span>{" "}
            category.
          </>
        ) : (
          "Try adjusting your filters or search query."
        )}
      </p>
      <button
        onClick={onClear}
        className="bg-brand-purple focus:ring-brand-purple dark:focus:ring-offset-brand-black inline-flex min-h-[44px] items-center gap-2 rounded-lg px-5 py-3 font-semibold text-white shadow-lg transition-all hover:scale-105 hover:bg-red-600 hover:shadow-xl focus:ring-2 focus:ring-offset-2 focus:ring-offset-white focus:outline-none sm:px-6 dark:hover:bg-red-700"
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
        Clear filters
      </button>

      {/* Search suggestions */}
      {searchQuery && (
        <div className="border-brand-light-border mt-8 border-t pt-8 dark:border-white/10">
          <p className="text-brand-light-text-secondary dark:text-brand-dark-gray mb-4 text-sm">
            Try searching for:
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {popularSearches.map((term) => (
              <button
                key={term}
                onClick={onClear}
                className="bg-brand-light-gray text-brand-light-text hover:text-brand-purple focus:ring-brand-purple dark:bg-brand-charcoal/30 dark:text-brand-white dark:hover:bg-brand-charcoal/50 dark:focus:ring-offset-brand-black min-h-[44px] rounded-full px-4 py-2 text-sm font-medium transition-all hover:bg-gray-200 focus:ring-2 focus:ring-offset-2 focus:ring-offset-white focus:outline-none"
              >
                {term}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
