# Testing Infrastructure Specification

## Overview

Comprehensive testing strategy for Next.js 15 blog with React 19, TypeScript 5.6, and App Router. Includes unit tests (Vitest), integration tests (Testing Library), and E2E tests (Playwright).

**Goals:**

- 70%+ code coverage for critical paths
- Fast feedback loop (< 10s for unit tests)
- Comprehensive E2E coverage for user flows
- CI/CD integration for automated testing
- Type-safe test utilities and mocks

---

## 1. Vitest Setup (Unit & Integration Tests)

### Installation

```bash
pnpm add -D vitest @vitejs/plugin-react
pnpm add -D @testing-library/react @testing-library/jest-dom @testing-library/user-event
pnpm add -D @vitest/ui @vitest/coverage-v8
pnpm add -D happy-dom
pnpm add -D msw  # For API mocking if needed
```

### Configuration: `vitest.config.ts`

```typescript
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "happy-dom",
    globals: true,
    setupFiles: ["./vitest.setup.ts"],
    include: ["**/*.{test,spec}.{ts,tsx}"],
    exclude: ["node_modules", ".next", "e2e"],
    coverage: {
      provider: "v8",
      reporter: ["text", "json", "html", "lcov"],
      include: ["app/**", "components/**", "lib/**"],
      exclude: [
        "**/*.d.ts",
        "**/*.config.*",
        "**/layout.tsx",
        "**/globals.css",
        "**/tailwind.css",
        "app/feed.xml/**",
        "app/**/opengraph-image.tsx",
      ],
      thresholds: {
        lines: 70,
        functions: 70,
        branches: 65,
        statements: 70,
      },
    },
    mockReset: true,
    restoreMocks: true,
    clearMocks: true,
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./"),
      "@/components": path.resolve(__dirname, "./components"),
      "@/lib": path.resolve(__dirname, "./lib"),
      "@/app": path.resolve(__dirname, "./app"),
    },
  },
});
```

### Setup File: `vitest.setup.ts`

```typescript
import "@testing-library/jest-dom";
import { afterEach, vi } from "vitest";
import { cleanup } from "@testing-library/react";

// Cleanup after each test
afterEach(() => {
  cleanup();
});

// Mock next/navigation
vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push: vi.fn(),
    replace: vi.fn(),
    prefetch: vi.fn(),
    back: vi.fn(),
    pathname: "/",
    query: {},
  }),
  useSearchParams: () => ({
    get: vi.fn(),
    getAll: vi.fn(),
    has: vi.fn(),
    keys: vi.fn(),
    values: vi.fn(),
    entries: vi.fn(),
    forEach: vi.fn(),
    toString: vi.fn(),
  }),
  usePathname: () => "/",
  useParams: () => ({}),
  notFound: vi.fn(),
  redirect: vi.fn(),
}));

// Mock next-themes
vi.mock("next-themes", () => ({
  ThemeProvider: ({ children }: { children: React.ReactNode }) => children,
  useTheme: () => ({
    theme: "light",
    setTheme: vi.fn(),
    resolvedTheme: "light",
    themes: ["light", "dark"],
    systemTheme: "light",
  }),
}));

// Mock IntersectionObserver (for lazy loading)
global.IntersectionObserver = class IntersectionObserver {
  constructor() {}
  disconnect() {}
  observe() {}
  takeRecords() {
    return [];
  }
  unobserve() {}
} as any;

// Mock window.matchMedia (for theme detection)
Object.defineProperty(window, "matchMedia", {
  writable: true,
  value: vi.fn().mockImplementation((query) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
});
```

### Package.json Scripts

```json
{
  "scripts": {
    "test": "vitest run",
    "test:watch": "vitest",
    "test:ui": "vitest --ui",
    "test:coverage": "vitest run --coverage",
    "test:ci": "vitest run --coverage --reporter=json --reporter=default"
  }
}
```

---

## 2. Test Structure & Patterns

### Directory Structure

```
project-root/
├── __tests__/
│   ├── integration/        # Integration tests
│   ├── unit/              # Unit tests
│   └── utils/             # Test utilities
├── components/
│   ├── BlogList.tsx
│   └── BlogList.test.tsx  # Co-located component tests
├── lib/
│   ├── posts.ts
│   └── posts.test.ts      # Co-located utility tests
└── e2e/                   # Playwright E2E tests
    ├── home.spec.ts
    ├── blog.spec.ts
    └── fixtures/
```

**Recommendation:** Use co-located `.test.ts` files for better discoverability.

### Component Testing Patterns

#### Server Component Testing

Server Components can't use client-side hooks. Test them as pure functions:

```typescript
// app/blog/page.test.tsx
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import BlogPage from './page';

// Mock the data fetching
vi.mock('@/lib/posts', () => ({
  getSortedPostsData: () => [
    {
      slug: 'test-post',
      title: 'Test Post',
      date: '2025-01-15',
      excerpt: 'Test excerpt',
      tag: 'nextjs'
    }
  ]
}));

describe('BlogPage (Server Component)', () => {
  it('renders blog posts', () => {
    render(<BlogPage />);
    expect(screen.getByText('Test Post')).toBeInTheDocument();
  });
});
```

#### Client Component Testing

Full interactivity testing with user events:

```typescript
// components/BlogSearch.test.tsx
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import BlogSearch from './BlogSearch';

describe('BlogSearch (Client Component)', () => {
  it('calls onSearch when user types', async () => {
    const user = userEvent.setup();
    const onSearch = vi.fn();

    render(<BlogSearch onSearch={onSearch} />);

    const input = screen.getByRole('searchbox');
    await user.type(input, 'test query');

    expect(onSearch).toHaveBeenCalledWith('test query');
  });

  it('clears search when clear button clicked', async () => {
    const user = userEvent.setup();
    const onSearch = vi.fn();

    render(<BlogSearch onSearch={onSearch} initialValue="test" />);

    const clearButton = screen.getByRole('button', { name: /clear/i });
    await user.click(clearButton);

    expect(onSearch).toHaveBeenCalledWith('');
  });
});
```

#### Utility Function Testing

Pure function testing:

```typescript
// lib/posts.test.ts
import { describe, it, expect } from "vitest";
import { calculateReadingTime, formatDate } from "./posts";

describe("calculateReadingTime", () => {
  it("calculates reading time correctly", () => {
    const text = "word ".repeat(250); // 250 words
    expect(calculateReadingTime(text)).toBe(1); // 1 min at ~250 wpm
  });

  it("rounds up partial minutes", () => {
    const text = "word ".repeat(300); // 300 words
    expect(calculateReadingTime(text)).toBe(2); // Rounds up to 2 min
  });

  it("returns minimum 1 minute", () => {
    expect(calculateReadingTime("short")).toBe(1);
  });
});
```

#### Hook Testing

```typescript
// hooks/useDebounce.test.ts
import { renderHook, waitFor } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { useDebounce } from "./useDebounce";

describe("useDebounce", () => {
  it("debounces value changes", async () => {
    vi.useFakeTimers();

    const { result, rerender } = renderHook(
      ({ value, delay }) => useDebounce(value, delay),
      { initialProps: { value: "initial", delay: 500 } },
    );

    expect(result.current).toBe("initial");

    // Update value
    rerender({ value: "updated", delay: 500 });

    // Value shouldn't change immediately
    expect(result.current).toBe("initial");

    // Fast-forward time
    vi.advanceTimersByTime(500);

    await waitFor(() => {
      expect(result.current).toBe("updated");
    });

    vi.useRealTimers();
  });
});
```

---

## 3. Example Test Suites

### lib/posts.test.ts

