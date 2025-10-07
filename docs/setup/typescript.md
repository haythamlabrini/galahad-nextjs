# TypeScript Setup Specification - Next.js 15 Blog

## Document Overview

**Status**: Draft
**Priority**: High
**Estimated Time**: 4-6 hours
**Dependencies**: None (can be implemented immediately)
**Risk Level**: Low (incremental improvements, no breaking changes)

---

## Executive Summary

This specification details a production-grade TypeScript configuration for the Next.js 15 blog project. Current setup uses basic TypeScript with strict mode. This upgrade provides comprehensive type safety, better IDE experience, improved maintainability, and catches more errors at compile time.

**Key Benefits:**

- Enhanced type safety with all strict flags enabled
- Better code completion and IntelliSense
- Reduced runtime errors through compile-time validation
- Improved maintainability through explicit type definitions
- Faster development with path aliases
- Better onboarding for new developers

---

## 1. Enhanced tsconfig.json Configuration

### Current State

```json
{
  "compilerOptions": {
    "strict": true,
    "target": "ES2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "jsx": "preserve",
    "module": "esnext",
    "moduleResolution": "bundler"
  }
}
```

### Target State

**Priority: MUST-HAVE**
**Time Estimate: 30 minutes**
**Risk: Low** - Incremental additions, backward compatible

#### Complete tsconfig.json

```json
{
  "$schema": "https://json.schemastore.org/tsconfig",
  "compilerOptions": {
    // ============================================
    // TYPE CHECKING - Maximum Strictness
    // ============================================

    // Core strict mode (umbrella flag)
    "strict": true,

    // Individual strict flags (explicit for documentation)
    "strictNullChecks": true, // null/undefined must be explicit
    "strictFunctionTypes": true, // function parameter contravariance
    "strictBindCallApply": true, // type-check bind/call/apply
    "strictPropertyInitialization": true, // class properties must be initialized
    "noImplicitAny": true, // no implicit 'any' types
    "noImplicitThis": true, // 'this' must have explicit type
    "alwaysStrict": true, // parse in strict mode and emit "use strict"

    // Additional strict checks
    "noUnusedLocals": true, // error on unused local variables
    "noUnusedParameters": true, // error on unused function parameters
    "noImplicitReturns": true, // all code paths must return a value
    "noFallthroughCasesInSwitch": true, // prevent switch fallthrough bugs
    "noUncheckedIndexedAccess": true, // add undefined to index signatures
    "noImplicitOverride": true, // require 'override' keyword
    "noPropertyAccessFromIndexSignature": true, // enforce bracket notation for dynamic keys
    "allowUnusedLabels": false, // disallow unused labels
    "allowUnreachableCode": false, // disallow unreachable code
    "exactOptionalPropertyTypes": true, // distinguish undefined vs missing properties

    // ============================================
    // MODULE RESOLUTION
    // ============================================

    "module": "esnext",
    "moduleResolution": "bundler", // Next.js 15 bundler mode
    "resolveJsonModule": true, // import JSON files
    "allowImportingTsExtensions": false, // don't import .ts/.tsx
    "moduleDetection": "force", // treat all files as modules

    // ============================================
    // PATH ALIASES
    // ============================================

    "baseUrl": ".",
    "paths": {
      "@/*": ["./*"],
      "@/components/*": ["components/*"],
      "@/lib/*": ["lib/*"],
      "@/app/*": ["app/*"],
      "@/types/*": ["types/*"],
      "@/config/*": ["config/*"],
      "@/styles/*": ["styles/*"],
      "@/public/*": ["public/*"]
    },

    // ============================================
    // EMIT
    // ============================================

    "target": "ES2022", // modern JS features
    "lib": ["dom", "dom.iterable", "esnext", "ES2022"],
    "jsx": "preserve", // let Next.js handle JSX
    "noEmit": true, // Next.js handles compilation
    "isolatedModules": true, // each file can be transpiled independently
    "esModuleInterop": true, // better CommonJS/ESM interop
    "allowSyntheticDefaultImports": true, // allow default imports from modules
    "forceConsistentCasingInFileNames": true, // case-sensitive imports
    "verbatimModuleSyntax": false, // allow type-only imports without 'type'

    // ============================================
    // PERFORMANCE
    // ============================================

    "incremental": true, // enable incremental compilation
    "skipLibCheck": true, // skip type checking of .d.ts files
    "tsBuildInfoFile": ".next/.tsbuildinfo", // cache location

    // ============================================
    // NEXT.JS SPECIFIC
    // ============================================

    "plugins": [
      {
        "name": "next"
      }
    ]
  },

  // ============================================
  // FILE INCLUSION
  // ============================================

  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],

  "exclude": [
    "node_modules",
    ".next",
    "out",
    "dist",
    "build",
    "coverage",
    "**/*.spec.ts",
    "**/*.test.ts",
    "**/*.spec.tsx",
    "**/*.test.tsx"
  ]
}
```

#### Configuration Rationale

| Setting                              | Why Enabled                                                  | Trade-off                                            |
| ------------------------------------ | ------------------------------------------------------------ | ---------------------------------------------------- |
| `noUncheckedIndexedAccess`           | Prevents runtime undefined errors from array/object access   | More verbose code with null checks                   |
| `exactOptionalPropertyTypes`         | Distinguishes `{x?: string}` from `{x: string \| undefined}` | Cannot use `undefined` explicitly for optional props |
| `noPropertyAccessFromIndexSignature` | Forces bracket notation for dynamic keys, preventing typos   | More verbose for known dynamic keys                  |
| `noUnusedLocals/Parameters`          | Catches dead code and unused variables                       | May trigger false positives during development       |
| `noImplicitReturns`                  | Ensures all code paths return a value                        | Requires explicit returns or throws                  |
| `skipLibCheck`                       | Faster compilation (skip type checking node_modules)         | May miss type errors in dependencies                 |
| `incremental`                        | Significantly faster rebuilds                                | Requires disk space for cache                        |

