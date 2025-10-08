import {
  getAllPostIds,
  getPostByTagAndSlug,
  getSortedPostsData,
} from "@/lib/posts";
import Link from "next/link";
import type { Metadata } from "next";
import {
  generateBreadcrumbSchema,
  generateAuthorSchema,
} from "@/lib/structured-data";
import { getBaseUrl } from "@/lib/env";
import Breadcrumb from "@/components/Breadcrumb";
import ReadingProgress from "@/components/ReadingProgress";
import ShareButtons from "@/components/ShareButtons";
import PostItem from "@/components/PostItem";

export async function generateStaticParams() {
  const paths = getAllPostIds();
  return paths.map((path) => ({
    tag: path.params.tag,
    slug: path.params.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ tag: string; slug: string }>;
}): Promise<Metadata> {
  const { tag, slug } = await params;
  const postData = await getPostByTagAndSlug(tag, slug);
  const baseUrl = getBaseUrl();

  return {
    title: `${postData.title} | Galahad Nextjs`,
    description: postData.excerpt,
    alternates: {
      canonical: `${baseUrl}/blog/${tag}/${slug}`,
    },
    openGraph: {
      title: postData.title,
      description: postData.excerpt,
      type: "article",
      publishedTime: postData.date,
      authors: ["Galahad Nextjs"],
      tags: [postData.tag],
      url: `${baseUrl}/blog/${tag}/${slug}`,
    },
    twitter: {
      card: "summary_large_image",
      title: postData.title,
      description: postData.excerpt,
    },
  };
}

export default async function Post({
  params,
}: {
  params: Promise<{ tag: string; slug: string }>;
}) {
  const { tag, slug } = await params;
  const postData = await getPostByTagAndSlug(tag, slug);

  const baseUrl = getBaseUrl();
  const postUrl = `${baseUrl}/blog/${tag}/${slug}`;

  // Get all posts for related posts and navigation
  const allPosts = getSortedPostsData();

  // Get related posts (same tag, excluding current post)
  const relatedPosts = allPosts
    .filter((p) => p.tag === tag && p.slug !== slug)
    .slice(0, 3);

  // Get previous/next posts for navigation
  const currentIndex = allPosts.findIndex(
    (p) => p.slug === slug && p.tag === tag
  );
  const previousPost = currentIndex > 0 ? allPosts[currentIndex - 1] : null;
  const nextPost =
    currentIndex < allPosts.length - 1 ? allPosts[currentIndex + 1] : null;

  // BlogPosting structured data
  const blogPostingSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: postData.title,
    description: postData.excerpt,
    datePublished: postData.date,
    dateModified: postData.date,
    author: generateAuthorSchema(baseUrl),
    publisher: generateAuthorSchema(baseUrl),
    url: postUrl,
    keywords: postData.tag,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": postUrl,
    },
    articleSection: postData.tag,
    wordCount: postData.contentHtml?.split(" ").length || 0,
  };

  // Breadcrumb structured data
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: baseUrl },
    { name: "Blog", url: `${baseUrl}/blog` },
    { name: postData.tag, url: `${baseUrl}/blog/${tag}` },
    { name: postData.title, url: postUrl },
  ]);

  return (
    <>
      <ReadingProgress />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <article className="mx-auto max-w-3xl lg:max-w-4xl xl:max-w-5xl">
        <div className="mb-10 sm:mb-12">
          <Breadcrumb
            items={[
              { name: "Home", href: "/" },
              { name: "Blog", href: "/blog" },
              { name: postData.tag, href: `/blog/${tag}` },
              { name: postData.title },
            ]}
          />
          <h1 className="font-heading text-brand-light-text dark:text-brand-white mb-4 text-3xl leading-tight font-extrabold sm:text-4xl">
            {postData.title}
          </h1>
          <div className="text-brand-light-text-secondary dark:text-brand-dark-gray flex flex-wrap items-center gap-3 text-sm sm:gap-4">
            <time className="font-medium">{postData.date}</time>
            <span className="text-brand-light-text-secondary dark:text-brand-charcoal">
              •
            </span>
            <Link
              href={`/blog/${tag}`}
              className="bg-brand-light-gray text-brand-purple focus:ring-brand-purple dark:bg-brand-charcoal/50 dark:hover:bg-brand-charcoal dark:focus:ring-offset-brand-black rounded-full px-2.5 py-1 text-xs font-semibold tracking-wide uppercase no-underline transition-colors hover:bg-gray-200 focus:ring-2 focus:ring-offset-2 focus:ring-offset-white focus:outline-none sm:px-3"
            >
              {postData.tag}
            </Link>
          </div>
        </div>
        <div
          className="prose-pre:code:bg-transparent prose-pre:code:text-brand-light-text dark:prose-pre:code:text-brand-dark-gray prose-pre:code:p-0 prose prose-lg dark:prose-invert prose-headings:font-heading prose-headings:leading-tight prose-h1:mb-4 prose-h1:mt-8 prose-h1:text-2xl prose-h1:font-extrabold prose-h1:text-brand-light-text prose-h2:mb-4 prose-h2:mt-8 prose-h2:text-xl prose-h2:font-bold prose-h2:text-brand-purple prose-h3:mb-3 prose-h3:mt-6 prose-h3:text-lg prose-h3:font-semibold prose-h3:text-brand-light-text prose-p:mb-6 prose-p:text-base prose-p:leading-relaxed prose-p:text-brand-light-text-secondary prose-a:text-brand-purple prose-a:no-underline hover:prose-a:text-red-600 hover:prose-a:underline prose-strong:font-semibold prose-strong:text-brand-light-text prose-code:rounded prose-code:bg-brand-light-gray prose-code:px-1.5 prose-code:py-0.5 prose-code:font-mono prose-code:text-sm prose-code:text-brand-purple prose-code:before:content-none prose-code:after:content-none prose-pre:overflow-x-auto prose-pre:rounded-none prose-pre:border-l-4 prose-pre:border-brand-purple prose-pre:bg-brand-light-gray prose-pre:p-4 prose-ol:my-6 prose-ol:ml-6 prose-ul:my-6 prose-ul:ml-6 prose-li:my-2 prose-li:text-brand-light-text-secondary dark:prose-h1:text-brand-white dark:prose-h3:text-brand-white dark:prose-p:text-white/75 dark:hover:prose-a:text-red-400 dark:prose-strong:text-brand-white dark:prose-code:bg-brand-charcoal dark:prose-pre:bg-brand-charcoal dark:prose-li:text-white/75 sm:prose-h1:text-3xl sm:prose-h2:text-2xl sm:prose-h3:text-xl sm:prose-ol:ml-8 sm:prose-ul:ml-8 max-w-none"
          dangerouslySetInnerHTML={{ __html: postData.contentHtml || "" }}
        />
        <ShareButtons url={postUrl} title={postData.title} />
      </article>

      {/* Related Posts Section */}
      {relatedPosts.length > 0 && (
        <section className="border-brand-light-border mx-auto mt-12 max-w-3xl border-t pt-8 sm:mt-16 lg:max-w-4xl xl:max-w-5xl dark:border-white/10">
          <h2 className="font-heading text-brand-light-text dark:text-brand-white mb-6 text-2xl font-bold sm:mb-8 sm:text-3xl">
            Related Articles
          </h2>
          <div className="grid grid-cols-1 gap-6 sm:gap-8">
            {relatedPosts.map((post) => (
              <PostItem key={post.id} {...post} />
            ))}
          </div>
        </section>
      )}

      {/* Previous/Next Post Navigation */}
      <nav className="border-brand-light-border mx-auto mt-8 flex max-w-3xl items-center justify-between gap-4 border-t pt-8 sm:mt-12 sm:gap-8 lg:max-w-4xl xl:max-w-5xl dark:border-white/10">
        {previousPost ? (
          <Link
            href={`/blog/${previousPost.tag}/${previousPost.slug}`}
            className="group hover:text-brand-purple focus:ring-brand-purple dark:hover:text-brand-purple-dark dark:focus:ring-offset-brand-black -ml-2 flex max-w-[45%] flex-col gap-1 rounded p-2 transition-colors focus:ring-2 focus:ring-offset-2 focus:ring-offset-white focus:outline-none"
          >
            <span className="text-brand-light-text-secondary group-hover:text-brand-purple dark:text-brand-dark-gray dark:group-hover:text-brand-purple-dark text-sm transition-colors">
              ← Previous
            </span>
            <span className="text-brand-light-text group-hover:text-brand-purple dark:text-brand-white dark:group-hover:text-brand-purple-dark line-clamp-2 font-semibold transition-colors">
              {previousPost.title}
            </span>
          </Link>
        ) : (
          <div />
        )}

        {nextPost ? (
          <Link
            href={`/blog/${nextPost.tag}/${nextPost.slug}`}
            className="group hover:text-brand-purple focus:ring-brand-purple dark:hover:text-brand-purple-dark dark:focus:ring-offset-brand-black -mr-2 flex max-w-[45%] flex-col gap-1 rounded p-2 text-right transition-colors focus:ring-2 focus:ring-offset-2 focus:ring-offset-white focus:outline-none"
          >
            <span className="text-brand-light-text-secondary group-hover:text-brand-purple dark:text-brand-dark-gray dark:group-hover:text-brand-purple-dark text-sm transition-colors">
              Next →
            </span>
            <span className="text-brand-light-text group-hover:text-brand-purple dark:text-brand-white dark:group-hover:text-brand-purple-dark line-clamp-2 font-semibold transition-colors">
              {nextPost.title}
            </span>
          </Link>
        ) : (
          <div />
        )}
      </nav>
    </>
  );
}