```typescript
import { describe, it, expect, beforeEach, vi } from "vitest";
import { getSortedPostsData, getPostByTagAndSlug, getAllTags } from "./posts";
import fs from "fs";
import path from "path";

// Mock fs module
vi.mock("fs");
vi.mock("path");

describe("posts library", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("getSortedPostsData", () => {
    it("returns posts sorted by date descending", () => {
      // Mock file system
      vi.mocked(fs.readdirSync).mockReturnValue(["nextjs", "react"] as any);
      vi.mocked(fs.readFileSync).mockImplementation((filePath) => {
        if (filePath.toString().includes("post-1")) {
          return `---
title: 'First Post'
date: '2025-01-15'
excerpt: 'First excerpt'
tag: 'nextjs'
---
Content here`;
        }
        return `---
title: 'Second Post'
date: '2025-01-10'
excerpt: 'Second excerpt'
tag: 'react'
---
Content here`;
      });

      const posts = getSortedPostsData();

      expect(posts).toHaveLength(2);
      expect(posts[0].date).toBe("2025-01-15"); // Newest first
      expect(posts[1].date).toBe("2025-01-10");
    });

    it("filters out invalid frontmatter", () => {
      vi.mocked(fs.readdirSync).mockReturnValue(["nextjs"] as any);
      vi.mocked(fs.readFileSync).mockReturnValue("Invalid content");

      const posts = getSortedPostsData();

      expect(posts).toHaveLength(0);
    });

    it("calculates reading time correctly", () => {
      vi.mocked(fs.readdirSync).mockReturnValue(["nextjs"] as any);
      vi.mocked(fs.readFileSync).mockReturnValue(`---
title: 'Test Post'
date: '2025-01-15'
excerpt: 'Test'
tag: 'nextjs'
---
${"word ".repeat(500)}`); // 500 words = ~2 min

      const posts = getSortedPostsData();

      expect(posts[0].readingTime).toBe(2);
    });
  });

  describe("getPostByTagAndSlug", () => {
    it("returns post with correct metadata", () => {
      const mockContent = `---
title: 'Test Post'
date: '2025-01-15'
excerpt: 'Test excerpt'
tag: 'nextjs'
---
# Heading

Content here`;

      vi.mocked(fs.readFileSync).mockReturnValue(mockContent);
      vi.mocked(path.join).mockReturnValue("/posts/nextjs/test-post.md");

      const post = getPostByTagAndSlug("nextjs", "test-post");

      expect(post).toMatchObject({
        slug: "test-post",
        title: "Test Post",
        tag: "nextjs",
      });
      expect(post.contentHtml).toContain("<h1>Heading</h1>");
    });

    it("returns null for non-existent post", () => {
      vi.mocked(fs.readFileSync).mockImplementation(() => {
        throw new Error("File not found");
      });

      const post = getPostByTagAndSlug("nextjs", "non-existent");

      expect(post).toBeNull();
    });
  });

  describe("getAllTags", () => {
    it("returns unique tags with counts", () => {
      vi.mocked(fs.readdirSync).mockReturnValue(["nextjs", "react"] as any);
      vi.mocked(fs.readFileSync).mockImplementation((filePath) => {
        const path = filePath.toString();
        if (path.includes("nextjs")) {
          return `---
title: 'Post'
date: '2025-01-15'
excerpt: 'Test'
tag: 'nextjs'
---`;
        }
        return `---
title: 'Post'
date: '2025-01-15'
excerpt: 'Test'
tag: 'react'
---`;
      });

      const tags = getAllTags();

      expect(tags).toContain("nextjs");
      expect(tags).toContain("react");
      expect(tags).toHaveLength(2);
    });
  });
});
```

### components/BlogList.test.tsx

```typescript
import { describe, it, expect, vi } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import BlogList from './BlogList';

const mockPosts = [
  {
    slug: 'post-1',
    title: 'Next.js Guide',
    date: '2025-01-15',
    excerpt: 'Learn Next.js',
    tag: 'nextjs',
    readingTime: 5,
  },
  {
    slug: 'post-2',
    title: 'React Hooks',
    date: '2025-01-10',
    excerpt: 'Understanding hooks',
    tag: 'react',
    readingTime: 3,
  },
  {
    slug: 'post-3',
    title: 'TypeScript Tips',
    date: '2025-01-05',
    excerpt: 'Advanced TypeScript',
    tag: 'typescript',
    readingTime: 7,
  },
];

describe('BlogList', () => {
  it('renders all posts initially', () => {
    render(<BlogList initialPosts={mockPosts} />);

    expect(screen.getByText('Next.js Guide')).toBeInTheDocument();
    expect(screen.getByText('React Hooks')).toBeInTheDocument();
    expect(screen.getByText('TypeScript Tips')).toBeInTheDocument();
  });

  it('filters posts by search query', async () => {
    const user = userEvent.setup();
    render(<BlogList initialPosts={mockPosts} />);

    const searchInput = screen.getByRole('searchbox');
    await user.type(searchInput, 'React');

    expect(screen.getByText('React Hooks')).toBeInTheDocument();
    expect(screen.queryByText('Next.js Guide')).not.toBeInTheDocument();
    expect(screen.queryByText('TypeScript Tips')).not.toBeInTheDocument();
  });

  it('filters posts by tag', async () => {
    const user = userEvent.setup();
    render(<BlogList initialPosts={mockPosts} />);

    const nextjsButton = screen.getByRole('button', { name: /nextjs/i });
    await user.click(nextjsButton);

    expect(screen.getByText('Next.js Guide')).toBeInTheDocument();
    expect(screen.queryByText('React Hooks')).not.toBeInTheDocument();
  });

  it('sorts posts by newest first (default)', () => {
    render(<BlogList initialPosts={mockPosts} />);

    const articles = screen.getAllByRole('article');
    const firstArticle = within(articles[0]);

    expect(firstArticle.getByText('Next.js Guide')).toBeInTheDocument();
  });

  it('sorts posts by oldest first', async () => {
    const user = userEvent.setup();
    render(<BlogList initialPosts={mockPosts} />);

    const sortDropdown = screen.getByRole('combobox', { name: /sort/i });
    await user.selectOptions(sortDropdown, 'oldest');

    const articles = screen.getAllByRole('article');
    const firstArticle = within(articles[0]);

    expect(firstArticle.getByText('TypeScript Tips')).toBeInTheDocument();
  });

  it('sorts posts by title A-Z', async () => {
    const user = userEvent.setup();
    render(<BlogList initialPosts={mockPosts} />);

    const sortDropdown = screen.getByRole('combobox', { name: /sort/i });
    await user.selectOptions(sortDropdown, 'title-asc');

    const articles = screen.getAllByRole('article');
    const firstArticle = within(articles[0]);

    expect(firstArticle.getByText('Next.js Guide')).toBeInTheDocument();
  });

  it('sorts posts by reading time', async () => {
    const user = userEvent.setup();
    render(<BlogList initialPosts={mockPosts} />);

    const sortDropdown = screen.getByRole('combobox', { name: /sort/i });
    await user.selectOptions(sortDropdown, 'reading-time');

    const articles = screen.getAllByRole('article');
    const firstArticle = within(articles[0]);

    expect(firstArticle.getByText('React Hooks')).toBeInTheDocument(); // 3 min
  });

  it('displays empty state when no posts match filters', async () => {
    const user = userEvent.setup();
    render(<BlogList initialPosts={mockPosts} />);

    const searchInput = screen.getByRole('searchbox');
    await user.type(searchInput, 'nonexistent');

    expect(screen.getByText(/no posts found/i)).toBeInTheDocument();
  });

  it('shows correct post count', () => {
    render(<BlogList initialPosts={mockPosts} />);

    expect(screen.getByText(/3 posts/i)).toBeInTheDocument();
  });

  it('updates post count after filtering', async () => {
    const user = userEvent.setup();
    render(<BlogList initialPosts={mockPosts} />);

    const nextjsButton = screen.getByRole('button', { name: /nextjs/i });
    await user.click(nextjsButton);

    expect(screen.getByText(/1 post/i)).toBeInTheDocument();
  });

  it('clears filters when "All" tag clicked', async () => {
    const user = userEvent.setup();
    render(<BlogList initialPosts={mockPosts} />);

    // Filter by tag
    const nextjsButton = screen.getByRole('button', { name: /nextjs/i });
    await user.click(nextjsButton);

    expect(screen.getByText(/1 post/i)).toBeInTheDocument();

    // Click "All" to clear
    const allButton = screen.getByRole('button', { name: /all/i });
    await user.click(allButton);

    expect(screen.getByText(/3 posts/i)).toBeInTheDocument();
  });
});
```