#### Verification Steps

```bash
# 1. Update tsconfig.json
# 2. Check for new errors
pnpm tsc --noEmit

# 3. Verify path aliases work
pnpm dev

# 4. Check build performance
time pnpm build
```

**Success Criteria:**

- ✅ Zero TypeScript errors
- ✅ Path aliases resolve correctly
- ✅ Build time remains under 30 seconds
- ✅ IDE autocomplete works for all aliases

---

## 2. Type Definition Structure

### Directory Structure

**Priority: MUST-HAVE**
**Time Estimate: 2 hours**
**Risk: Low** - Additive changes only

```
types/
├── index.ts              # Re-export all types
├── post.ts               # Blog post types
├── site.ts               # Site configuration types
├── api.ts                # API response types
├── components.ts         # Component prop types
├── utils.ts              # Utility type helpers
└── global.d.ts           # Global type augmentations
```

### Core Type Definitions

#### types/post.ts

```typescript
/**
 * Raw frontmatter data parsed from markdown files.
 * All fields are required in the markdown file.
 */
export interface PostFrontmatter {
  /** Post title displayed in listings and detail page */
  title: string;

  /** ISO 8601 date string (YYYY-MM-DD) */
  date: string;

  /** Brief description for listings, SEO, and social sharing (max 160 chars recommended) */
  excerpt: string;

  /** Category/tag for filtering and organization */
  tag: string;

  /** Optional author name (defaults to site author if not specified) */
  author?: string;

  /** Optional reading time override (calculated automatically if not provided) */
  readingTime?: number;

  /** Optional featured image URL for OG images and hero sections */
  featuredImage?: string;

  /** Optional flag to hide post from listings (for drafts) */
  draft?: boolean;
}

/**
 * Complete blog post data including metadata and content.
 * This is the primary type used throughout the application.
 */
export interface PostData extends PostFrontmatter {
  /** URL slug (filename without extension) */
  slug: string;

  /** Processed HTML content from markdown */
  contentHtml: string;

  /** Estimated reading time in minutes (calculated from word count) */
  readingTime: number;

  /** Full URL path to the post */
  url: string;

  /** Parsed Date object for sorting and formatting */
  dateObject: Date;

  /** ISO 8601 formatted date for JSON serialization */
  isoDate: string;

  /** Word count of the post content */
  wordCount: number;
}

/**
 * Minimal post data for listings and previews.
 * Use this for performance when full content isn't needed.
 */
export interface PostMetadata {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  tag: string;
  readingTime: number;
  url: string;
  author?: string;
}

/**
 * Post organized by tag for category pages.
 */
export interface PostsByTag {
  tag: string;
  posts: PostMetadata[];
  count: number;
}

/**
 * Tag information with post counts.
 */
export interface TagInfo {
  name: string;
  slug: string;
  count: number;
  description?: string;
}

/**
 * Sort options for blog listings.
 */
export type SortOption =
  | "newest"
  | "oldest"
  | "title-asc"
  | "title-desc"
  | "reading-time-asc"
  | "reading-time-desc";

/**
 * Filter state for blog listings.
 */
export interface BlogFilters {
  search: string;
  tag: string | null;
  sortBy: SortOption;
}

/**
 * Type guard to check if an object is valid PostFrontmatter.
 */
export function isPostFrontmatter(data: unknown): data is PostFrontmatter {
  if (typeof data !== "object" || data === null) return false;

  const obj = data as Record<string, unknown>;

  return (
    typeof obj.title === "string" &&
    typeof obj.date === "string" &&
    typeof obj.excerpt === "string" &&
    typeof obj.tag === "string" &&
    (obj.author === undefined || typeof obj.author === "string") &&
    (obj.readingTime === undefined || typeof obj.readingTime === "number") &&
    (obj.featuredImage === undefined ||
      typeof obj.featuredImage === "string") &&
    (obj.draft === undefined || typeof obj.draft === "boolean")
  );
}

/**
 * Type guard to check if a date string is valid ISO 8601.
 */
export function isValidISODate(date: string): boolean {
  const isoDateRegex = /^\d{4}-\d{2}-\d{2}$/;
  if (!isoDateRegex.test(date)) return false;

  const dateObj = new Date(date);
  return !isNaN(dateObj.getTime());
}
```

#### types/site.ts

```typescript
/**
 * Site-wide configuration and metadata.
 */
export interface SiteConfig {
  /** Site name/title */
  name: string;

  /** Short site description for SEO */
  description: string;

  /** Full site URL (no trailing slash) */
  url: string;

  /** Primary author information */
  author: AuthorInfo;

  /** Social media links */
  social: SocialLinks;

  /** Navigation links */
  navigation: NavigationLink[];

  /** SEO and analytics */
  seo: SEOConfig;

  /** Theme configuration */
  theme: ThemeConfig;
}

/**
 * Author information.
 */
export interface AuthorInfo {
  name: string;
  email: string;
  bio: string;
  avatar?: string;
  title?: string;
  location?: string;
}

/**
 * Social media links.
 */
export interface SocialLinks {
  github?: string;
  twitter?: string;
  linkedin?: string;
  mastodon?: string;
  youtube?: string;
  [key: string]: string | undefined;
}

/**
 * Navigation link structure.
 */
export interface NavigationLink {
  label: string;
  href: string;
  external?: boolean;
  badge?: string;
}

/**
 * SEO configuration.
 */
export interface SEOConfig {
  /** Default OG image URL */
  defaultOgImage: string;

  /** Twitter card type */
  twitterCard: "summary" | "summary_large_image" | "app" | "player";

  /** Twitter username (without @) */
  twitterHandle?: string;

  /** Google Analytics ID */
  gaId?: string;

  /** Verification codes */
  verification?: {
    google?: string;
    bing?: string;
    yandex?: string;
  };
}

/**
 * Theme configuration.
 */
export interface ThemeConfig {
  /** Default theme (light, dark, system) */
  defaultTheme: "light" | "dark" | "system";

  /** Allow theme switching */
  enableThemeToggle: boolean;

  /** Brand colors */
  colors: {
    primary: string;
    secondary: string;
    accent: string;
  };
}
```

