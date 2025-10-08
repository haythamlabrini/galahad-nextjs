import { getSortedPostsData } from "@/lib/posts";
import PostItem from "@/components/PostItem";
import Link from "next/link";
import type { Metadata } from "next";
import {
  generateCollectionPageSchema,
  generateBreadcrumbSchema,
} from "@/lib/structured-data";
import { getBaseUrl } from "@/lib/env";

export async function generateStaticParams() {
  const posts = getSortedPostsData();
  const tags = Array.from(new Set(posts.map((post) => post.tag)));

  return tags.map((tag) => ({
    tag,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ tag: string }>;
}): Promise<Metadata> {
  const { tag } = await params;
  const capitalizedTag = tag.charAt(0).toUpperCase() + tag.slice(1);
  const baseUrl = getBaseUrl();

  return {
    title: `${capitalizedTag} Articles | Galahad Nextjs`,
    description: `Expert insights and tutorials on ${tag}. Browse all ${capitalizedTag} articles.`,
    alternates: {
      canonical: `${baseUrl}/blog/${tag}`,
    },
    openGraph: {
      title: `${capitalizedTag} Articles`,
      description: `Expert insights and tutorials on ${tag}`,
      type: "website",
      url: `${baseUrl}/blog/${tag}`,
    },
    twitter: {
      card: "summary_large_image",
      title: `${capitalizedTag} Articles`,
      description: `Expert insights and tutorials on ${tag}`,
    },
  };
}

export default async function TagArchive({
  params,
}: {
  params: Promise<{ tag: string }>;
}) {
  const { tag } = await params;
  const allPosts = getSortedPostsData();
  const tagPosts = allPosts.filter((post) => post.tag === tag);
  const capitalizedTag = tag.charAt(0).toUpperCase() + tag.slice(1);

  const baseUrl = getBaseUrl();

  // Collection Page schema
  const collectionPageSchema = generateCollectionPageSchema(
    tag,
    tagPosts,
    baseUrl
  );

  // Breadcrumb schema
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: baseUrl },
    { name: "Blog", url: `${baseUrl}/blog` },
    { name: capitalizedTag, url: `${baseUrl}/blog/${tag}` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(collectionPageSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <div>
        {/* Breadcrumb Navigation */}
        <nav className="text-brand-gray mb-6 text-sm" aria-label="Breadcrumb">
          <ol className="flex items-center gap-2">
            <li>
              <Link
                href="/"
                className="hover:text-brand-purple transition-colors"
              >
                Home
              </Link>
            </li>
            <li>/</li>
            <li>
              <Link
                href="/blog"
                className="hover:text-brand-purple transition-colors"
              >
                Blog
              </Link>
            </li>
            <li>/</li>
            <li aria-current="page" className="text-brand-white font-medium">
              {capitalizedTag}
            </li>
          </ol>
        </nav>

        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-brand-white mb-3 text-4xl font-extrabold">
            {capitalizedTag} Articles
          </h1>
          <p className="text-brand-gray text-lg">
            {tagPosts.length} {tagPosts.length === 1 ? "post" : "posts"} about{" "}
            {tag}
          </p>
        </div>

        {/* Posts List */}
        <div className="flex flex-col gap-8">
          {tagPosts.map((post) => (
            <PostItem
              key={post.id}
              tag={post.tag}
              slug={post.slug}
              title={post.title}
              date={post.date}
              excerpt={post.excerpt}
              readingTime={post.readingTime}
            />
          ))}
        </div>

        {/* Back to All Posts */}
        <div className="border-brand-gray/30 mt-12 border-t pt-8">
          <Link
            href="/blog"
            className="text-brand-purple inline-flex items-center gap-2 font-semibold no-underline transition-colors hover:text-red-600 hover:underline"
          >
            ← View all posts
          </Link>
        </div>
      </div>
    </>
  );
}