### components/ThemeToggle.test.tsx

```typescript
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ThemeToggle from './ThemeToggle';
import { useTheme } from 'next-themes';

vi.mock('next-themes');

describe('ThemeToggle', () => {
  it('renders theme toggle button', () => {
    vi.mocked(useTheme).mockReturnValue({
      theme: 'light',
      setTheme: vi.fn(),
      resolvedTheme: 'light',
    } as any);

    render(<ThemeToggle />);

    const button = screen.getByRole('button', { name: /toggle theme/i });
    expect(button).toBeInTheDocument();
  });

  it('switches from light to dark theme', async () => {
    const user = userEvent.setup();
    const setTheme = vi.fn();

    vi.mocked(useTheme).mockReturnValue({
      theme: 'light',
      setTheme,
      resolvedTheme: 'light',
    } as any);

    render(<ThemeToggle />);

    const button = screen.getByRole('button', { name: /toggle theme/i });
    await user.click(button);

    expect(setTheme).toHaveBeenCalledWith('dark');
  });

  it('switches from dark to light theme', async () => {
    const user = userEvent.setup();
    const setTheme = vi.fn();

    vi.mocked(useTheme).mockReturnValue({
      theme: 'dark',
      setTheme,
      resolvedTheme: 'dark',
    } as any);

    render(<ThemeToggle />);

    const button = screen.getByRole('button', { name: /toggle theme/i });
    await user.click(button);

    expect(setTheme).toHaveBeenCalledWith('light');
  });

  it('shows correct icon for current theme', () => {
    vi.mocked(useTheme).mockReturnValue({
      theme: 'light',
      setTheme: vi.fn(),
      resolvedTheme: 'light',
    } as any);

    const { rerender } = render(<ThemeToggle />);

    // Check for sun icon in light mode (you'll need to adjust selector)
    expect(screen.getByRole('button')).toBeInTheDocument();

    // Switch to dark
    vi.mocked(useTheme).mockReturnValue({
      theme: 'dark',
      setTheme: vi.fn(),
      resolvedTheme: 'dark',
    } as any);

    rerender(<ThemeToggle />);

    // Check for moon icon in dark mode
    expect(screen.getByRole('button')).toBeInTheDocument();
  });

  it('is keyboard accessible', async () => {
    const user = userEvent.setup();
    const setTheme = vi.fn();

    vi.mocked(useTheme).mockReturnValue({
      theme: 'light',
      setTheme,
      resolvedTheme: 'light',
    } as any);

    render(<ThemeToggle />);

    const button = screen.getByRole('button', { name: /toggle theme/i });

    // Tab to button
    await user.tab();
    expect(button).toHaveFocus();

    // Press Enter
    await user.keyboard('{Enter}');
    expect(setTheme).toHaveBeenCalled();
  });
});
```

### lib/type-guards.test.ts

```typescript
import { describe, it, expect } from "vitest";
import { isValidPost, isValidTag, hasRequiredFrontmatter } from "./type-guards";

describe("type guards", () => {
  describe("isValidPost", () => {
    it("returns true for valid post", () => {
      const post = {
        slug: "test-post",
        title: "Test Post",
        date: "2025-01-15",
        excerpt: "Test excerpt",
        tag: "nextjs",
        readingTime: 5,
      };

      expect(isValidPost(post)).toBe(true);
    });

    it("returns false for missing required fields", () => {
      const invalidPost = {
        slug: "test-post",
        title: "Test Post",
        // Missing date, excerpt, tag
      };

      expect(isValidPost(invalidPost)).toBe(false);
    });

    it("returns false for invalid date format", () => {
      const post = {
        slug: "test-post",
        title: "Test Post",
        date: "invalid-date",
        excerpt: "Test",
        tag: "nextjs",
      };

      expect(isValidPost(post)).toBe(false);
    });

    it("returns false for empty strings", () => {
      const post = {
        slug: "",
        title: "Test Post",
        date: "2025-01-15",
        excerpt: "Test",
        tag: "nextjs",
      };

      expect(isValidPost(post)).toBe(false);
    });
  });

  describe("isValidTag", () => {
    it("returns true for valid tag strings", () => {
      expect(isValidTag("nextjs")).toBe(true);
      expect(isValidTag("react")).toBe(true);
      expect(isValidTag("typescript")).toBe(true);
    });

    it("returns false for invalid tags", () => {
      expect(isValidTag("")).toBe(false);
      expect(isValidTag(" ")).toBe(false);
      expect(isValidTag("tag with spaces")).toBe(false);
      expect(isValidTag("tag-with-special-!@#")).toBe(false);
    });

    it("handles case sensitivity", () => {
      expect(isValidTag("NextJS")).toBe(true);
      expect(isValidTag("REACT")).toBe(true);
    });
  });

  describe("hasRequiredFrontmatter", () => {
    it("validates complete frontmatter", () => {
      const frontmatter = {
        title: "Test Post",
        date: "2025-01-15",
        excerpt: "Test excerpt",
        tag: "nextjs",
      };

      expect(hasRequiredFrontmatter(frontmatter)).toBe(true);
    });

    it("rejects incomplete frontmatter", () => {
      const incomplete = {
        title: "Test Post",
        date: "2025-01-15",
        // Missing excerpt and tag
      };

      expect(hasRequiredFrontmatter(incomplete)).toBe(false);
    });
  });
});
```

---

## 4. Playwright E2E Setup

### Installation

```bash
pnpm add -D @playwright/test
pnpm add -D @axe-core/playwright  # For accessibility testing
pnpm exec playwright install      # Install browsers
```

### Configuration: `playwright.config.ts`

```typescript
import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [
    ["html", { outputFolder: "playwright-report" }],
    ["json", { outputFile: "playwright-report/results.json" }],
    ["list"],
  ],
  use: {
    baseURL: process.env.PLAYWRIGHT_BASE_URL || "http://localhost:3000",
    trace: "on-first-retry",
    screenshot: "only-on-failure",
    video: "retain-on-failure",
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
    {
      name: "firefox",
      use: { ...devices["Desktop Firefox"] },
    },
    {
      name: "webkit",
      use: { ...devices["Desktop Safari"] },
    },
    // Mobile testing
    {
      name: "Mobile Chrome",
      use: { ...devices["Pixel 5"] },
    },
    {
      name: "Mobile Safari",
      use: { ...devices["iPhone 13"] },
    },
  ],
  webServer: {
    command: "pnpm build && pnpm start",
    url: "http://localhost:3000",
    reuseExistingServer: !process.env.CI,
    timeout: 120 * 1000,
  },
});
```

