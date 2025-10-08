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
      <h2 className="text-brand-light-text dark:text-brand-white mb-4 text-xl font-semibold sm:text-2xl">
        ✍️ Recent Writing
      </h2>
      <ul className="mb-4 list-none space-y-2 pl-0 sm:space-y-3">
        {latestPosts.map((post) => (
          <li
            key={post.id}
            className="text-brand-light-text-secondary before:text-brand-light-text-secondary dark:before:text-brand-dark-gray relative pl-5 text-base leading-relaxed before:absolute before:left-0 before:content-['•'] sm:pl-6 sm:text-lg dark:text-white/75"
          >
            <Link
              href={`/blog/${post.tag}/${post.slug}`}
              className="text-brand-purple focus:ring-brand-purple dark:focus:ring-offset-brand-black rounded font-medium no-underline transition-colors hover:text-red-600 hover:underline focus:ring-2 focus:ring-offset-2 focus:ring-offset-white focus:outline-none dark:hover:text-red-400"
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
          className="text-brand-purple focus:ring-brand-purple dark:focus:ring-offset-brand-black rounded font-medium no-underline transition-colors hover:text-red-600 hover:underline focus:ring-2 focus:ring-offset-2 focus:ring-offset-white focus:outline-none dark:hover:text-red-400"
        >
          View all posts →
        </Link>
      </p>
    </section>
  );
}