#### types/components.ts

```typescript
import type { PostData, PostMetadata, SortOption, TagInfo } from "./post";

/**
 * Props for the BlogList component.
 */
export interface BlogListProps {
  /** Initial posts to display */
  initialPosts: PostMetadata[];

  /** Available tags with counts */
  tags: TagInfo[];

  /** Optional pre-selected tag filter */
  selectedTag?: string;

  /** Optional search query */
  searchQuery?: string;
}

/**
 * Props for the PostItem component.
 */
export interface PostItemProps {
  /** Post metadata to display */
  post: PostMetadata;

  /** Optional priority loading for images */
  priority?: boolean;

  /** Optional CSS class name */
  className?: string;
}

/**
 * Props for the BlogSearch component.
 */
export interface BlogSearchProps {
  /** Current search value */
  value: string;

  /** Change handler */
  onChange: (value: string) => void;

  /** Optional placeholder text */
  placeholder?: string;

  /** Optional debounce delay in ms */
  debounceMs?: number;
}

/**
 * Props for the TagFilter component.
 */
export interface TagFilterProps {
  /** Available tags */
  tags: TagInfo[];

  /** Currently selected tag */
  selectedTag: string | null;

  /** Selection handler */
  onTagSelect: (tag: string | null) => void;

  /** Optional show all count */
  totalCount?: number;
}

/**
 * Props for the SortDropdown component.
 */
export interface SortDropdownProps {
  /** Current sort option */
  value: SortOption;

  /** Change handler */
  onChange: (value: SortOption) => void;

  /** Optional CSS class name */
  className?: string;
}

/**
 * Props for the BlogStats component.
 */
export interface BlogStatsProps {
  /** Number of posts after filtering */
  filteredCount: number;

  /** Total number of posts */
  totalCount: number;

  /** Currently active filter (search or tag) */
  activeFilter?: string;
}

/**
 * Props for the EmptyState component.
 */
export interface EmptyStateProps {
  /** Heading text */
  title: string;

  /** Description text */
  description: string;

  /** Optional action button */
  action?: {
    label: string;
    onClick: () => void;
  };

  /** Optional icon component */
  icon?: React.ComponentType<{ className?: string }>;
}

/**
 * Props for the ThemeToggle component.
 */
export interface ThemeToggleProps {
  /** Optional CSS class name */
  className?: string;

  /** Optional size variant */
  size?: "sm" | "md" | "lg";
}

/**
 * Props for components that accept children.
 */
export interface WithChildren {
  children: React.ReactNode;
}

/**
 * Props for components with optional className.
 */
export interface WithClassName {
  className?: string;
}

/**
 * Common props for interactive components.
 */
export interface InteractiveProps extends WithClassName {
  /** Disabled state */
  disabled?: boolean;

  /** Loading state */
  loading?: boolean;

  /** ARIA label for accessibility */
  "aria-label"?: string;
}
```

#### types/api.ts

```typescript
/**
 * Standard API response wrapper.
 */
export interface ApiResponse<T> {
  /** Response data */
  data: T;

  /** Success flag */
  success: boolean;

  /** Optional error message */
  error?: string;

  /** Response timestamp */
  timestamp: string;
}

/**
 * Paginated response.
 */
export interface PaginatedResponse<T> {
  /** Array of items */
  items: T[];

  /** Pagination metadata */
  pagination: {
    page: number;
    perPage: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

/**
 * Error response structure.
 */
export interface ApiError {
  /** Error message */
  message: string;

  /** Error code */
  code: string;

  /** HTTP status code */
  status: number;

  /** Additional error details */
  details?: Record<string, unknown>;
}

/**
 * Type guard for ApiResponse.
 */
export function isApiResponse<T>(data: unknown): data is ApiResponse<T> {
  if (typeof data !== "object" || data === null) return false;

  const obj = data as Record<string, unknown>;

  return (
    "data" in obj &&
    typeof obj.success === "boolean" &&
    typeof obj.timestamp === "string"
  );
}
```

#### types/utils.ts

```typescript
/**
 * Make all properties of T deeply readonly.
 */
export type DeepReadonly<T> = {
  readonly [P in keyof T]: T[P] extends object ? DeepReadonly<T[P]> : T[P];
};

/**
 * Make all properties of T deeply partial.
 */
export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

/**
 * Require at least one property from T.
 */
export type RequireAtLeastOne<T, Keys extends keyof T = keyof T> = Pick<
  T,
  Exclude<keyof T, Keys>
> &
  {
    [K in Keys]-?: Required<Pick<T, K>> & Partial<Pick<T, Exclude<Keys, K>>>;
  }[Keys];

/**
 * Require exactly one property from T.
 */
export type RequireOnlyOne<T, Keys extends keyof T = keyof T> = Pick<
  T,
  Exclude<keyof T, Keys>
> &
  {
    [K in Keys]-?: Required<Pick<T, K>> &
      Partial<Record<Exclude<Keys, K>, undefined>>;
  }[Keys];

/**
 * Make specific properties of T optional.
 */
export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;

/**
 * Make specific properties of T required.
 */
export type Required<T, K extends keyof T> = T & { [P in K]-?: T[P] };

/**
 * Prettify complex types for better IDE display.
 */
export type Prettify<T> = {
  [K in keyof T]: T[K];
} & {};

/**
 * Extract the awaited type from a Promise.
 */
export type Awaited<T> = T extends PromiseLike<infer U> ? U : T;

/**
 * Make all properties of T mutable (remove readonly).
 */
export type Mutable<T> = {
  -readonly [P in keyof T]: T[P];
};

/**
 * Get the type of array elements.
 */
export type ArrayElement<T> = T extends ReadonlyArray<infer U> ? U : never;

/**
 * Assert that a value is never reached (exhaustive checks).
 *
 * @example
 * function handleStatus(status: 'pending' | 'done') {
 *   switch (status) {
 *     case 'pending': return 'In progress';
 *     case 'done': return 'Completed';
 *     default: return assertNever(status);
 *   }
 * }
 */
export function assertNever(value: never): never {
  throw new Error(`Unexpected value: ${JSON.stringify(value)}`);
}

/**
 * Type-safe Object.keys that preserves key types.
 */
export function typedKeys<T extends object>(obj: T): Array<keyof T> {
  return Object.keys(obj) as Array<keyof T>;
}

/**
 * Type-safe Object.entries that preserves types.
 */
export function typedEntries<T extends object>(
  obj: T,
): Array<[keyof T, T[keyof T]]> {
  return Object.entries(obj) as Array<[keyof T, T[keyof T]]>;
}

/**
 * Safe JSON parse with type validation.
 */
export function safeJsonParse<T>(
  json: string,
  validator: (data: unknown) => data is T,
): T | null {
  try {
    const parsed = JSON.parse(json);
    return validator(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

/**
 * Type guard for non-null/undefined values.
 */
export function isDefined<T>(value: T | null | undefined): value is T {
  return value !== null && value !== undefined;
}

/**
 * Type guard for checking if a value is an object.
 */
export function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/**
 * Type guard for checking if a value is a non-empty string.
 */
export function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}
```