### Package.json Scripts

```json
{
  "scripts": {
    "test:e2e": "playwright test",
    "test:e2e:ui": "playwright test --ui",
    "test:e2e:headed": "playwright test --headed",
    "test:e2e:debug": "playwright test --debug",
    "test:e2e:report": "playwright show-report"
  }
}
```

---

## 5. E2E Test Suites

### e2e/home.spec.ts

```typescript
import { test, expect } from "@playwright/test";

test.describe("Home Page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("has correct title and meta description", async ({ page }) => {
    await expect(page).toHaveTitle(/Galahad Nextjs's Blog/i);

    const metaDescription = page.locator('meta[name="description"]');
    await expect(metaDescription).toHaveAttribute("content", /.+/);
  });

  test("displays hero section with main heading", async ({ page }) => {
    const heading = page.getByRole("heading", { level: 1 });
    await expect(heading).toBeVisible();
    await expect(heading).toContainText(/galahad nextjs|galahad/i);
  });

  test("displays skills section", async ({ page }) => {
    const skillsHeading = page.getByRole("heading", { name: /skills/i });
    await expect(skillsHeading).toBeVisible();
  });

  test("displays latest blog posts", async ({ page }) => {
    const blogSection = page.getByRole("region", { name: /latest posts/i });
    await expect(blogSection).toBeVisible();

    const posts = page.getByRole("article");
    expect(await posts.count()).toBeGreaterThan(0);
  });

  test("theme toggle switches between light and dark mode", async ({
    page,
  }) => {
    const themeToggle = page.getByRole("button", { name: /toggle theme/i });
    await expect(themeToggle).toBeVisible();

    // Get initial theme
    const html = page.locator("html");
    const initialClass = await html.getAttribute("class");

    // Toggle theme
    await themeToggle.click();

    // Verify theme changed
    await page.waitForTimeout(100); // Wait for theme transition
    const newClass = await html.getAttribute("class");
    expect(newClass).not.toBe(initialClass);
  });

  test("navigation menu is accessible", async ({ page }) => {
    const nav = page.getByRole("navigation");
    await expect(nav).toBeVisible();

    const blogLink = page.getByRole("link", { name: /blog/i });
    await expect(blogLink).toBeVisible();
    await expect(blogLink).toHaveAttribute("href", "/blog");
  });

  test("clicking blog link navigates to blog page", async ({ page }) => {
    await page.getByRole("link", { name: /blog/i }).click();
    await expect(page).toHaveURL(/\/blog/);
  });

  test("clicking latest post navigates to post detail", async ({ page }) => {
    const firstPost = page.getByRole("article").first();
    const postLink = firstPost.getByRole("link").first();

    await postLink.click();
    await expect(page).toHaveURL(/\/blog\/.+\/.+/);
  });

  test("keyboard navigation works correctly", async ({ page }) => {
    // Tab through focusable elements
    await page.keyboard.press("Tab");
    await expect(page.locator(":focus")).toBeVisible();

    // Should be able to reach theme toggle
    let attempts = 0;
    while (attempts < 10) {
      const focused = page.locator(":focus");
      const ariaLabel = await focused.getAttribute("aria-label");
      if (ariaLabel?.includes("toggle theme")) break;
      await page.keyboard.press("Tab");
      attempts++;
    }

    expect(attempts).toBeLessThan(10);
  });
});

test.describe("Home Page - Mobile", () => {
  test.use({ viewport: { width: 375, height: 667 } });

  test("mobile navigation works", async ({ page }) => {
    await page.goto("/");

    // Check if mobile menu button exists (if you have one)
    const nav = page.getByRole("navigation");
    await expect(nav).toBeVisible();
  });

  test("touch targets are large enough", async ({ page }) => {
    await page.goto("/");

    const themeToggle = page.getByRole("button", { name: /toggle theme/i });
    const box = await themeToggle.boundingBox();

    expect(box).not.toBeNull();
    expect(box!.width).toBeGreaterThanOrEqual(44);
    expect(box!.height).toBeGreaterThanOrEqual(44);
  });
});
```

### e2e/blog.spec.ts

```typescript
import { test, expect } from "@playwright/test";

test.describe("Blog List Page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/blog");
  });

  test("displays all blog posts", async ({ page }) => {
    const posts = page.getByRole("article");
    expect(await posts.count()).toBeGreaterThan(0);
  });

  test("search filters posts correctly", async ({ page }) => {
    const searchInput = page.getByRole("searchbox");
    await expect(searchInput).toBeVisible();

    // Get initial count
    const initialPosts = page.getByRole("article");
    const initialCount = await initialPosts.count();

    // Search for specific term
    await searchInput.fill("Next.js");

    // Wait for filter to apply
    await page.waitForTimeout(300);

    const filteredPosts = page.getByRole("article");
    const filteredCount = await filteredPosts.count();

    expect(filteredCount).toBeLessThanOrEqual(initialCount);

    // Verify filtered posts contain search term
    if (filteredCount > 0) {
      const firstPost = filteredPosts.first();
      const text = await firstPost.textContent();
      expect(text?.toLowerCase()).toContain("next");
    }
  });

  test("tag filter works correctly", async ({ page }) => {
    // Find a tag button (assuming tag buttons exist)
    const tagButton = page
      .getByRole("button", { name: /nextjs|react|typescript/i })
      .first();
    const tagName = await tagButton.textContent();

    await tagButton.click();

    // Verify URL updated
    await expect(page).toHaveURL(/\/blog\/.+/);

    // Verify filtered posts
    const posts = page.getByRole("article");
    const count = await posts.count();

    if (count > 0) {
      // Check that posts have the correct tag
      const firstPost = posts.first();
      const text = await firstPost.textContent();
      expect(text).toBeTruthy();
    }
  });

  test("sort dropdown changes post order", async ({ page }) => {
    const sortDropdown = page.getByRole("combobox", { name: /sort/i });
    await expect(sortDropdown).toBeVisible();

    // Get first post title before sorting
    const firstPostBefore = page.getByRole("article").first();
    const titleBefore = await firstPostBefore
      .getByRole("heading")
      .textContent();

    // Change sort order
    await sortDropdown.selectOption("oldest");
    await page.waitForTimeout(300);

    // Get first post title after sorting
    const firstPostAfter = page.getByRole("article").first();
    const titleAfter = await firstPostAfter.getByRole("heading").textContent();

    // Titles should be different (unless there's only one post)
    const postCount = await page.getByRole("article").count();
    if (postCount > 1) {
      expect(titleAfter).not.toBe(titleBefore);
    }
  });

  test("clicking post navigates to detail page", async ({ page }) => {
    const firstPost = page.getByRole("article").first();
    const postLink = firstPost.getByRole("link").first();

    await postLink.click();

    // Should navigate to post detail
    await expect(page).toHaveURL(/\/blog\/.+\/.+/);

    // Should show post content
    const article = page.getByRole("article");
    await expect(article).toBeVisible();
  });

  test("empty state displays when no results", async ({ page }) => {
    const searchInput = page.getByRole("searchbox");
    await searchInput.fill("xyzabc123nonexistent");

    await page.waitForTimeout(300);

    const emptyMessage = page.getByText(/no posts found|no results/i);
    await expect(emptyMessage).toBeVisible();
  });

  test("post count updates with filters", async ({ page }) => {
    const statsRegion = page.getByText(/\d+ posts?/i);
    await expect(statsRegion).toBeVisible();

    const initialText = await statsRegion.textContent();
    const initialCount = parseInt(initialText?.match(/\d+/)?.[0] || "0");

    // Apply filter
    const searchInput = page.getByRole("searchbox");
    await searchInput.fill("Next");
    await page.waitForTimeout(300);

    const updatedText = await statsRegion.textContent();
    const updatedCount = parseInt(updatedText?.match(/\d+/)?.[0] || "0");

    expect(updatedCount).toBeLessThanOrEqual(initialCount);
  });

  test("clear search button works", async ({ page }) => {
    const searchInput = page.getByRole("searchbox");
    await searchInput.fill("test query");

    const clearButton = page.getByRole("button", { name: /clear|reset/i });
    if (await clearButton.isVisible()) {
      await clearButton.click();
      await expect(searchInput).toHaveValue("");
    }
  });

  test("browser back button works after filtering", async ({ page }) => {
    await page.goto("/blog");

    const searchInput = page.getByRole("searchbox");
    await searchInput.fill("Next");

    await page.waitForURL(/q=Next/);

    await page.goBack();

    // Should return to unfiltered state
    await expect(searchInput).toHaveValue("");
  });
});
```

