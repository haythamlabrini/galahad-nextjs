interface BlogSkeletonProps {
  count?: number;
}

export default function BlogSkeleton({ count = 6 }: BlogSkeletonProps) {
  return (
    <div
      className="flex flex-col gap-8"
      aria-label="Loading posts..."
      role="status"
    >
      {Array.from({ length: count }).map((_, i) => (
        <article
          key={i}
          className="border-brand-light-border border-b pb-6 last:border-b-0 sm:pb-8 dark:border-white/10"
        >
          {/* Title skeleton */}
          <div className="mb-3">
            <div className="animate-shimmer from-brand-light-gray to-brand-light-gray dark:from-brand-charcoal/30 dark:via-brand-charcoal/50 dark:to-brand-charcoal/30 h-7 w-3/4 rounded bg-gradient-to-r via-gray-200 bg-[length:1000px_100%] sm:h-8" />
          </div>

          {/* Metadata skeleton */}
          <div className="mb-4 flex items-center gap-3">
            <div className="animate-shimmer from-brand-light-gray to-brand-light-gray dark:from-brand-charcoal/30 dark:via-brand-charcoal/50 dark:to-brand-charcoal/30 h-4 w-20 rounded bg-gradient-to-r via-gray-200 bg-[length:1000px_100%]" />
            <div className="animate-shimmer from-brand-light-gray to-brand-light-gray dark:from-brand-charcoal/30 dark:via-brand-charcoal/50 dark:to-brand-charcoal/30 h-4 w-16 rounded bg-gradient-to-r via-gray-200 bg-[length:1000px_100%]" />
            <div className="animate-shimmer from-brand-light-gray to-brand-light-gray dark:from-brand-charcoal/30 dark:via-brand-charcoal/50 dark:to-brand-charcoal/30 h-4 w-16 rounded bg-gradient-to-r via-gray-200 bg-[length:1000px_100%]" />
          </div>

          {/* Excerpt skeleton */}
          <div className="mb-4 space-y-2">
            <div className="animate-shimmer from-brand-light-gray to-brand-light-gray dark:from-brand-charcoal/30 dark:via-brand-charcoal/50 dark:to-brand-charcoal/30 h-4 w-full rounded bg-gradient-to-r via-gray-200 bg-[length:1000px_100%]" />
            <div className="animate-shimmer from-brand-light-gray to-brand-light-gray dark:from-brand-charcoal/30 dark:via-brand-charcoal/50 dark:to-brand-charcoal/30 h-4 w-full rounded bg-gradient-to-r via-gray-200 bg-[length:1000px_100%]" />
            <div className="animate-shimmer from-brand-light-gray to-brand-light-gray dark:from-brand-charcoal/30 dark:via-brand-charcoal/50 dark:to-brand-charcoal/30 h-4 w-2/3 rounded bg-gradient-to-r via-gray-200 bg-[length:1000px_100%]" />
          </div>

          {/* Read more skeleton */}
          <div className="animate-shimmer from-brand-light-gray to-brand-light-gray dark:from-brand-charcoal/30 dark:via-brand-charcoal/50 dark:to-brand-charcoal/30 h-4 w-24 rounded bg-gradient-to-r via-gray-200 bg-[length:1000px_100%]" />
        </article>
      ))}
      <span className="sr-only">Loading posts...</span>
    </div>
  );
}
