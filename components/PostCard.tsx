import Link from "next/link";

interface PostCardProps {
  id: string;
  title: string;
  date: string;
  excerpt: string;
}

export default function PostCard({ id, title, date, excerpt }: PostCardProps) {
  return (
    <article className="group border-brand-light-border hover:border-brand-purple/30 hover:shadow-subtle dark:bg-brand-charcoal rounded-lg border bg-white p-6 transition-all duration-300 dark:border-white/10">
      {/* Post title with brand typography */}
      <h3 className="mb-3">
        <Link
          href={`/blog/${id}`}
          className="font-heading text-brand-light-text hover:text-brand-purple dark:hover:text-brand-purple-dark text-xl font-bold no-underline transition-colors duration-200 group-hover:underline dark:text-white"
        >
          {title}
        </Link>
      </h3>

      {/* Post date with brand styling */}
      <time className="text-brand-light-text-secondary dark:text-brand-dark-gray mb-4 block text-sm font-medium">
        {date}
      </time>

      {/* Post excerpt */}
      <p className="font-body text-brand-light-text-secondary dark:text-brand-dark-gray mb-4 leading-relaxed">
        {excerpt}
      </p>

      {/* Read more link with brand styling */}
      <Link
        href={`/blog/${id}`}
        className="text-brand-purple hover:text-brand-purple-dark dark:text-brand-purple-dark dark:hover:text-brand-purple inline-flex items-center font-semibold no-underline transition-colors duration-200 group-hover:underline"
      >
        Read more →
      </Link>
    </article>
  );
}