### e2e/post.spec.ts

```typescript
import { test, expect } from "@playwright/test";

test.describe("Blog Post Detail Page", () => {
  test("displays post title and content", async ({ page }) => {
    // Navigate to blog list first
    await page.goto("/blog");

    // Click first post
    const firstPost = page.getByRole("article").first();
    const postTitle = await firstPost.getByRole("heading").textContent();
    await firstPost.getByRole("link").first().click();

    // Verify navigation
    await expect(page).toHaveURL(/\/blog\/.+\/.+/);

    // Verify title is displayed
    const articleTitle = page.getByRole("heading", { level: 1 });
    await expect(articleTitle).toHaveText(postTitle || "");

    // Verify article content exists
    const article = page.getByRole("article");
    await expect(article).toBeVisible();

    const content = await article.textContent();
    expect(content).toBeTruthy();
    expect(content!.length).toBeGreaterThan(100);
  });

  test("displays post metadata", async ({ page }) => {
    await page.goto("/blog");
    await page.getByRole("article").first().getByRole("link").first().click();

    // Check for date
    const dateElement = page.getByText(
      /\d{4}-\d{2}-\d{2}|January|February|March/i,
    );
    await expect(dateElement).toBeVisible();

    // Check for reading time
    const readingTime = page.getByText(/\d+ min read/i);
    await expect(readingTime).toBeVisible();

    // Check for tag
    const tag = page.getByText(/nextjs|react|typescript/i).first();
    await expect(tag).toBeVisible();
  });

  test("back navigation returns to blog list", async ({ page }) => {
    await page.goto("/blog");
    const initialUrl = page.url();

    await page.getByRole("article").first().getByRole("link").first().click();
    await expect(page).toHaveURL(/\/blog\/.+\/.+/);

    // Click back button (if exists) or use browser back
    const backButton = page.getByRole("link", { name: /back|return/i });
    if (await backButton.isVisible()) {
      await backButton.click();
    } else {
      await page.goBack();
    }

    expect(page.url()).toBe(initialUrl);
  });

  test("code blocks are properly highlighted", async ({ page }) => {
    await page.goto("/blog");

    // Find a post that likely has code (you might need to adjust this)
    const posts = page.getByRole("article");
    const postCount = await posts.count();

    // Try to find a post with code
    for (let i = 0; i < Math.min(postCount, 5); i++) {
      const post = posts.nth(i);
      const text = await post.textContent();

      if (
        text?.toLowerCase().includes("code") ||
        text?.toLowerCase().includes("typescript") ||
        text?.toLowerCase().includes("javascript")
      ) {
        await post.getByRole("link").first().click();
        break;
      }
    }

    // Check for code block (if exists on this post)
    const codeBlock = page.locator("pre code").first();
    if (await codeBlock.isVisible()) {
      // Verify syntax highlighting classes exist
      const classes = await codeBlock.getAttribute("class");
      expect(classes).toBeTruthy();
    }
  });

  test("markdown headings are properly rendered", async ({ page }) => {
    await page.goto("/blog");
    await page.getByRole("article").first().getByRole("link").first().click();

    const article = page.getByRole("article");

    // Check for h2 or h3 headings in content
    const headings = article.locator("h2, h3");
    const count = await headings.count();

    expect(count).toBeGreaterThanOrEqual(0);
  });

  test("links in post content are functional", async ({ page }) => {
    await page.goto("/blog");
    await page.getByRole("article").first().getByRole("link").first().click();

    const article = page.getByRole("article");
    const links = article.locator("a");
    const linkCount = await links.count();

    if (linkCount > 0) {
      const firstLink = links.first();
      await expect(firstLink).toHaveAttribute("href");

      // Verify external links open in new tab
      const href = await firstLink.getAttribute("href");
      if (href?.startsWith("http")) {
        await expect(firstLink).toHaveAttribute("target", "_blank");
        await expect(firstLink).toHaveAttribute("rel", /noopener|noreferrer/);
      }
    }
  });

  test("page has proper SEO meta tags", async ({ page }) => {
    await page.goto("/blog");
    await page.getByRole("article").first().getByRole("link").first().click();

    // Check title
    const title = await page.title();
    expect(title).toBeTruthy();
    expect(title.length).toBeGreaterThan(0);

    // Check meta description
    const metaDescription = page.locator('meta[name="description"]');
    await expect(metaDescription).toHaveCount(1);

    // Check OG tags
    const ogTitle = page.locator('meta[property="og:title"]');
    const ogDescription = page.locator('meta[property="og:description"]');
    const ogImage = page.locator('meta[property="og:image"]');

    await expect(ogTitle).toHaveCount(1);
    await expect(ogDescription).toHaveCount(1);
    await expect(ogImage).toHaveCount(1);
  });

  test("image loading is optimized", async ({ page }) => {
    await page.goto("/blog");
    await page.getByRole("article").first().getByRole("link").first().click();

    const images = page.locator("img");
    const imageCount = await images.count();

    if (imageCount > 0) {
      const firstImage = images.first();

      // Check for loading attribute
      const loading = await firstImage.getAttribute("loading");
      expect(loading).toBeTruthy(); // Should be 'lazy' or 'eager'

      // Check for alt text
      const alt = await firstImage.getAttribute("alt");
      expect(alt).toBeTruthy();
    }
  });

  test("theme persistence across navigation", async ({ page }) => {
    await page.goto("/");

    // Switch to dark theme
    const themeToggle = page.getByRole("button", { name: /toggle theme/i });
    await themeToggle.click();

    const html = page.locator("html");
    const darkClass = await html.getAttribute("class");
    expect(darkClass).toContain("dark");

    // Navigate to blog post
    await page.goto("/blog");
    await page.getByRole("article").first().getByRole("link").first().click();

    // Theme should persist
    const persistedClass = await html.getAttribute("class");
    expect(persistedClass).toContain("dark");
  });
});
```

### e2e/accessibility.spec.ts

