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
          className="border-b border-brand-light-border pb-6 last:border-b-0 dark:border-white/10 sm:pb-8"
        >
          {/* Title skeleton */}
          <div className="mb-3">
            <div className="h-7 w-3/4 animate-shimmer rounded bg-gradient-to-r from-brand-light-gray via-gray-200 to-brand-light-gray bg-[length:1000px_100%] dark:from-brand-charcoal/30 dark:via-brand-charcoal/50 dark:to-brand-charcoal/30 sm:h-8" />
          </div>

          {/* Metadata skeleton */}
          <div className="mb-4 flex items-center gap-3">
            <div className="h-4 w-20 animate-shimmer rounded bg-gradient-to-r from-brand-light-gray via-gray-200 to-brand-light-gray bg-[length:1000px_100%] dark:from-brand-charcoal/30 dark:via-brand-charcoal/50 dark:to-brand-charcoal/30" />
            <div className="h-4 w-16 animate-shimmer rounded bg-gradient-to-r from-brand-light-gray via-gray-200 to-brand-light-gray bg-[length:1000px_100%] dark:from-brand-charcoal/30 dark:via-brand-charcoal/50 dark:to-brand-charcoal/30" />
            <div className="h-4 w-16 animate-shimmer rounded bg-gradient-to-r from-brand-light-gray via-gray-200 to-brand-light-gray bg-[length:1000px_100%] dark:from-brand-charcoal/30 dark:via-brand-charcoal/50 dark:to-brand-charcoal/30" />
          </div>

          {/* Excerpt skeleton */}
          <div className="mb-4 space-y-2">
            <div className="h-4 w-full animate-shimmer rounded bg-gradient-to-r from-brand-light-gray via-gray-200 to-brand-light-gray bg-[length:1000px_100%] dark:from-brand-charcoal/30 dark:via-brand-charcoal/50 dark:to-brand-charcoal/30" />
            <div className="h-4 w-full animate-shimmer rounded bg-gradient-to-r from-brand-light-gray via-gray-200 to-brand-light-gray bg-[length:1000px_100%] dark:from-brand-charcoal/30 dark:via-brand-charcoal/50 dark:to-brand-charcoal/30" />
            <div className="h-4 w-2/3 animate-shimmer rounded bg-gradient-to-r from-brand-light-gray via-gray-200 to-brand-light-gray bg-[length:1000px_100%] dark:from-brand-charcoal/30 dark:via-brand-charcoal/50 dark:to-brand-charcoal/30" />
          </div>

          {/* Read more skeleton */}
          <div className="h-4 w-24 animate-shimmer rounded bg-gradient-to-r from-brand-light-gray via-gray-200 to-brand-light-gray bg-[length:1000px_100%] dark:from-brand-charcoal/30 dark:via-brand-charcoal/50 dark:to-brand-charcoal/30" />
        </article>
      ))}
      <span className="sr-only">Loading posts...</span>
    </div>
  );
}
