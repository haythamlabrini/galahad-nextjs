import type { PostData, ItemListSchema, ListItem } from "@/types";

/**
 * Generate ItemList schema for blog listing pages
 * Improves visibility in Google Search and enables rich results/carousels
 */
export function generateItemListSchema(
  posts: PostData[],
  baseUrl: string
): ItemListSchema {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: posts.map(
      (post, index): ListItem => ({
        "@type": "ListItem",
        position: index + 1,
        url: `${baseUrl}/blog/${post.tag}/${post.slug}`,
        name: post.title,
      })
    ),
  };
}

/**
 * Generate BreadcrumbList schema for navigation hierarchy
 * Shows breadcrumb trail in search results
 */
export function generateBreadcrumbSchema(
  items: readonly { readonly name: string; readonly url: string }[]
): import("@/types").BreadcrumbListSchema {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

/**
 * Generate CollectionPage schema for tag/category archives
 * Optimizes category-specific listing pages
 */
export function generateCollectionPageSchema(
  tag: string,
  posts: PostData[],
  baseUrl: string
): import("@/types").CollectionPageSchema {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${tag} Articles`,
    description: `All articles about ${tag}`,
    url: `${baseUrl}/blog/${tag}`,
    mainEntity: generateItemListSchema(posts, baseUrl),
  };
}

/**
 * Generate Person schema for author information
 * Establishes authorship and credibility
 */
export function generateAuthorSchema(
  baseUrl: string
): import("@/types").PersonSchema {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Haytham",
    url: baseUrl,
    sameAs: [
      "https://github.com/haytham",
      "https://linkedin.com/in/haytham",
      "https://twitter.com/haytham",
    ],
  };
}

/**
 * Generate WebSite schema for homepage
 * Enables sitelinks search box
 */
export function generateWebSiteSchema(
  baseUrl: string
): import("@/types").WebSiteSchema {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Haytham",
    url: baseUrl,
    description: "Bold presence. Clear mind. Authentic impact.",
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${baseUrl}/blog?search={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

/**
 * Generate Organization/Person schema for homepage
 * Enhances knowledge graph and brand recognition
 */
export function generateOrganizationSchema(
  baseUrl: string
): import("@/types").ProfilePageSchema {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    mainEntity: {
      "@type": "Person",
      name: "Haytham",
      url: baseUrl,
      jobTitle: "Full-stack Engineer & Engineering Manager",
      description: "Bold presence. Clear mind. Authentic impact.",
      sameAs: [
        "https://github.com/haytham",
        "https://linkedin.com/in/haytham",
        "https://twitter.com/haytham",
      ],
      knowsAbout: [
        "Next.js",
        "React",
        "TypeScript",
        "PostgreSQL",
        "Engineering Management",
        "Full-stack Development",
      ],
    },
  };
}