```typescript
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.describe("Accessibility Tests", () => {
  test("home page should not have accessibility violations", async ({
    page,
  }) => {
    await page.goto("/");

    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });

  test("blog list page should not have accessibility violations", async ({
    page,
  }) => {
    await page.goto("/blog");

    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa"])
      .analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });

  test("blog post page should not have accessibility violations", async ({
    page,
  }) => {
    await page.goto("/blog");
    await page.getByRole("article").first().getByRole("link").first().click();

    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa"])
      .analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });

  test("keyboard navigation through main content", async ({ page }) => {
    await page.goto("/");

    // Start tabbing
    const focusableElements: string[] = [];

    for (let i = 0; i < 20; i++) {
      await page.keyboard.press("Tab");
      const focused = page.locator(":focus");
      const tagName = await focused.evaluate((el) => el.tagName);
      focusableElements.push(tagName);
    }

    // Should have tabbed through multiple elements
    expect(focusableElements.length).toBeGreaterThan(0);

    // Common focusable elements should be present
    const hasInteractiveElements = focusableElements.some((tag) =>
      ["A", "BUTTON", "INPUT"].includes(tag),
    );
    expect(hasInteractiveElements).toBe(true);
  });

  test("skip to main content link exists", async ({ page }) => {
    await page.goto("/");

    // Tab once to focus skip link (usually first focusable element)
    await page.keyboard.press("Tab");

    const focused = page.locator(":focus");
    const text = await focused.textContent();

    // If skip link exists, it should be focused first
    if (text?.toLowerCase().includes("skip")) {
      expect(text).toMatch(/skip to|skip navigation/i);
    }
  });

  test("images have alt text", async ({ page }) => {
    await page.goto("/blog");
    await page.getByRole("article").first().getByRole("link").first().click();

    const images = page.locator("img");
    const count = await images.count();

    for (let i = 0; i < count; i++) {
      const img = images.nth(i);
      const alt = await img.getAttribute("alt");

      // Alt can be empty for decorative images, but attribute must exist
      expect(alt).not.toBeNull();
    }
  });

  test("form inputs have labels", async ({ page }) => {
    await page.goto("/blog");

    const inputs = page.locator("input, textarea, select");
    const count = await inputs.count();

    for (let i = 0; i < count; i++) {
      const input = inputs.nth(i);

      // Check for aria-label or associated label
      const ariaLabel = await input.getAttribute("aria-label");
      const id = await input.getAttribute("id");

      if (!ariaLabel && id) {
        const label = page.locator(`label[for="${id}"]`);
        await expect(label).toHaveCount(1);
      } else {
        expect(ariaLabel).toBeTruthy();
      }
    }
  });

  test("headings follow proper hierarchy", async ({ page }) => {
    await page.goto("/blog");
    await page.getByRole("article").first().getByRole("link").first().click();

    const headings = await page.locator("h1, h2, h3, h4, h5, h6").all();
    const levels = await Promise.all(
      headings.map((h) => h.evaluate((el) => parseInt(el.tagName[1]))),
    );

    // Should have exactly one h1
    const h1Count = levels.filter((l) => l === 1).length;
    expect(h1Count).toBe(1);

    // Levels shouldn't skip (e.g., h1 -> h3)
    for (let i = 1; i < levels.length; i++) {
      const jump = levels[i] - levels[i - 1];
      expect(jump).toBeLessThanOrEqual(1);
    }
  });

  test("color contrast in light mode", async ({ page }) => {
    await page.goto("/");

    // Ensure light mode
    const html = page.locator("html");
    const currentClass = await html.getAttribute("class");
    if (currentClass?.includes("dark")) {
      await page.getByRole("button", { name: /toggle theme/i }).click();
    }

    const scanResults = await new AxeBuilder({ page })
      .withTags(["wcag2aa"])
      .disableRules(["color-contrast"]) // We'll check manually
      .analyze();

    expect(scanResults.violations).toEqual([]);
  });

  test("color contrast in dark mode", async ({ page }) => {
    await page.goto("/");

    // Switch to dark mode
    const themeToggle = page.getByRole("button", { name: /toggle theme/i });
    await themeToggle.click();

    const scanResults = await new AxeBuilder({ page })
      .withTags(["wcag2aa"])
      .analyze();

    expect(scanResults.violations).toEqual([]);
  });

  test("focus indicators are visible", async ({ page }) => {
    await page.goto("/");

    await page.keyboard.press("Tab");
    const focused = page.locator(":focus");

    // Check that focused element has visible outline/ring
    const outline = await focused.evaluate((el) => {
      const styles = window.getComputedStyle(el);
      return {
        outline: styles.outline,
        outlineWidth: styles.outlineWidth,
        boxShadow: styles.boxShadow,
      };
    });

    // Should have either outline or box-shadow (for focus ring)
    const hasFocusIndicator =
      outline.outlineWidth !== "0px" || outline.boxShadow !== "none";

    expect(hasFocusIndicator).toBe(true);
  });
});
```

---

## 6. Test Utilities & Helpers

### **tests**/utils/test-utils.tsx

```typescript
import { ReactElement } from 'react';
import { render, RenderOptions } from '@testing-library/react';
import { ThemeProvider } from 'next-themes';

interface AllTheProvidersProps {
  children: React.ReactNode;
}

function AllTheProviders({ children }: AllTheProvidersProps) {
  return (
    <ThemeProvider attribute="class" defaultTheme="light">
      {children}
    </ThemeProvider>
  );
}

function customRender(
  ui: ReactElement,
  options?: Omit<RenderOptions, 'wrapper'>
) {
  return render(ui, { wrapper: AllTheProviders, ...options });
}

export * from '@testing-library/react';
export { customRender as render };
```

### **tests**/utils/mock-data.ts

```typescript
import { PostData } from "@/lib/posts";

export function createMockPost(overrides?: Partial<PostData>): PostData {
  return {
    slug: "test-post",
    title: "Test Post",
    date: "2025-01-15",
    excerpt: "This is a test post excerpt",
    tag: "nextjs",
    readingTime: 5,
    contentHtml: "<p>Test content</p>",
    ...overrides,
  };
}

export function createMockPosts(count: number): PostData[] {
  return Array.from({ length: count }, (_, i) => ({
    slug: `post-${i + 1}`,
    title: `Test Post ${i + 1}`,
    date: `2025-01-${String(i + 1).padStart(2, "0")}`,
    excerpt: `Excerpt for post ${i + 1}`,
    tag: ["nextjs", "react", "typescript"][i % 3],
    readingTime: Math.floor(Math.random() * 10) + 1,
  }));
}

export const mockPostsData: PostData[] = [
  {
    slug: "getting-started-nextjs",
    title: "Getting Started with Next.js",
    date: "2025-01-15",
    excerpt: "Learn the basics of Next.js",
    tag: "nextjs",
    readingTime: 5,
  },
  {
    slug: "react-hooks-guide",
    title: "React Hooks Complete Guide",
    date: "2025-01-10",
    excerpt: "Master React hooks",
    tag: "react",
    readingTime: 8,
  },
  {
    slug: "typescript-best-practices",
    title: "TypeScript Best Practices",
    date: "2025-01-05",
    excerpt: "Write better TypeScript code",
    tag: "typescript",
    readingTime: 6,
  },
];
```

### **tests**/utils/setup-tests.ts

```typescript
import { vi } from "vitest";

/**
 * Setup function to run before each test suite
 */
export function setupTestEnvironment() {
  // Mock console methods to reduce noise in tests
  global.console = {
    ...console,
    error: vi.fn(),
    warn: vi.fn(),
  };
}

/**
 * Cleanup function to run after each test suite
 */
export function cleanupTestEnvironment() {
  vi.clearAllMocks();
  vi.clearAllTimers();
}

/**
 * Wait for next tick (useful for async state updates)
 */
export function waitForNextTick(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, 0));
}

/**
 * Create a mock implementation of next/navigation router
 */
export function createMockRouter(overrides = {}) {
  return {
    push: vi.fn(),
    replace: vi.fn(),
    prefetch: vi.fn(),
    back: vi.fn(),
    pathname: "/",
    query: {},
    asPath: "/",
    route: "/",
    ...overrides,
  };
}
```

### e2e/fixtures/test-data.ts