#### types/global.d.ts

```typescript
/**
 * Global type augmentations and ambient declarations.
 */

// Augment process.env with typed environment variables
declare namespace NodeJS {
  interface ProcessEnv {
    /** Next.js environment (development, production, test) */
    readonly NODE_ENV: "development" | "production" | "test";

    /** Base URL for the site (no trailing slash) */
    readonly NEXT_PUBLIC_BASE_URL: string;

    /** Optional Google Analytics ID */
    readonly NEXT_PUBLIC_GA_ID?: string;

    /** Optional flag to enable analytics */
    readonly NEXT_PUBLIC_ENABLE_ANALYTICS?: "true" | "false";

    /** Optional API endpoint for external services */
    readonly API_ENDPOINT?: string;

    /** Optional API key for external services */
    readonly API_KEY?: string;
  }
}

// Augment next-themes module with theme values
declare module "next-themes" {
  export interface UseThemeProps {
    /** Current theme value */
    theme?: "light" | "dark" | "system";

    /** Set theme function */
    setTheme: (theme: "light" | "dark" | "system") => void;

    /** Resolved theme (light or dark, never system) */
    resolvedTheme?: "light" | "dark";

    /** System theme preference */
    systemTheme?: "light" | "dark";

    /** Available theme options */
    themes: string[];
  }
}

// CSS Module declarations
declare module "*.module.css" {
  const classes: { readonly [key: string]: string };
  export default classes;
}

declare module "*.module.scss" {
  const classes: { readonly [key: string]: string };
  export default classes;
}

// SVG imports
declare module "*.svg" {
  import React from "react";
  const SVG: React.FC<React.SVGProps<SVGSVGElement>>;
  export default SVG;
}

// Image imports
declare module "*.png" {
  const content: string;
  export default content;
}

declare module "*.jpg" {
  const content: string;
  export default content;
}

declare module "*.jpeg" {
  const content: string;
  export default content;
}

declare module "*.webp" {
  const content: string;
  export default content;
}

// Markdown imports
declare module "*.md" {
  const content: string;
  export default content;
}

// JSON imports with type safety
declare module "*.json" {
  const value: unknown;
  export default value;
}

// Global utility types available everywhere
declare global {
  /**
   * Make all properties optional except specified keys.
   */
  type PartialExcept<T, K extends keyof T> = Partial<T> & Pick<T, K>;

  /**
   * Exclude null and undefined from T.
   */
  type NonNullable<T> = Exclude<T, null | undefined>;

  /**
   * ValueOf utility type.
   */
  type ValueOf<T> = T[keyof T];
}

export {};
```

#### types/index.ts

```typescript
/**
 * Central export point for all type definitions.
 * Import types from this file for consistency.
 *
 * @example
 * import type { PostData, BlogListProps } from '@/types';
 */

// Post types
export type {
  PostFrontmatter,
  PostData,
  PostMetadata,
  PostsByTag,
  TagInfo,
  SortOption,
  BlogFilters,
} from "./post";

export { isPostFrontmatter, isValidISODate } from "./post";

// Site types
export type {
  SiteConfig,
  AuthorInfo,
  SocialLinks,
  NavigationLink,
  SEOConfig,
  ThemeConfig,
} from "./site";

// Component types
export type {
  BlogListProps,
  PostItemProps,
  BlogSearchProps,
  TagFilterProps,
  SortDropdownProps,
  BlogStatsProps,
  EmptyStateProps,
  ThemeToggleProps,
  WithChildren,
  WithClassName,
  InteractiveProps,
} from "./components";

// API types
export type { ApiResponse, PaginatedResponse, ApiError } from "./api";

export { isApiResponse } from "./api";

// Utility types and functions
export type {
  DeepReadonly,
  DeepPartial,
  RequireAtLeastOne,
  RequireOnlyOne,
  Optional,
  Prettify,
  Awaited,
  Mutable,
  ArrayElement,
} from "./utils";

export {
  assertNever,
  typedKeys,
  typedEntries,
  safeJsonParse,
  isDefined,
  isObject,
  isNonEmptyString,
} from "./utils";
```

### Verification Steps

```bash
# 1. Create types directory
mkdir -p types

# 2. Create all type files
# (create each file from above)

# 3. Check for errors
pnpm tsc --noEmit

# 4. Verify imports work
# Create a test file that imports from @/types
```

