import Link from "next/link";

interface PostCardProps {
  id: string;
  title: string;
  date: string;
  excerpt: string;
}

export default function PostCard({ id, title, date, excerpt }: PostCardProps) {
  return (
    <article className="border-brand-gray group rounded-lg border bg-brand-white p-6 transition-all duration-300 hover:border-brand-purple/30 hover:shadow-subtle">
      {/* Post title with brand typography */}
      <h3 className="mb-3">
        <Link
          href={`/blog/${id}`}
          className="font-heading text-xl font-bold text-brand-black no-underline transition-colors duration-200 hover:text-brand-purple group-hover:underline"
        >
          {title}
        </Link>
      </h3>

      {/* Post date with brand styling */}
      <time className="text-brand-gray mb-4 block text-sm font-medium">
        {date}
      </time>

      {/* Post excerpt */}
      <p className="mb-4 font-body leading-relaxed text-brand-charcoal">
        {excerpt}
      </p>

      {/* Read more link with brand styling */}
      <Link
        href={`/blog/${id}`}
        className="inline-flex items-center font-semibold text-brand-purple no-underline transition-colors duration-200 hover:text-red-600 group-hover:underline"
      >
        Read more →
      </Link>
    </article>
  );
}