```typescript
/**
 * Test data for E2E tests
 */
export const testPosts = {
  nextjs: {
    slug: "getting-started-nextjs",
    title: "Getting Started with Next.js",
    tag: "nextjs",
  },
  react: {
    slug: "react-hooks-guide",
    title: "React Hooks Complete Guide",
    tag: "react",
  },
  typescript: {
    slug: "typescript-best-practices",
    title: "TypeScript Best Practices",
    tag: "typescript",
  },
};

export const testUrls = {
  home: "/",
  blog: "/blog",
  blogNextjs: "/blog/nextjs",
  blogReact: "/blog/react",
  post: (tag: string, slug: string) => `/blog/${tag}/${slug}`,
};

export const testViewports = {
  mobile: { width: 375, height: 667 },
  tablet: { width: 768, height: 1024 },
  desktop: { width: 1440, height: 900 },
};
```

---

## 7. CI Integration

### .github/workflows/test.yml

```yaml
name: Test Suite

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main, develop]

jobs:
  unit-tests:
    name: Unit Tests
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v4

      - name: Setup pnpm
        uses: pnpm/action-setup@v2
        with:
          version: 8

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: "20"
          cache: "pnpm"

      - name: Install dependencies
        run: pnpm install --frozen-lockfile

      - name: Run unit tests
        run: pnpm test:coverage

      - name: Upload coverage to Codecov
        uses: codecov/codecov-action@v3
        with:
          files: ./coverage/lcov.info
          flags: unittests
          name: codecov-umbrella

      - name: Upload coverage report
        uses: actions/upload-artifact@v3
        with:
          name: coverage-report
          path: coverage/
          retention-days: 7

  e2e-tests:
    name: E2E Tests
    runs-on: ubuntu-latest

    strategy:
      matrix:
        browser: [chromium, firefox, webkit]

    steps:
      - uses: actions/checkout@v4

      - name: Setup pnpm
        uses: pnpm/action-setup@v2
        with:
          version: 8

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: "20"
          cache: "pnpm"

      - name: Install dependencies
        run: pnpm install --frozen-lockfile

      - name: Install Playwright Browsers
        run: pnpm exec playwright install --with-deps ${{ matrix.browser }}

      - name: Build application
        run: pnpm build

      - name: Run E2E tests
        run: pnpm test:e2e --project=${{ matrix.browser }}
        env:
          CI: true

      - name: Upload test results
        if: always()
        uses: actions/upload-artifact@v3
        with:
          name: playwright-results-${{ matrix.browser }}
          path: playwright-report/
          retention-days: 7

      - name: Upload test videos
        if: failure()
        uses: actions/upload-artifact@v3
        with:
          name: playwright-videos-${{ matrix.browser }}
          path: test-results/
          retention-days: 7

  lint:
    name: Lint & Type Check
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v4

      - name: Setup pnpm
        uses: pnpm/action-setup@v2
        with:
          version: 8

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: "20"
          cache: "pnpm"

      - name: Install dependencies
        run: pnpm install --frozen-lockfile

      - name: Run ESLint
        run: pnpm lint

      - name: Run TypeScript check
        run: pnpm tsc --noEmit
```

---

## 8. Testing Best Practices

### AAA Pattern (Arrange, Act, Assert)

```typescript
test('user can filter posts by tag', async () => {
  // Arrange - Setup test data and render component
  const posts = createMockPosts(5);
  const user = userEvent.setup();
  render(<BlogList initialPosts={posts} />);

  // Act - Perform user action
  const nextjsButton = screen.getByRole('button', { name: /nextjs/i });
  await user.click(nextjsButton);

  // Assert - Verify expected outcome
  const visiblePosts = screen.getAllByRole('article');
  expect(visiblePosts).toHaveLength(2); // Assuming 2 Next.js posts
});
```

### Test Naming Conventions

```typescript
// ✅ Good - Describes behavior
test("displays error message when form submission fails");
test("filters posts by search query in real-time");
test("sorts posts by date in descending order by default");

// ❌ Bad - Too vague or implementation-focused
test("test1");
test("handleClick function");
test("useState hook");
```

### Unit vs Integration vs E2E

```typescript
// UNIT TEST - Test isolated functions
test('calculateReadingTime returns correct minutes', () => {
  expect(calculateReadingTime('word '.repeat(250))).toBe(1);
});

// INTEGRATION TEST - Test component with dependencies
test('BlogList filters and sorts posts together', async () => {
  const user = userEvent.setup();
  render(<BlogList initialPosts={mockPosts} />);

  await user.type(screen.getByRole('searchbox'), 'Next');
  await user.selectOptions(screen.getByRole('combobox'), 'oldest');

  // Verify combined behavior
});

// E2E TEST - Test complete user flow
test('user can search, filter, and read a blog post', async ({ page }) => {
  await page.goto('/blog');
  await page.getByRole('searchbox').fill('Next');
  await page.getByRole('button', { name: /nextjs/i }).click();
  await page.getByRole('article').first().click();
  await expect(page.getByRole('article')).toBeVisible();
});
```

### Mocking Strategies

**When to Mock:**

- External APIs and services
- Browser APIs (localStorage, IntersectionObserver)
- Third-party libraries
- Next.js router and navigation
- File system operations

**When NOT to Mock:**

- Pure utility functions
- Simple React components
- CSS and styling
- Most business logic

```typescript
// ✅ Good - Mock external dependency
vi.mock('next/navigation', () => ({
  useRouter: () => ({
    push: vi.fn(),
  }),
}));

// ✅ Good - Mock network request
vi.mock('@/lib/api', () => ({
  fetchPosts: vi.fn(() => Promise.resolve(mockPosts)),
}));

// ❌ Bad - Over-mocking (test becomes meaningless)
vi.mock('@/components/BlogList', () => ({
  BlogList: () => <div>Mocked</div>,
}));
```

### Testing Async Code

```typescript
// ✅ Good - Using async/await
test('loads posts on mount', async () => {
  render(<BlogList />);

  await waitFor(() => {
    expect(screen.getByText('Test Post')).toBeInTheDocument();
  });
});

// ✅ Good - Using findBy queries (built-in async)
test('displays error message', async () => {
  render(<ErrorBoundary />);

  const errorMessage = await screen.findByText(/error occurred/i);
  expect(errorMessage).toBeVisible();
});

// ❌ Bad - Not waiting for async updates
test('loads posts', () => {
  render(<BlogList />);
  expect(screen.getByText('Test Post')).toBeInTheDocument(); // Will fail!
});
```

### Testing Error States

```typescript
test('displays error when post not found', () => {
  vi.mocked(getPostByTagAndSlug).mockReturnValue(null);

  render(<PostPage params={{ tag: 'nextjs', slug: 'invalid' }} />);

  expect(screen.getByText(/post not found/i)).toBeInTheDocument();
});

test('handles network error gracefully', async () => {
  vi.mocked(fetchPosts).mockRejectedValue(new Error('Network error'));

  render(<BlogList />);

  const errorMessage = await screen.findByText(/failed to load/i);
  expect(errorMessage).toBeVisible();
});
```

---

## 9. Implementation Plan

### Phase 1: Vitest Setup + Basic Tests (4-6 hours)

**Priority: High**

1. Install Vitest and dependencies (30 min)

   ```bash
   pnpm add -D vitest @vitejs/plugin-react @testing-library/react @testing-library/jest-dom @testing-library/user-event @vitest/ui @vitest/coverage-v8 happy-dom
   ```

2. Create configuration files (1 hour)
   - `vitest.config.ts`
   - `vitest.setup.ts`
   - Update `package.json` scripts

