/**
 * Blog-specific type definitions
 * Centralized types for blog posts, metadata, and related structures
 */

/**
 * Frontmatter data extracted from markdown files
 */
export interface PostFrontmatter {
  readonly title: string;
  readonly date: string;
  readonly excerpt: string;
  readonly tag: string;
  readonly slug: string;
}

/**
 * Complete post data including optional computed fields
 */
export interface PostData extends PostFrontmatter {
  readonly id: string;
  readonly contentHtml?: string;
  readonly readingTime?: number;
}

/**
 * Sort options for blog listings
 */
export type SortOption = "newest" | "oldest" | "title-asc" | "reading-time";

/**
 * Tag with associated post count
 */
export interface TagWithCount {
  readonly tag: string;
  readonly count: number;
}

/**
 * Blog post parameters for dynamic routes
 */
export interface PostParams {
  readonly tag: string;
  readonly slug: string;
}

/**
 * Search and filter state for blog listings
 */
export interface BlogFilters {
  searchQuery: string;
  selectedTag: string | null;
  sortBy: SortOption;
}