**Success Criteria:**

- ✅ All type files compile without errors
- ✅ Path alias @/types/\* works correctly
- ✅ IDE provides autocomplete for all types
- ✅ Circular dependency check passes

---

## 3. Type Guards & Runtime Validation

### Type Guard Patterns

**Priority: SHOULD-HAVE**
**Time Estimate: 1 hour**
**Risk: Low** - Improves runtime safety

#### lib/type-guards.ts

```typescript
import type { PostFrontmatter, PostData } from "@/types";

/**
 * Type guard for unknown values that might be PostData.
 * Use this when parsing external data or API responses.
 */
export function isPostData(data: unknown): data is PostData {
  if (typeof data !== "object" || data === null) return false;

  const obj = data as Record<string, unknown>;

  // Check required fields
  const hasRequiredFields =
    typeof obj.slug === "string" &&
    typeof obj.title === "string" &&
    typeof obj.date === "string" &&
    typeof obj.excerpt === "string" &&
    typeof obj.tag === "string" &&
    typeof obj.contentHtml === "string" &&
    typeof obj.readingTime === "number" &&
    typeof obj.url === "string" &&
    typeof obj.isoDate === "string" &&
    typeof obj.wordCount === "number";

  if (!hasRequiredFields) return false;

  // Validate date
  if (!(obj.dateObject instanceof Date)) return false;
  if (isNaN(obj.dateObject.getTime())) return false;

  // Check optional fields if present
  if (obj.author !== undefined && typeof obj.author !== "string") return false;
  if (obj.featuredImage !== undefined && typeof obj.featuredImage !== "string")
    return false;
  if (obj.draft !== undefined && typeof obj.draft !== "boolean") return false;

  return true;
}

/**
 * Validate and parse post frontmatter with detailed error messages.
 * Throws with specific error if validation fails.
 */
export function validatePostFrontmatter(
  data: unknown,
  filename: string,
): PostFrontmatter {
  if (typeof data !== "object" || data === null) {
    throw new Error(
      `Invalid frontmatter in ${filename}: Expected object, got ${typeof data}`,
    );
  }

  const obj = data as Record<string, unknown>;
  const errors: string[] = [];

  // Validate required fields
  if (typeof obj.title !== "string" || obj.title.trim() === "") {
    errors.push("title must be a non-empty string");
  }

  if (typeof obj.date !== "string") {
    errors.push("date must be a string");
  } else if (!/^\d{4}-\d{2}-\d{2}$/.test(obj.date)) {
    errors.push("date must be in YYYY-MM-DD format");
  } else {
    const dateObj = new Date(obj.date);
    if (isNaN(dateObj.getTime())) {
      errors.push("date must be a valid date");
    }
  }

  if (typeof obj.excerpt !== "string" || obj.excerpt.trim() === "") {
    errors.push("excerpt must be a non-empty string");
  }

  if (typeof obj.tag !== "string" || obj.tag.trim() === "") {
    errors.push("tag must be a non-empty string");
  }

  // Validate optional fields
  if (obj.author !== undefined && typeof obj.author !== "string") {
    errors.push("author must be a string");
  }

  if (obj.readingTime !== undefined && typeof obj.readingTime !== "number") {
    errors.push("readingTime must be a number");
  }

  if (
    obj.featuredImage !== undefined &&
    typeof obj.featuredImage !== "string"
  ) {
    errors.push("featuredImage must be a string");
  }

  if (obj.draft !== undefined && typeof obj.draft !== "boolean") {
    errors.push("draft must be a boolean");
  }

  if (errors.length > 0) {
    throw new Error(
      `Invalid frontmatter in ${filename}:\n  - ${errors.join("\n  - ")}`,
    );
  }

  return obj as PostFrontmatter;
}

/**
 * Safe array filter that preserves type narrowing.
 */
export function filterDefined<T>(array: (T | null | undefined)[]): T[] {
  return array.filter((item): item is T => item !== null && item !== undefined);
}

/**
 * Type guard for checking if a value is an array of a specific type.
 */
export function isArrayOf<T>(
  value: unknown,
  guard: (item: unknown) => item is T,
): value is T[] {
  return Array.isArray(value) && value.every(guard);
}

/**
 * Type guard for checking if a value is a record with string keys.
 */
export function isStringRecord(
  value: unknown,
): value is Record<string, unknown> {
  if (typeof value !== "object" || value === null) return false;
  return Object.keys(value).every((key) => typeof key === "string");
}

/**
 * Parse JSON safely with type validation.
 */
export function parseJsonSafely<T>(
  json: string,
  validator: (data: unknown) => data is T,
  errorMessage = "Invalid JSON data",
): T {
  try {
    const parsed = JSON.parse(json);
    if (!validator(parsed)) {
      throw new Error(errorMessage);
    }
    return parsed;
  } catch (error) {
    throw new Error(
      `${errorMessage}: ${error instanceof Error ? error.message : "Unknown error"}`,
    );
  }
}

/**
 * Assert that a condition is true, otherwise throw.
 * Useful for narrowing types in complex conditionals.
 */
export function assert(
  condition: unknown,
  message = "Assertion failed",
): asserts condition {
  if (!condition) {
    throw new Error(message);
  }
}

/**
 * Assert that a value is defined (not null or undefined).
 */
export function assertDefined<T>(
  value: T | null | undefined,
  message = "Value must be defined",
): asserts value is T {
  if (value === null || value === undefined) {
    throw new Error(message);
  }
}
```

### Usage Examples

