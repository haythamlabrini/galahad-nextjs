import type { MetadataRoute } from "next";
import { getSortedPostsData } from "@/lib/posts";
import { getBaseUrl } from "@/lib/env";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getSortedPostsData();

  const baseUrl = getBaseUrl();

  // Static pages
  const staticPages = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 1,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    },
  ];

  // Tag archive pages
  const tags = Array.from(new Set(posts.map((post) => post.tag)));
  const tagPages = tags.map((tag) => ({
    url: `${baseUrl}/blog/${tag}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  // Dynamic blog posts
  const blogPosts = posts.map((post) => ({
    url: `${baseUrl}/blog/${post.tag}/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticPages, ...tagPages, ...blogPosts];
}
