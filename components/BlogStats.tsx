"use client";

interface BlogStatsProps {
  totalPosts: number;
  filteredPosts: number;
  showFiltered?: boolean;
}

export default function BlogStats({
  totalPosts,
  filteredPosts,
  showFiltered = false,
}: BlogStatsProps) {
  return (
    <div className="text-brand-light-text-secondary dark:text-brand-dark-gray mb-6 flex flex-wrap items-center gap-1.5 text-sm sm:gap-2">
      {showFiltered ? (
        <>
          <span className="text-brand-light-text dark:text-brand-white font-medium">
            {filteredPosts}
          </span>
          <span>{filteredPosts === 1 ? "post" : "posts"} found</span>
          <span className="opacity-50">•</span>
          <span className="opacity-70">{totalPosts} total</span>
        </>
      ) : (
        <>
          <span className="text-brand-light-text dark:text-brand-white font-medium">
            {totalPosts}
          </span>
          <span>{totalPosts === 1 ? "post" : "posts"}</span>
        </>
      )}
    </div>
  );
}
