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
    <article className="group animate-slide-up border-brand-light-border hover:bg-brand-light-gray/50 dark:hover:bg-brand-charcoal/20 -mx-4 -my-2 rounded-lg border-b px-4 py-4 pb-6 transition-all duration-200 last:border-b-0 hover:-translate-y-1 hover:shadow-md sm:pb-8 dark:border-white/10">
      {/* Post title with brand typography and hover effects */}
      <h2 className="font-heading mb-3 text-xl font-bold sm:text-2xl">
        <Link
          href={`/blog/${tag}/${slug}`}
          className="text-brand-light-text hover:text-brand-purple focus:ring-brand-purple dark:text-brand-white dark:hover:text-brand-purple dark:focus:ring-offset-brand-black rounded no-underline transition-colors duration-200 hover:underline focus:ring-2 focus:ring-offset-2 focus:ring-offset-white focus:outline-none"
        >
          {title}
        </Link>
      </h2>

      {/* Post metadata with tag badge */}
      <div className="mb-3 flex flex-wrap items-center gap-2 sm:mb-4 sm:gap-3">
        <time className="font-body text-brand-light-text-secondary dark:text-brand-dark-gray text-sm font-medium">
          {date}
        </time>
        {readingTime && (
          <>
            <span className="text-brand-light-text-secondary dark:text-brand-charcoal">
              •
            </span>
            <span className="font-body text-brand-light-text-secondary dark:text-brand-dark-gray text-sm font-medium">
              {readingTime} min read
            </span>
          </>
        )}
        <span className="text-brand-light-text-secondary dark:text-brand-charcoal">
          •
        </span>
        <Link
          href={`/blog/${tag}`}
          className="bg-brand-light-gray text-brand-purple focus:ring-brand-purple dark:bg-brand-charcoal/50 dark:hover:bg-brand-charcoal dark:focus:ring-offset-brand-black rounded px-2 py-0.5 text-xs font-semibold tracking-wide uppercase no-underline transition-colors hover:bg-gray-200 focus:ring-2 focus:ring-offset-2 focus:ring-offset-white focus:outline-none"
        >
          {tag}
        </Link>
      </div>

      {/* Post excerpt with brand typography */}
      <p className="font-body text-brand-light-text-secondary mb-4 text-base leading-relaxed dark:text-white/75">
        {excerpt}
      </p>

      {/* Read more link with brand styling */}
      <Link
        href={`/blog/${tag}/${slug}`}
        className="group text-brand-purple focus:ring-brand-purple dark:focus:ring-offset-brand-black inline-flex items-center rounded text-sm font-semibold no-underline transition-all duration-200 hover:text-red-600 hover:underline focus:ring-2 focus:ring-offset-2 focus:ring-offset-white focus:outline-none sm:text-base dark:hover:text-red-400"
      >
        Read more →
      </Link>
    </article>
  );
}