```typescript
// Example 1: Validating frontmatter
import { validatePostFrontmatter } from "@/lib/type-guards";
import matter from "gray-matter";

try {
  const fileContent = fs.readFileSync(filePath, "utf8");
  const { data } = matter(fileContent);
  const frontmatter = validatePostFrontmatter(data, filePath);
  // frontmatter is now typed as PostFrontmatter
} catch (error) {
  console.error(error.message); // Detailed error message
}

// Example 2: Safe filtering
import { filterDefined } from "@/lib/type-guards";

const posts: (PostData | null)[] = await Promise.all(
  slugs.map((slug) => getPost(slug).catch(() => null)),
);

const validPosts = filterDefined(posts); // Type: PostData[]

// Example 3: Array type checking
import { isArrayOf, isPostData } from "@/lib/type-guards";

function processApiResponse(data: unknown) {
  if (isArrayOf(data, isPostData)) {
    // data is now PostData[]
    return data.map((post) => post.title);
  }
  throw new Error("Invalid response format");
}

// Example 4: Assertions for type narrowing
import { assertDefined } from "@/lib/type-guards";

function getPostTitle(post: PostData | undefined): string {
  assertDefined(post, "Post not found");
  // post is now PostData (not undefined)
  return post.title;
}
```

---

## 4. Implementation Guide

### Step-by-Step Installation

**Priority: MUST-HAVE**
**Time Estimate: 2-3 hours**
**Risk: Low** - Incremental, testable changes

#### Phase 1: Update tsconfig.json (30 min)

```bash
# 1. Backup current config
cp tsconfig.json tsconfig.json.backup

# 2. Replace with new config
# (paste enhanced tsconfig.json from section 1)

# 3. Check for new errors
pnpm tsc --noEmit

# 4. Fix errors incrementally
# Common issues:
# - noUncheckedIndexedAccess: Add null checks for array access
# - noImplicitReturns: Add explicit returns
# - noUnusedLocals: Remove or prefix with _ for intentionally unused vars
```

**Expected Errors:** 10-30 new type errors
**Fix Strategy:** Address highest priority errors first (red squiggles in lib/ and app/)

#### Phase 2: Create Type Definitions (1 hour)

```bash
# 1. Create types directory
mkdir -p types

# 2. Create all type files
touch types/index.ts types/post.ts types/site.ts types/api.ts
touch types/components.ts types/utils.ts types/global.d.ts

# 3. Copy type definitions from section 2

# 4. Verify no circular dependencies
pnpm tsc --noEmit

# 5. Update imports in existing files
# Before: import { PostData } from '../lib/posts'
# After:  import type { PostData } from '@/types'
```

#### Phase 3: Add Type Guards (1 hour)

```bash
# 1. Create type guards file
touch lib/type-guards.ts

# 2. Add type guard functions from section 3

# 3. Update lib/posts.ts to use type guards
# Replace manual validation with validatePostFrontmatter()

# 4. Test with invalid markdown files
```

#### Phase 4: Verification & Testing (30 min)

```bash
# 1. Full type check
pnpm tsc --noEmit

# 2. Build check
pnpm build

# 3. Dev server check
pnpm dev

# 4. Manual testing
# - Browse to /blog
# - Click on posts
# - Toggle theme
# - Search and filter
# - Check for console errors
```

### Migration Checklist

- [ ] Backup current tsconfig.json
- [ ] Update tsconfig.json with new configuration
- [ ] Fix all TypeScript errors from stricter settings
- [ ] Create types/ directory structure
- [ ] Move type definitions from lib/ to types/
- [ ] Update all imports to use @/types path alias
- [ ] Create type guard functions
- [ ] Update lib/posts.ts to use type guards
- [ ] Add JSDoc comments to all exported functions
- [ ] Run full type check (pnpm tsc --noEmit)
- [ ] Run build (pnpm build)
- [ ] Test in dev mode (pnpm dev)
- [ ] Verify all pages load correctly
- [ ] Check for console errors
- [ ] Update documentation

### Common Issues & Solutions

| Issue                                | Cause                              | Solution                                             |
| ------------------------------------ | ---------------------------------- | ---------------------------------------------------- |
| `Object is possibly 'undefined'`     | `noUncheckedIndexedAccess` enabled | Add null check: `if (arr[0]) { ... }`                |
| `Not all code paths return a value`  | `noImplicitReturns` enabled        | Add explicit `return` or `throw`                     |
| `'x' is declared but never used`     | `noUnusedLocals` enabled           | Remove or prefix with `_`: `_unused`                 |
| `Cannot find module '@/types'`       | Path alias not configured          | Restart TypeScript server in IDE                     |
| `Type 'undefined' is not assignable` | `exactOptionalPropertyTypes`       | Use `prop?: string` not `prop?: string \| undefined` |
| Slow type checking                   | Large project, no cache            | Enable `incremental: true` and `skipLibCheck: true`  |

### Performance Impact

**Before:**

- Type checking: ~5-8 seconds
- Build time: ~20-25 seconds
- Cold start: ~3-5 seconds

**After:**

- Type checking: ~3-5 seconds (with incremental cache)
- Build time: ~20-25 seconds (unchanged)
- Cold start: ~3-5 seconds (unchanged)

**Net Impact:** Faster rebuilds with incremental compilation, no negative impact on production build.

---

## 5. Usage Examples

### Before & After Comparisons

#### Example 1: Post Data Handling

**Before (Loose Typing):**

```typescript
// lib/posts.ts
export function getPostData(slug: string) {
  const fullPath = path.join(postsDirectory, `${slug}.md`);
  const fileContent = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(fileContent);

  // No validation, any shape accepted
  return {
    slug,
    ...data,
    content,
  };
}
```

**After (Strong Typing):**

```typescript
// lib/posts.ts
import type { PostData, PostFrontmatter } from "@/types";
import { validatePostFrontmatter, assertDefined } from "@/lib/type-guards";

export function getPostData(slug: string): PostData {
  const fullPath = path.join(postsDirectory, `${slug}.md`);
  const fileContent = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(fileContent);

  // Validated frontmatter with specific error messages
  const frontmatter = validatePostFrontmatter(data, slug);

  // Type-safe data processing
  const processedContent = await remark().use(remarkHtml).process(content);

  const wordCount = content.split(/\s+/).length;
  const readingTime = Math.ceil(wordCount / 200);

  return {
    ...frontmatter,
    slug,
    contentHtml: processedContent.toString(),
    readingTime: frontmatter.readingTime ?? readingTime,
    url: `/blog/${frontmatter.tag}/${slug}`,
    dateObject: new Date(frontmatter.date),
    isoDate: new Date(frontmatter.date).toISOString(),
    wordCount,
  };
}
```