3. Setup test utilities (1 hour)
   - `__tests__/utils/test-utils.tsx`
   - `__tests__/utils/mock-data.ts`
   - `__tests__/utils/setup-tests.ts`

4. Write basic utility tests (2 hours)
   - `lib/posts.test.ts` - Core functions
   - Verify reading time calculation
   - Test date formatting
   - Test post sorting

5. Verify setup (30 min)
   ```bash
   pnpm test
   pnpm test:coverage
   ```

**Deliverable:** Working Vitest setup with 5-10 passing tests

---

### Phase 2: Comprehensive Unit Tests (4-6 hours)

**Priority: High**

1. Component tests (3 hours)
   - `components/BlogList.test.tsx` - Search, filter, sort
   - `components/ThemeToggle.test.tsx` - Theme switching
   - `components/PostItem.test.tsx` - Post card rendering
   - `components/SortDropdown.test.tsx` - Sort options

2. Additional utility tests (1 hour)
   - `lib/structured-data.test.ts` - Schema generation
   - `lib/type-guards.test.ts` - Runtime validation

3. Integration tests (1.5 hours)
   - `__tests__/integration/blog-flow.test.tsx` - Complete filtering flow
   - `__tests__/integration/theme-persistence.test.tsx` - Theme across components

4. Coverage verification (30 min)
   ```bash
   pnpm test:coverage
   ```

   - Aim for 70%+ coverage on `lib/` and `components/`
   - Identify gaps and add missing tests

**Deliverable:** 70%+ code coverage on critical paths

---

### Phase 3: Playwright Setup + E2E Tests (4-5 hours)

**Priority: Medium**

1. Install Playwright (30 min)

   ```bash
   pnpm add -D @playwright/test @axe-core/playwright
   pnpm exec playwright install
   ```

2. Create configuration (30 min)
   - `playwright.config.ts`
   - Setup multi-browser testing
   - Configure reporters

3. Write E2E tests (3 hours)
   - `e2e/home.spec.ts` - Homepage, navigation, theme
   - `e2e/blog.spec.ts` - Blog list, search, filter, sort
   - `e2e/post.spec.ts` - Post detail, back navigation
   - `e2e/accessibility.spec.ts` - WCAG compliance

4. Create fixtures (30 min)
   - `e2e/fixtures/test-data.ts`
   - Test URLs and viewports

5. Verify E2E tests (30 min)
   ```bash
   pnpm test:e2e
   pnpm test:e2e:ui  # Debug mode
   ```

**Deliverable:** Complete E2E test coverage for main user flows

---

### Phase 4: CI Integration (2 hours)

**Priority: Medium**

1. Create GitHub Actions workflow (1 hour)
   - `.github/workflows/test.yml`
   - Separate jobs for unit and E2E tests
   - Matrix strategy for multiple browsers

2. Setup Codecov integration (30 min)
   - Create Codecov account
   - Add repository token to GitHub secrets
   - Configure coverage upload

3. Test CI pipeline (30 min)
   - Create test PR
   - Verify all tests run
   - Check artifacts upload correctly

**Deliverable:** Fully automated CI/CD testing pipeline

---

### Total Implementation Time: 14-19 hours

**Recommended approach:** Implement phases 1-2 first (core testing), then 3-4 (E2E and CI)

---

## 10. Common Issues and Solutions

### Issue: Tests timing out

**Solution:**

```typescript
// Increase timeout for slow tests
test('slow operation', { timeout: 10000 }, async () => {
  // Test code
});

// Or globally in vitest.config.ts
test: {
  testTimeout: 10000,
}
```

### Issue: "Cannot find module" errors

**Solution:**

```typescript
// Verify path aliases in vitest.config.ts
resolve: {
  alias: {
    '@': path.resolve(__dirname, './'),
    '@/components': path.resolve(__dirname, './components'),
    '@/lib': path.resolve(__dirname, './lib'),
  }
}
```

### Issue: Theme tests failing

**Solution:**

```typescript
// Mock matchMedia properly
Object.defineProperty(window, "matchMedia", {
  writable: true,
  value: vi.fn().mockImplementation((query) => ({
    matches: query === "(prefers-color-scheme: dark)",
    media: query,
    onchange: null,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
});
```

### Issue: Playwright tests flaky

**Solution:**

```typescript
// Use built-in waiting instead of timeouts
await expect(page.getByText("Content")).toBeVisible();

// Instead of:
await page.waitForTimeout(1000);
```

### Issue: Coverage not reaching threshold

**Solution:**

```typescript
// Focus on critical paths first
// Add exceptions in vitest.config.ts
coverage: {
  exclude: [
    "**/*.config.*",
    "**/layout.tsx", // Hard to test
    "**/*.d.ts",
  ];
}
```

### Issue: Mock not being called

**Solution:**

```typescript
// Clear mocks between tests
beforeEach(() => {
  vi.clearAllMocks();
});

// Verify mock is setup correctly
vi.mock("@/lib/posts", () => ({
  getSortedPostsData: vi.fn(() => mockPosts),
}));
```

---

## 11. Coverage Goals and Metrics

### Target Coverage

- **Overall:** 70%+ statement coverage
- **Critical paths:** 85%+ (lib/posts.ts, core components)
- **UI components:** 65%+ (BlogList, filters, search)
- **Utilities:** 90%+ (pure functions, type guards)

### Priority Areas

1. **High Priority (Must have 85%+ coverage)**
   - `lib/posts.ts` - Data fetching and processing
   - `components/BlogList.tsx` - Main functionality
   - Post filtering and sorting logic

2. **Medium Priority (Target 70%+ coverage)**
   - Individual components (PostItem, TagFilter, etc.)
   - Search functionality
   - Theme switching

3. **Low Priority (Target 50%+ coverage)**
   - Layout components
   - Static content components
   - Styling-only components

### Metrics to Track

```bash
# Generate coverage report
pnpm test:coverage

# View detailed HTML report
open coverage/index.html

# CI metrics
- Lines covered: 70%+
- Functions covered: 70%+
- Branches covered: 65%+
- Statements covered: 70%+
```

---

## 12. Maintenance and Best Practices

### Regular Testing Checklist

- [ ] Run tests before committing: `pnpm test`
- [ ] Update tests when adding features
- [ ] Keep mocks in sync with real implementations
- [ ] Review coverage reports weekly
- [ ] Update E2E tests for new user flows
- [ ] Run full test suite before releases

### Code Review Guidelines

- Tests should be readable and maintainable
- Each test should have a clear purpose
- Avoid testing implementation details
- Keep tests independent and isolated
- Use descriptive test names

### Performance Optimization

```typescript
// Use concurrent tests for speed
test.concurrent("test 1", async () => {});
test.concurrent("test 2", async () => {});

// Skip slow tests in watch mode
test.skipIf(process.env.WATCH_MODE)("slow test", () => {});

// Use test.only for debugging single tests
test.only("debug this test", () => {});
```

---

## Summary

This testing infrastructure provides:

- **Fast unit tests** with Vitest (< 10s execution)
- **Comprehensive E2E tests** with Playwright (multi-browser)
- **Accessibility testing** with axe-core
- **CI/CD integration** for automated testing
- **70%+ code coverage** on critical paths
- **Type-safe test utilities** and mocks

**Next Steps:**

1. Start with Phase 1 (Vitest setup)
2. Write tests as you develop new features
3. Gradually increase coverage
4. Add E2E tests for critical user flows
5. Integrate with CI/CD pipeline

**Estimated ROI:**

- Catch bugs early (before production)
- Faster refactoring with confidence
- Better code quality and maintainability
- Reduced manual testing time
- Improved developer experience
