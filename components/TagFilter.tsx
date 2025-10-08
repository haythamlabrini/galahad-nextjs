"use client";

interface TagFilterProps {
  tags: string[];
  selectedTag: string | null;
  postCountByTag: Record<string, number>;
  onTagSelect: (tag: string | null) => void;
}

export default function TagFilter({
  tags,
  selectedTag,
  postCountByTag,
  onTagSelect,
}: TagFilterProps) {
  return (
    <div className="border-brand-light-border/50 dark:bg-brand-black/80 sticky top-[72px] z-40 -mx-4 mb-6 border-b bg-white/80 px-4 py-4 backdrop-blur-md sm:top-[80px] sm:-mx-6 sm:mb-8 sm:px-6 md:top-[88px] dark:border-white/5">
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => onTagSelect(null)}
          className={`focus:ring-brand-purple dark:focus:ring-offset-brand-black min-h-[44px] rounded-full px-3 py-2 text-sm font-semibold transition-all focus:ring-2 focus:ring-offset-2 focus:ring-offset-white focus:outline-none sm:px-4 ${
            selectedTag === null
              ? "bg-brand-purple text-white"
              : "bg-brand-light-gray text-brand-light-text-secondary hover:text-brand-light-text dark:bg-brand-charcoal/30 dark:text-brand-dark-gray dark:hover:bg-brand-charcoal/50 dark:hover:text-brand-white hover:bg-gray-200"
          }`}
          aria-label="Show all posts"
          aria-pressed={selectedTag === null}
        >
          All
          <span
            className={`ml-1.5 sm:ml-2 ${
              selectedTag === null
                ? "text-white/90"
                : "text-brand-light-text-secondary dark:text-brand-dark-gray"
            }`}
          >
            ({Object.values(postCountByTag).reduce((a, b) => a + b, 0)})
          </span>
        </button>
        {tags.map((tag) => (
          <button
            key={tag}
            onClick={() => onTagSelect(tag)}
            className={`focus:ring-brand-purple dark:focus:ring-offset-brand-black min-h-[44px] rounded-full px-3 py-2 text-sm font-semibold tracking-wide uppercase transition-all focus:ring-2 focus:ring-offset-2 focus:ring-offset-white focus:outline-none sm:px-4 ${
              selectedTag === tag
                ? "bg-brand-purple text-white"
                : "bg-brand-light-gray text-brand-light-text-secondary hover:text-brand-light-text dark:bg-brand-charcoal/30 dark:text-brand-dark-gray dark:hover:bg-brand-charcoal/50 dark:hover:text-brand-white hover:bg-gray-200"
            }`}
            aria-label={`Filter by ${tag}`}
            aria-pressed={selectedTag === tag}
          >
            {tag}
            <span
              className={`ml-1.5 sm:ml-2 ${
                selectedTag === tag
                  ? "text-white/90"
                  : "text-brand-light-text-secondary dark:text-brand-dark-gray"
              }`}
            >
              ({postCountByTag[tag] || 0})
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