**Benefits:**

- ✅ Compile-time error if frontmatter shape changes
- ✅ Runtime validation with helpful error messages
- ✅ IDE autocomplete for all properties
- ✅ Type-safe date handling

#### Example 2: Component Props

**Before (Implicit Any):**

```typescript
// components/BlogList.tsx
export function BlogList({ posts, tags }) {
  // TypeScript infers 'any' for posts and tags
  const [filteredPosts, setFilteredPosts] = useState(posts);

  const handleFilter = (tag) => {
    // No type checking here
    const filtered = posts.filter(p => p.tag === tag);
    setFilteredPosts(filtered);
  };

  return (
    <div>
      {filteredPosts.map(post => (
        <PostItem key={post.id} post={post} />
      ))}
    </div>
  );
}
```

**After (Explicit Types):**

```typescript
// components/BlogList.tsx
import type { BlogListProps, PostMetadata, TagInfo } from '@/types';

export function BlogList({
  initialPosts,
  tags,
  selectedTag,
  searchQuery
}: BlogListProps): JSX.Element {
  const [filteredPosts, setFilteredPosts] = useState<PostMetadata[]>(initialPosts);

  const handleFilter = (tag: string | null): void => {
    const filtered = tag
      ? initialPosts.filter(p => p.tag === tag)
      : initialPosts;
    setFilteredPosts(filtered);
  };

  return (
    <div>
      {filteredPosts.map(post => (
        <PostItem key={post.slug} post={post} />
      ))}
    </div>
  );
}
```

**Benefits:**

- ✅ Clear prop interface
- ✅ Type-safe state management
- ✅ IDE autocomplete for all props
- ✅ Compile error if props don't match

#### Example 3: Environment Variables

**Before (Unsafe Access):**

```typescript
// app/layout.tsx
export default function RootLayout({ children }) {
  // No type checking, could be undefined
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

  return (
    <html lang="en">
      <head>
        <meta property="og:url" content={baseUrl} />
      </head>
      <body>{children}</body>
    </html>
  );
}
```

**After (Type-Safe with Fallback):**

```typescript
// app/layout.tsx
export default function RootLayout({ children }: { children: React.ReactNode }) {
  // TypeScript knows this is typed from global.d.ts
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://example.com';

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta property="og:url" content={baseUrl} />
      </head>
      <body>{children}</body>
    </html>
  );
}
```

**Benefits:**

- ✅ Autocomplete for env variables
- ✅ Type checking for valid values
- ✅ Explicit fallback for safety

#### Example 4: Array Access Safety

**Before (Unsafe):**

```typescript
function getFirstPost(posts: PostData[]) {
  // Could be undefined but TypeScript doesn't warn
  const first = posts[0];
  return first.title; // Runtime error if array is empty!
}
```

**After (Safe with noUncheckedIndexedAccess):**

```typescript
function getFirstPost(posts: PostData[]): string | undefined {
  // TypeScript knows posts[0] might be undefined
  const first = posts[0];

  if (!first) {
    return undefined;
  }

  return first.title; // Safe - first is narrowed to PostData
}

// Or with optional chaining
function getFirstPostTitle(posts: PostData[]): string {
  return posts[0]?.title ?? "No posts available";
}
```

**Benefits:**

- ✅ No runtime errors from undefined access
- ✅ Forced to handle empty array case
- ✅ More defensive code

### IDE Integration Benefits

#### Visual Studio Code

**With Enhanced TypeScript:**

1. **Autocomplete:**
   - Type `post.` → Shows all PostData properties with JSDoc comments
   - Type `import { } from '@/types'` → Shows all available types

2. **Inline Documentation:**
   - Hover over any type → See JSDoc description
   - Hover over function → See parameter types and return type

3. **Error Detection:**
   - Red squiggles for type errors before running code
   - Suggestions for quick fixes (add undefined check, add missing property)

4. **Refactoring:**
   - Rename symbol → Updates all references safely
   - Extract to function → Preserves types
   - Move to file → Auto-updates imports

5. **Go to Definition:**
   - Cmd/Ctrl + Click on type → Jump to definition
   - View all usages of a type across project

#### WebStorm / IntelliJ

Same benefits as VS Code, plus:

- Automatic import suggestions
- Safe refactoring across multiple files
- Better code navigation with type hierarchy

---

## 6. Success Criteria

### Verification Checklist

- [ ] **Zero TypeScript errors** in `pnpm tsc --noEmit`
- [ ] **All strict flags enabled** in tsconfig.json
- [ ] **Path aliases working** for @/types, @/components, @/lib
- [ ] **Type definitions complete** for all core types
- [ ] **Type guards implemented** for external data validation
- [ ] **JSDoc comments added** to all exported types and functions
- [ ] **Build succeeds** with `pnpm build`
- [ ] **Dev mode works** with `pnpm dev`
- [ ] **No runtime errors** when browsing site
- [ ] **IDE autocomplete works** for all imports

### Performance Benchmarks

| Metric           | Target | Actual |
| ---------------- | ------ | ------ |
| Type check time  | < 10s  | \_\_\_ |
| Build time       | < 30s  | \_\_\_ |
| Dev server start | < 5s   | \_\_\_ |
| Hot reload time  | < 1s   | \_\_\_ |

### Code Quality Metrics

- **Type coverage**: 100% (no implicit any)
- **Documented types**: 100% (all exports have JSDoc)
- **Type guards**: All external data sources validated
- **Path aliases**: Used consistently throughout codebase

---

