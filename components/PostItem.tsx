import Link from "next/link";

interface PostItemProps {
  tag: string;
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  readingTime?: number | undefined;
}

export default function PostItem({
  tag,
  slug,
  title,
  date,
  excerpt,
  readingTime,
}: PostItemProps) {
  return (
    <article className="group -mx-4 -my-2 animate-slide-up rounded-lg border-b border-brand-light-border px-4 py-4 pb-6 transition-all duration-200 last:border-b-0 hover:-translate-y-1 hover:bg-brand-light-gray/50 hover:shadow-md dark:border-white/10 dark:hover:bg-brand-charcoal/20 sm:pb-8">
      {/* Post title with brand typography and hover effects */}
      <h2 className="mb-3 font-heading text-xl font-bold sm:text-2xl">
        <Link
          href={`/blog/${tag}/${slug}`}
          className="rounded text-brand-light-text no-underline transition-colors duration-200 hover:text-brand-purple hover:underline focus:outline-none focus:ring-2 focus:ring-brand-purple focus:ring-offset-2 focus:ring-offset-white dark:text-brand-white dark:hover:text-brand-purple dark:focus:ring-offset-brand-black"
        >
          {title}
        </Link>
      </h2>

      {/* Post metadata with tag badge */}
      <div className="mb-3 flex flex-wrap items-center gap-2 sm:mb-4 sm:gap-3">
        <time className="font-body text-sm font-medium text-brand-light-text-secondary dark:text-brand-dark-gray">
          {date}
        </time>
        {readingTime && (
          <>
            <span className="text-brand-light-text-secondary dark:text-brand-charcoal">
              •
            </span>
            <span className="font-body text-sm font-medium text-brand-light-text-secondary dark:text-brand-dark-gray">
              {readingTime} min read
            </span>
          </>
        )}
        <span className="text-brand-light-text-secondary dark:text-brand-charcoal">
          •
        </span>
        <Link
          href={`/blog/${tag}`}
          className="rounded bg-brand-light-gray px-2 py-0.5 text-xs font-semibold uppercase tracking-wide text-brand-purple no-underline transition-colors hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-purple focus:ring-offset-2 focus:ring-offset-white dark:bg-brand-charcoal/50 dark:hover:bg-brand-charcoal dark:focus:ring-offset-brand-black"
        >
          {tag}
        </Link>
      </div>

      {/* Post excerpt with brand typography */}
      <p className="mb-4 font-body text-base leading-relaxed text-brand-light-text-secondary dark:text-white/75">
        {excerpt}
      </p>

      {/* Read more link with brand styling */}
      <Link
        href={`/blog/${tag}/${slug}`}
        className="group inline-flex items-center rounded text-sm font-semibold text-brand-purple no-underline transition-all duration-200 hover:text-red-600 hover:underline focus:outline-none focus:ring-2 focus:ring-brand-purple focus:ring-offset-2 focus:ring-offset-white dark:hover:text-red-400 dark:focus:ring-offset-brand-black sm:text-base"
      >
        Read more →
      </Link>
    </article>
  );
}
