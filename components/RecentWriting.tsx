/**
 * RecentWriting
 * Displays a small list of recent posts and a link to all posts.
 * Extracted from `app/page.tsx` for modularity. All URLs come from routing or constants.
 */

import { getSortedPostsData } from "@/lib/posts";
import Link from "next/link";

export default function RecentWriting() {
  const posts = getSortedPostsData();
  const latestPosts = posts.slice(0, 3);

  return (
    <section className="mb-10 sm:mb-12">
      <h2 className="mb-4 text-xl font-semibold text-brand-light-text dark:text-brand-white sm:text-2xl">
        ✍️ Recent Writing
      </h2>
      <ul className="mb-4 list-none space-y-2 pl-0 sm:space-y-3">
        {latestPosts.map((post) => (
          <li
            key={post.id}
            className="relative pl-5 text-base leading-relaxed text-brand-light-text-secondary before:absolute before:left-0 before:text-brand-light-text-secondary before:content-['•'] dark:text-white/75 dark:before:text-brand-dark-gray sm:pl-6 sm:text-lg"
          >
            <Link
              href={`/blog/${post.tag}/${post.slug}`}
              className="rounded font-medium text-brand-purple no-underline transition-colors hover:text-red-600 hover:underline focus:outline-none focus:ring-2 focus:ring-brand-purple focus:ring-offset-2 focus:ring-offset-white dark:hover:text-red-400 dark:focus:ring-offset-brand-black"
            >
              {post.title}
            </Link>{" "}
            — {post.excerpt}
          </li>
        ))}
      </ul>
      <p className="mt-4 text-base sm:text-lg">
        <Link
          href="/blog"
          className="rounded font-medium text-brand-purple no-underline transition-colors hover:text-red-600 hover:underline focus:outline-none focus:ring-2 focus:ring-brand-purple focus:ring-offset-2 focus:ring-offset-white dark:hover:text-red-400 dark:focus:ring-offset-brand-black"
        >
          View all posts →
        </Link>
      </p>
    </section>
  );
}