## 7. Future Enhancements

### Nice-to-Have (Phase 2)

**Priority: NICE-TO-HAVE**
**Time Estimate: 2-4 hours**
**Risk: Low**

1. **Zod Schema Validation**
   - Replace type guards with Zod schemas
   - Runtime validation with parse errors
   - Auto-generate types from schemas

```typescript
import { z } from "zod";

const PostFrontmatterSchema = z.object({
  title: z.string().min(1),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  excerpt: z.string().min(1),
  tag: z.string().min(1),
  author: z.string().optional(),
  readingTime: z.number().positive().optional(),
  featuredImage: z.string().url().optional(),
  draft: z.boolean().optional(),
});

export type PostFrontmatter = z.infer<typeof PostFrontmatterSchema>;
```

2. **API Type Generation**
   - Generate types from OpenAPI/GraphQL schemas
   - Type-safe API client with tRPC

3. **Advanced Generics**
   - Generic data fetching hooks with proper typing
   - Type-safe form handlers

4. **Stricter ESLint Rules**
   - @typescript-eslint/recommended-requiring-type-checking
   - Enforce explicit return types
   - Enforce explicit parameter types

---

## 8. Dependencies & Prerequisites

### Required Packages

Already installed:

- typescript@^5.6.3
- @types/react@^19.0.0
- @types/node@^20.0.0

No additional dependencies needed for this specification.

### Optional Packages for Phase 2

```bash
# For schema validation
pnpm add zod

# For stricter linting
pnpm add -D @typescript-eslint/eslint-plugin @typescript-eslint/parser

# For generating types from schemas
pnpm add -D typescript-json-schema
```

---

## 9. Risk Assessment

| Risk                   | Impact | Mitigation                              |
| ---------------------- | ------ | --------------------------------------- |
| Breaking existing code | High   | Incremental migration, thorough testing |
| Developer resistance   | Medium | Clear documentation, pair programming   |
| Build time increase    | Low    | Incremental compilation, skipLibCheck   |
| False positive errors  | Low    | Disable specific rules if needed        |
| Learning curve         | Medium | Training session, code examples         |

**Overall Risk**: **Low** - Changes are incremental and testable

---

## 10. Timeline & Milestones

### Week 1: Foundation (4-6 hours)

- **Day 1-2**: Update tsconfig.json, fix initial errors (2-3 hours)
- **Day 3-4**: Create type definitions structure (2 hours)
- **Day 5**: Add type guards and validation (1 hour)

### Week 2: Integration (2-3 hours)

- **Day 1-2**: Update existing code to use new types (1-2 hours)
- **Day 3**: Testing and verification (1 hour)

### Week 3: Documentation & Polish (1 hour)

- **Day 1**: Update README and code comments
- **Day 2**: Team training session

**Total Estimated Time**: 7-10 hours

---

## 11. Rollback Plan

If issues arise:

1. **Immediate rollback**:

   ```bash
   cp tsconfig.json.backup tsconfig.json
   git checkout HEAD -- types/
   pnpm build
   ```

2. **Partial rollback**: Disable specific strict flags:

   ```json
   {
     "compilerOptions": {
       "noUncheckedIndexedAccess": false, // Most common issue
       "noImplicitReturns": false
       // ... other flags
     }
   }
   ```

3. **Gradual adoption**: Use `// @ts-expect-error` comments for known issues:
   ```typescript
   // @ts-expect-error - TODO: Fix this type error
   const value = legacyFunction();
   ```

---

## 12. References & Resources

### Official Documentation

- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
- [TypeScript Deep Dive](https://basarat.gitbook.io/typescript/)
- [Next.js TypeScript Guide](https://nextjs.org/docs/app/building-your-application/configuring/typescript)

### Type System Resources

- [TypeScript Utility Types](https://www.typescriptlang.org/docs/handbook/utility-types.html)
- [Advanced TypeScript Patterns](https://www.typescriptlang.org/docs/handbook/2/types-from-types.html)
- [Type Challenges](https://github.com/type-challenges/type-challenges)

### Best Practices

- [Google TypeScript Style Guide](https://google.github.io/styleguide/tsguide.html)
- [Microsoft TypeScript Guidelines](https://github.com/microsoft/TypeScript/wiki/Coding-guidelines)
- [Airbnb TypeScript Style Guide](https://github.com/airbnb/javascript)

---

## Appendix A: Full File Listing

```
project-root/
├── tsconfig.json                    # Enhanced configuration
├── types/
│   ├── index.ts                     # Central export point
│   ├── post.ts                      # Post-related types
│   ├── site.ts                      # Site configuration types
│   ├── api.ts                       # API response types
│   ├── components.ts                # Component prop types
│   ├── utils.ts                     # Utility types
│   └── global.d.ts                  # Global augmentations
├── lib/
│   ├── type-guards.ts               # Runtime validation functions
│   └── posts.ts                     # Updated with type guards
└── app/
    └── (existing files updated to use @/types)
```

---

## Appendix B: Quick Reference

### Common Path Aliases

```typescript
import type { PostData } from "@/types"; // From types/index.ts
import { validatePostFrontmatter } from "@/lib/type-guards";
import { BlogList } from "@/components/BlogList";
import { siteConfig } from "@/config/site";
```

### Common Type Patterns

```typescript
// Optional with default
type Config = {
  setting?: string; // Can be omitted
};

// Nullable vs undefined
type A = { value: string | undefined }; // Must include key with undefined value
type B = { value?: string }; // Can omit key entirely

// Discriminated unions
type Status =
  | { type: "loading" }
  | { type: "success"; data: string }
  | { type: "error"; error: Error };

// Exhaustive checks
function handleStatus(status: Status) {
  switch (status.type) {
    case "loading":
      return "Loading...";
    case "success":
      return status.data;
    case "error":
      return status.error.message;
    default:
      return assertNever(status);
  }
}
```

---

**END OF SPECIFICATION**
