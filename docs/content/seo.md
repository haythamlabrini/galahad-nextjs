# SEO Documentation

## Overview

This blog is optimized for search engines using modern SEO best practices, including structured data, dynamic metadata, sitemaps, and semantic URL structures. This document outlines the SEO setup and how to maintain it.

---

## Table of Contents

1. [URL Structure](#url-structure)
2. [Metadata & Open Graph](#metadata--open-graph)
3. [Sitemap](#sitemap)
4. [Robots.txt](#robotstxt)
5. [Structured Data (JSON-LD)](#structured-data-json-ld)
6. [Best Practices](#best-practices)
7. [Maintenance](#maintenance)

---

## URL Structure

### Format

Blog posts use a semantic URL structure that includes both category and slug:

```
/blog/[tag]/[slug]
```

### Examples

- `/blog/nextjs/getting-started-with-nextjs`
- `/blog/react/understanding-react-hooks`
- `/blog/typescript/typescript-tips-for-beginners`

### Benefits

- **SEO-friendly**: URLs are descriptive and contain relevant keywords
- **User-friendly**: URLs clearly indicate the content category and topic
- **Organized**: Content is categorized by tags (nextjs, react, typescript, etc.)

### Implementation

Each blog post markdown file includes frontmatter with `tag` and `slug` fields:

```markdown
---
title: "Understanding React Hooks"
date: "2024-01-20"
excerpt: "A comprehensive guide to React Hooks..."
tag: "react"
slug: "understanding-react-hooks"
---
```

The routing is handled by `app/blog/[tag]/[slug]/page.tsx`, which uses Next.js dynamic routes.

---

## Metadata & Open Graph

### Root Layout (`app/layout.tsx`)

The root layout defines default metadata for the entire site:

```typescript
export const metadata: Metadata = {
  title: "Galahad Nextjs | Bold presence. Clear mind.",
  description: "Bold presence. Clear mind. Authentic impact...",
  openGraph: {
    title: "Galahad Nextjs | Bold presence. Clear mind.",
    description: "Bold presence. Clear mind. Authentic impact...",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Galahad Nextjs | Bold presence. Clear mind.",
    description: "Bold presence. Clear mind. Authentic impact...",
  },
};
```

### Blog List Page (`app/blog/page.tsx`)

Static metadata for the blog listing page:

```typescript
export const metadata: Metadata = {
  title: "Blog | Galahad Nextjs",
  description: "Insights and articles on web development...",
  openGraph: {
    title: "Blog | Galahad Nextjs",
    description: "Insights and articles on web development...",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog | Galahad Nextjs",
    description: "Insights and articles on web development...",
  },
};
```

### Individual Blog Posts (`app/blog/[tag]/[slug]/page.tsx`)

Dynamic metadata generated for each blog post using `generateMetadata()`:

```typescript
export async function generateMetadata({
  params,
}: {
  params: Promise<{ tag: string; slug: string }>;
}): Promise<Metadata> {
  const { tag, slug } = await params;
  const postData = await getPostByTagAndSlug(tag, slug);

  return {
    title: `${postData.title} | Galahad Nextjs`,
    description: postData.excerpt,
    openGraph: {
      title: postData.title,
      description: postData.excerpt,
      type: "article",
      publishedTime: postData.date,
      authors: ["Galahad Nextjs"],
      tags: [postData.tag],
    },
    twitter: {
      card: "summary_large_image",
      title: postData.title,
      description: postData.excerpt,
    },
  };
}
```

### Benefits

- **Social Sharing**: Optimized previews on Facebook, Twitter, LinkedIn, etc.
- **Search Results**: Rich snippets in Google search results
- **Click-Through Rate**: Better titles and descriptions improve CTR

---

## Sitemap

### Location

`app/sitemap.ts`

### Implementation

The sitemap is dynamically generated using Next.js's `MetadataRoute.Sitemap`:

```typescript
import { MetadataRoute } from "next";
import { getSortedPostsData } from "@/lib/posts";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getSortedPostsData();
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://galahad-template.vercel.app";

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

  // Dynamic blog posts
  const blogPosts = posts.map((post) => ({
    url: `${baseUrl}/blog/${post.tag}/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticPages, ...blogPosts];
}
```

### Access

- **URL**: `https://yourdomain.com/sitemap.xml`
- **Auto-generated**: Updates automatically when posts are added/removed
- **Search Engine Submission**: Submit to Google Search Console and Bing Webmaster Tools

### Priority Levels

- **Homepage** (`/`): 1.0 (highest priority)
- **Blog List** (`/blog`): 0.8
- **Individual Posts**: 0.6

---

## Robots.txt

### Location

`app/robots.ts`

### Implementation

```typescript
import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://galahad-template.vercel.app";

  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
```

### Access

- **URL**: `https://yourdomain.com/robots.txt`

### Configuration

- Allows all search engines (`userAgent: '*'`)
- Allows crawling of all pages (`allow: '/'`)
- References sitemap location

---

## Structured Data (JSON-LD)

### Implementation

Each blog post includes structured data for search engines using Schema.org's `BlogPosting` type:

```typescript
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: postData.title,
  description: postData.excerpt,
  datePublished: postData.date,
  dateModified: postData.date,
  author: {
    "@type": "Person",
    name: "Galahad Nextjs",
  },
  publisher: {
    "@type": "Person",
    name: "Galahad Nextjs",
  },
  url: postUrl,
  keywords: postData.tag,
};
```

This is embedded in the page as:

```tsx
<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
/>
```

### Benefits

- **Rich Results**: Enables rich snippets in Google search results
- **Knowledge Graph**: Helps Google understand content structure
- **Article Cards**: Better presentation in search results

### Validation

Test your structured data using:

- [Google Rich Results Test](https://search.google.com/test/rich-results)
- [Schema.org Validator](https://validator.schema.org/)

---

## Best Practices

### 1. Content Quality

- Write unique, valuable content (avoid duplicate content)
- Target specific keywords naturally
- Use proper heading hierarchy (H1 → H2 → H3)
- Keep paragraphs concise and readable

### 2. Metadata Guidelines

**Title Tags:**

- Keep under 60 characters
- Include primary keyword
- Make it compelling and unique
- Format: `Post Title | Galahad Nextjs`

**Meta Descriptions:**

- Keep under 160 characters
- Include target keywords
- Write compelling copy that encourages clicks
- Be specific about the content

### 3. URL Structure

**Do:**

- Use lowercase letters
- Separate words with hyphens
- Keep URLs short and descriptive
- Include relevant keywords

**Don't:**

- Use underscores or spaces
- Include stop words unnecessarily
- Create deep nesting (max 3 levels)
- Change URLs after publication (use redirects if necessary)

### 4. Image Optimization

When adding images to blog posts:

```markdown
![Descriptive alt text](image-url.jpg)
```

- Use descriptive alt text
- Compress images for web
- Use modern formats (WebP, AVIF)
- Include width and height attributes

### 5. Internal Linking

- Link to related posts within content
- Use descriptive anchor text
- Create topic clusters around main themes
- Update older posts to link to newer content

---

## Maintenance

### Adding New Posts

When creating new blog posts:

1. **Create markdown file** in `posts/` directory

2. **Add required frontmatter:**

   ```markdown
   ---
   title: "Your Post Title"
   date: "YYYY-MM-DD"
   excerpt: "Brief 1-2 sentence description"
   tag: "category-name"
   slug: "url-friendly-slug"
   ---
   ```

3. **Choose appropriate tag:**
   - Use existing tags when possible for consistency
   - Common tags: `nextjs`, `react`, `typescript`, `javascript`, `css`
   - Keep tags lowercase and hyphenated

4. **Create SEO-friendly slug:**
   - Based on the title
   - Use hyphens to separate words
   - Keep it concise (3-5 words ideal)
   - Include primary keyword

5. **Write compelling excerpt:**
   - 120-160 characters
   - Summarize the post's value
   - Include relevant keywords naturally

### Updating Existing Posts

When updating posts:

1. **Don't change the slug** (breaks URLs and SEO)
2. Consider updating the `date` field if it's a major revision
3. Update the content to keep it current
4. The sitemap will automatically reflect changes on next build

### Environment Variables

Set your production domain in `.env.local`:

```bash
NEXT_PUBLIC_BASE_URL=https://yourdomain.com
```

This is used for:

- Sitemap URLs
- Canonical URLs
- Open Graph URLs
- Structured data

### Performance

**Build Process:**

- All pages are statically generated at build time
- Sitemap is generated during build
- Metadata is pre-rendered for optimal performance

**Deployment:**

```bash
pnpm build  # Generate production build
pnpm start  # Start production server
```

### Monitoring

**Recommended Tools:**

1. **Google Search Console**
   - Submit sitemap
   - Monitor indexing status
   - Check search performance
   - Identify crawl errors

2. **Google Analytics**
   - Track traffic sources
   - Monitor user behavior
   - Measure engagement metrics

3. **Lighthouse**
   - Test SEO score
   - Check Core Web Vitals
   - Validate accessibility

### Common Issues

**Issue**: Posts not appearing in sitemap

- **Solution**: Ensure post has valid frontmatter with `tag` and `slug`

**Issue**: Metadata not showing in social previews

- **Solution**: Verify `NEXT_PUBLIC_BASE_URL` is set correctly

**Issue**: Structured data validation errors

- **Solution**: Test with Google Rich Results Test tool

---

## Technical Details

### File Structure

```
blog/
├── app/
│   ├── layout.tsx              # Root metadata
│   ├── page.tsx                # Homepage
│   ├── sitemap.ts              # Sitemap generator
│   ├── robots.ts               # Robots.txt
│   └── blog/
│       ├── page.tsx            # Blog list (with metadata)
│       └── [tag]/
│           └── [slug]/
│               └── page.tsx    # Post page (dynamic metadata + JSON-LD)
├── lib/
│   └── posts.ts                # Post utilities
├── posts/
│   └── *.md                    # Blog post markdown files
└── docs/
    └── SEO.md                  # This file
```

### Key Functions

**`lib/posts.ts`:**

- `getSortedPostsData()`: Get all posts sorted by date
- `getAllPostIds()`: Get all tag/slug combinations for static generation
- `getPostByTagAndSlug(tag, slug)`: Fetch specific post by tag and slug

---

## Future Enhancements

Consider implementing:

1. **RSS Feed** (`app/feed.xml/route.ts`)
2. **Open Graph Images** (dynamic or per-post)
3. **Breadcrumbs** with structured data
4. **Related Posts** section
5. **Tag archive pages** (`/blog/[tag]/page.tsx`)
6. **Reading time** calculation
7. **Last modified dates** in frontmatter
8. **Author profiles** for multi-author blogs
9. **Canonical URLs** for cross-posted content
10. **hreflang tags** for internationalization

---

## Resources

- [Next.js Metadata Documentation](https://nextjs.org/docs/app/building-your-application/optimizing/metadata)
- [Google Search Central](https://developers.google.com/search)
- [Schema.org](https://schema.org/)
- [Open Graph Protocol](https://ogp.me/)
- [Twitter Card Documentation](https://developer.twitter.com/en/docs/twitter-for-websites/cards)

---

## Support

For questions or issues with SEO setup, refer to:

- Next.js documentation
- Google Search Console Help
- This documentation

---

**Last Updated:** 2025-10-06
