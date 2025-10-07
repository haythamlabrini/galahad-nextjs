# Developer Onboarding Guide

Welcome to the Next.js Blog project! This guide will help you get up and running quickly and understand the development workflow.

## Table of Contents

- [Quick Start](#quick-start)
- [Project Overview](#project-overview)
- [Development Environment Setup](#development-environment-setup)
- [Development Workflow](#development-workflow)
- [Testing Strategy](#testing-strategy)
- [Code Quality Tools](#code-quality-tools)
- [Debugging](#debugging)
- [Common Tasks](#common-tasks)
- [Troubleshooting](#troubleshooting)
- [Resources](#resources)

---

## Quick Start

Get the project running in under 5 minutes:

```bash
# 1. Clone the repository (if you haven't already)
git clone <repository-url>
cd blog

# 2. Install dependencies (using pnpm)
pnpm install

# 3. Set up environment variables
cp .env.example .env.local
# Edit .env.local with your values (optional for local dev)

# 4. Run the development server
pnpm dev

# 5. Open your browser
# Visit http://localhost:3000
```

That's it! You should now see the blog running locally.

---

## Project Overview

### Tech Stack

- **Framework**: Next.js 15 (App Router)
- **React**: React 19
- **Language**: TypeScript 5.6
- **Styling**: Tailwind CSS 3.4 with Typography plugin
- **Theme System**: next-themes 0.4.6
- **Package Manager**: pnpm
- **Content**: Markdown with gray-matter
- **Testing**: Vitest (unit/integration) + Playwright (E2E)
- **Code Quality**: ESLint, Prettier, Husky, lint-staged

### Key Features

- Modern, minimalistic black & white design with red accents
- Full dark/light mode support with system preference detection
- Mobile-first responsive design
- Markdown-based blog posts with syntax highlighting
- SEO optimized (OG images, RSS feed, structured data)
- Comprehensive testing infrastructure
- Automated code quality checks
- Performance monitoring with Web Vitals

### Project Structure

```
blog/
├── app/                      # Next.js App Router pages
│   ├── blog/                # Blog routes
│   │   ├── [tag]/          # Tag-filtered posts
│   │   │   ├── [slug]/     # Individual post pages
│   │   │   │   ├── page.tsx
│   │   │   │   └── opengraph-image.tsx
│   │   │   └── page.tsx
│   │   ├── layout.tsx      # Blog-specific layout
│   │   └── page.tsx        # Blog listing page
│   ├── feed.xml/           # RSS feed generation
│   │   └── route.ts
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Home page
│   ├── globals.css         # Global styles
│   └── tailwind.css        # Custom animations
├── components/              # React components
│   ├── BlogList.tsx        # Blog listing with filters
│   ├── BlogSearch.tsx      # Search input
│   ├── BlogStats.tsx       # Post count display
│   ├── EmptyState.tsx      # No results state
│   ├── Hero.tsx            # Home hero section
│   ├── PostItem.tsx        # Blog post card
│   ├── SkillsSection.tsx   # Skills/experience
│   ├── SortDropdown.tsx    # Sort options
│   ├── TagFilter.tsx       # Tag filter buttons
│   ├── ThemeProvider.tsx   # next-themes wrapper
│   └── ThemeToggle.tsx     # Theme switch button
├── lib/                     # Utility libraries
│   ├── posts.ts            # Blog post utilities
│   ├── structured-data.ts  # Schema.org helpers
│   └── env.ts              # Type-safe env vars
├── posts/                   # Markdown blog posts
│   └── [tag]/              # Organized by tag
│       └── [slug].md
├── tests/                   # Test files
│   ├── unit/               # Unit tests
│   ├── integration/        # Integration tests
│   └── e2e/                # End-to-end tests
├── .github/                 # GitHub Actions CI/CD
├── .husky/                  # Git hooks
└── .vscode/                 # VS Code configuration
```

---

## Development Environment Setup

### Prerequisites

- **Node.js**: v18.17 or higher (v20+ recommended)
- **pnpm**: v8 or higher (install with `npm install -g pnpm`)
- **Git**: Latest version
- **VS Code**: Recommended editor (optional but highly recommended)

### VS Code Setup

1. **Install Recommended Extensions**:
   - Open the project in VS Code
   - You'll see a notification to install recommended extensions
   - Click "Install All" or press `Cmd/Ctrl + Shift + P` and type "Extensions: Show Recommended Extensions"

2. **Essential Extensions**:
   - Prettier - Code formatter
   - ESLint - JavaScript linter
   - Tailwind CSS IntelliSense
   - Vitest Explorer
   - Playwright Test for VSCode

3. **Workspace Settings**:
   - The project includes pre-configured settings in `.vscode/settings.json`
   - Format on save is enabled
   - ESLint auto-fix on save
   - TypeScript strict mode with helpful inlay hints

### Environment Variables

1. **Copy the example file**:
   ```bash
   cp .env.example .env.local
   ```

2. **Configure variables** (all optional for local development):
   ```bash
   # Base URL (defaults to https://galahad-template.vercel.app)
   NEXT_PUBLIC_BASE_URL=http://localhost:3000

   # Google Analytics (optional)
   # NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
   ```

3. **Type-Safe Environment Access**:
   - All environment variables are validated at runtime
   - Use the helper functions from `lib/env.ts`:
     ```typescript
     import { getBaseUrl, isProduction, isDevelopment } from "@/lib/env";

     const url = getBaseUrl();
     if (isProduction()) {
       // Production-only code
     }
     ```

---

## Development Workflow

### Daily Development

1. **Start the development server**:
   ```bash
   pnpm dev
   ```
   - Runs on http://localhost:3000
   - Hot reload enabled
   - Fast Refresh for instant feedback

2. **Make your changes**:
   - Edit files in `app/`, `components/`, or `lib/`
   - Changes appear instantly in the browser
   - TypeScript errors show in the editor

3. **Run tests frequently**:
   ```bash
   # Unit/integration tests (watch mode)
   pnpm test

   # Run once
   pnpm test:run

   # E2E tests
   pnpm test:e2e
   ```

4. **Check code quality**:
   ```bash
   # Lint and format
   pnpm lint
   pnpm format:check

   # Auto-fix issues
   pnpm lint:fix
   pnpm format
   ```

5. **Commit your changes**:
   ```bash
   git add .
   git commit -m "feat: add new feature"
   ```
   - Git hooks will automatically:
     - Run ESLint and Prettier on staged files
     - Validate commit message format (conventional commits)
     - Run pre-commit checks

### Adding New Blog Posts

1. **Create a new markdown file**:
   ```bash
   # Create in the appropriate tag folder
   touch posts/nextjs/my-new-post.md
   ```

2. **Add frontmatter**:
   ```markdown
   ---
   title: "Your Post Title"
   date: "2025-01-15"
   excerpt: "A brief description of your post"
   tag: "nextjs"
   ---

   # Your Content Here

   Write your post in markdown...
   ```

3. **Preview locally**:
   - Navigate to http://localhost:3000/blog
   - Your post should appear automatically

4. **Test the post**:
   ```bash
   # Navigate to the post page
   # Verify:
   # - Post renders correctly
   # - Syntax highlighting works
   # - OG image generates
   # - Links work
   ```

### Creating New Components

1. **Create component file**:
   ```bash
   touch components/MyComponent.tsx
   ```

2. **Write the component**:
   ```typescript
   "use client"; // Only if needed (uses hooks, browser APIs, etc.)

   interface MyComponentProps {
     title: string;
     description?: string;
   }

   export default function MyComponent({ title, description }: MyComponentProps) {
     return (
       <div className="p-4 bg-white dark:bg-brand-charcoal">
         <h2 className="text-xl font-heading">{title}</h2>
         {description && <p className="text-brand-light-text-secondary dark:text-brand-dark-gray">{description}</p>}
       </div>
     );
   }
   ```

3. **Write tests**:
   ```bash
   touch tests/unit/components/MyComponent.test.tsx
   ```

4. **Test the component**:
   ```bash
   pnpm test MyComponent
   ```

---

## Testing Strategy

### Unit Tests (Vitest)

Located in `tests/unit/`:

```bash
# Run in watch mode
pnpm test

# Run once
pnpm test:run

# With UI
pnpm test:ui

# With coverage
pnpm test:coverage
```

**Example test**:
```typescript
import { describe, it, expect } from "vitest";
import { getBaseUrl } from "@/lib/env";

describe("getBaseUrl", () => {
  it("returns the base URL", () => {
    const url = getBaseUrl();
    expect(url).toBeDefined();
    expect(url).toMatch(/^https?:\/\//);
  });
});
```

### Integration Tests (Vitest)

Located in `tests/integration/`:

```bash
pnpm test integration
```

**Example test**:
```typescript
import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import BlogList from "@/components/BlogList";

describe("BlogList", () => {
  it("renders blog posts", () => {
    const posts = [
      { id: "1", title: "Test Post", slug: "test", tag: "nextjs", date: "2025-01-15", excerpt: "Test" }
    ];

    render(<BlogList initialPosts={posts} />);
    expect(screen.getByText("Test Post")).toBeInTheDocument();
  });
});
```

### E2E Tests (Playwright)

Located in `tests/e2e/`:

```bash
# Run all E2E tests
pnpm test:e2e

# Run in UI mode
pnpm test:e2e:ui

# Run in headed mode (see browser)
pnpm test:e2e:headed

# Debug mode
pnpm test:e2e:debug

# View report
pnpm test:e2e:report
```

**Example test**:
```typescript
import { test, expect } from "@playwright/test";

test("homepage loads successfully", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});

test("blog search works", async ({ page }) => {
  await page.goto("/blog");
  await page.fill('input[placeholder*="Search"]', "nextjs");
  await expect(page.getByText("nextjs")).toBeVisible();
});
```

### Accessibility Tests

Integrated with E2E tests using axe-core:

```typescript
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("homepage has no accessibility violations", async ({ page }) => {
  await page.goto("/");
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations).toEqual([]);
});
```

---

## Code Quality Tools

### ESLint

Configuration in `eslint.config.mjs`:

```bash
# Check for linting errors
pnpm lint

# Auto-fix issues
pnpm lint:fix
```

**Rules**:
- TypeScript strict mode
- React best practices
- Next.js specific rules
- Accessibility rules
- No console.log in production

### Prettier

Configuration in `prettier.config.cjs`:

```bash
# Check formatting
pnpm format:check

# Auto-format
pnpm format
```

**Settings**:
- 2 spaces indentation
- Double quotes
- Semicolons
- 80 character line width
- Trailing commas (ES5)

### Git Hooks (Husky)

Pre-commit hook automatically:
1. Runs ESLint on staged files
2. Runs Prettier on staged files
3. Validates commit message format

Commit message format (Conventional Commits):
```
feat: add new feature
fix: resolve bug
docs: update documentation
style: format code
refactor: restructure code
test: add tests
chore: update dependencies
```

---

## Debugging

### VS Code Debugging

The project includes pre-configured debug configurations in `.vscode/launch.json`:

1. **Next.js: debug server-side**
   - Attaches to the Next.js server
   - Set breakpoints in server components, API routes, etc.
   - Press F5 or use the Run and Debug panel

2. **Next.js: debug client-side**
   - Launches Chrome and attaches debugger
   - Set breakpoints in client components, hooks, etc.

3. **Next.js: debug full stack**
   - Debugs both server and client simultaneously
   - Recommended for most debugging tasks

4. **Vitest: debug current file**
   - Debugs the currently open test file
   - Great for troubleshooting failing tests

5. **Playwright: debug current test**
   - Debugs the currently open E2E test
   - Opens Playwright inspector

### Using the Debugger

1. **Set breakpoints**: Click in the gutter next to line numbers
2. **Start debugging**: Press F5 or click the green play button
3. **Step through code**: Use F10 (step over), F11 (step into), Shift+F11 (step out)
4. **Inspect variables**: Hover over variables or check the Variables panel
5. **Console**: Use the Debug Console for REPL

### Browser DevTools

For client-side debugging:
1. Open Chrome DevTools (F12)
2. Use the Sources tab for breakpoints
3. Use React DevTools extension for component inspection
4. Use Tailwind CSS IntelliSense in elements tab

---

## Common Tasks

### Building for Production

```bash
# Create optimized production build
pnpm build

# Start production server
pnpm start

# Test production build locally
pnpm build && pnpm start
```

### Bundle Analysis

Analyze bundle size and dependencies:

```bash
# Generate bundle analysis
pnpm analyze

# Opens visualization in browser
# Check for large dependencies
# Identify optimization opportunities
```

### Updating Dependencies

```bash
# Update all dependencies
pnpm update

# Update a specific package
pnpm update next

# Update to latest versions (careful!)
pnpm update --latest

# After updating, test thoroughly
pnpm test:all
```

### Generating Coverage Reports

```bash
# Unit/integration coverage
pnpm test:coverage

# View report at coverage/index.html
open coverage/index.html

# E2E coverage (if configured)
pnpm test:e2e --coverage
```

### Performance Monitoring

The project includes Web Vitals monitoring:

```typescript
// Check console in development mode for Web Vitals metrics:
// - LCP (Largest Contentful Paint)
// - FID (First Input Delay)
// - CLS (Cumulative Layout Shift)
// - FCP (First Contentful Paint)
// - TTFB (Time to First Byte)
```

---

## Troubleshooting

### Common Issues

#### 1. Port 3000 Already in Use

```bash
# Find and kill process using port 3000
lsof -ti:3000 | xargs kill -9

# Or use a different port
pnpm dev -- -p 3001
```

#### 2. Module Not Found Errors

```bash
# Clear Next.js cache
rm -rf .next

# Reinstall dependencies
rm -rf node_modules pnpm-lock.yaml
pnpm install

# Restart dev server
pnpm dev
```

#### 3. Type Errors After Update

```bash
# Regenerate TypeScript types
rm -rf .next
pnpm dev

# Check TypeScript version
pnpm list typescript

# Restart VS Code TypeScript server
# Cmd/Ctrl + Shift + P -> "TypeScript: Restart TS Server"
```

#### 4. Tests Failing After Changes

```bash
# Clear test cache
pnpm test --clearCache

# Update snapshots (if using)
pnpm test -u

# Check for TypeScript errors
pnpm build
```

#### 5. Styles Not Updating

```bash
# Clear Tailwind cache
rm -rf .next
pnpm dev

# Check for syntax errors in tailwind.config.js
# Verify Tailwind classes are not purged
```

#### 6. Git Hooks Not Running

```bash
# Reinstall Husky
rm -rf .husky
pnpm prepare

# Check if hooks are executable
chmod +x .husky/*
```

#### 7. Environment Variables Not Working

```bash
# Check file exists and is named correctly
ls -la .env.local

# Restart dev server (required for env var changes)
# Kill server and run: pnpm dev

# Check the env.ts validation errors in console
# Verify variables start with NEXT_PUBLIC_ for client-side
```

### Getting Help

1. **Check the documentation**:
   - `CLAUDE.md` - Project setup and conventions
   - `README.md` - Basic project information
   - `ONBOARDING.md` - This guide

2. **Search existing issues**:
   - Check closed issues for solutions
   - Search for error messages

3. **Ask the team**:
   - Post in the team chat
   - Tag relevant team members

4. **Debug methodically**:
   - Isolate the problem
   - Check recent changes
   - Use the debugger
   - Add console.logs
   - Read error messages carefully

---

## Resources

### Documentation

- [Next.js 15 Docs](https://nextjs.org/docs)
- [React 19 Docs](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Vitest Docs](https://vitest.dev)
- [Playwright Docs](https://playwright.dev)

### Tools

- [VS Code](https://code.visualstudio.com)
- [pnpm](https://pnpm.io)
- [React DevTools](https://react.dev/learn/react-developer-tools)
- [Tailwind CSS IntelliSense](https://tailwindcss.com/docs/editor-setup#intelli-sense-for-vs-code)

### Learning Resources

- [Next.js Learn](https://nextjs.org/learn)
- [React Tutorial](https://react.dev/learn)
- [TypeScript for JavaScript Programmers](https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes.html)
- [Testing Library](https://testing-library.com/docs/react-testing-library/intro/)
- [Web Accessibility](https://www.w3.org/WAI/WCAG21/quickref/)

### Code Style

- [Conventional Commits](https://www.conventionalcommits.org/)
- [Airbnb JavaScript Style Guide](https://github.com/airbnb/javascript)
- [Google TypeScript Style Guide](https://google.github.io/styleguide/tsguide.html)

---

## Welcome Aboard!

You're now ready to start developing! Remember:

- Run `pnpm dev` to start development
- Run `pnpm test` to run tests
- Use `pnpm lint:fix` and `pnpm format` to clean up code
- Commit often with meaningful messages
- Write tests for new features
- Ask questions when stuck

**Happy coding!** 🚀
