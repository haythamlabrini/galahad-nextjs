# Testing Documentation

This document provides comprehensive information about the testing infrastructure for the Next.js Blog project.

## Table of Contents

- [Overview](#overview)
- [Test Stack](#test-stack)
- [Directory Structure](#directory-structure)
- [Running Tests](#running-tests)
- [Unit & Integration Tests (Vitest)](#unit--integration-tests-vitest)
- [End-to-End Tests (Playwright)](#end-to-end-tests-playwright)
- [Accessibility Testing](#accessibility-testing)
- [Coverage Requirements](#coverage-requirements)
- [Continuous Integration](#continuous-integration)
- [Writing New Tests](#writing-new-tests)
- [Troubleshooting](#troubleshooting)

## Overview

The project uses a comprehensive testing strategy with multiple levels of testing:

- **Unit Tests**: Test individual functions and utilities
- **Integration Tests**: Test component behavior and interactions
- **End-to-End Tests**: Test complete user flows across the application
- **Accessibility Tests**: Ensure WCAG 2.1 Level AA compliance

## Test Stack

### Core Testing Libraries

- **Vitest** (v3.2.4): Fast unit test framework with native ESM support
- **Playwright** (v1.56.0): Modern E2E testing framework
- **Testing Library** (v16.3.0): React component testing utilities
- **axe-core** (v4.10.2): Automated accessibility testing

### Supporting Libraries

- **@vitest/ui**: Interactive test UI
- **@vitest/coverage-v8**: Coverage reporting with V8 engine
- **@testing-library/jest-dom**: Custom matchers for DOM assertions
- **@testing-library/user-event**: User interaction simulation

## Directory Structure

```
blog/
├── __tests__/              # Unit & Integration tests
│   ├── components/         # Component tests
│   │   ├── BlogStats.test.tsx
│   │   └── PostItem.test.tsx
│   ├── lib/                # Library tests
│   │   ├── posts.test.ts
│   │   └── type-guards.test.ts
│   └── utils/              # Test utilities
│       └── test-utils.tsx
├── e2e/                    # End-to-End tests
│   ├── homepage.spec.ts
│   ├── blog.spec.ts
│   ├── post-detail.spec.ts
│   └── accessibility.spec.ts
├── coverage/               # Coverage reports (generated)
├── playwright-report/      # Playwright test reports (generated)
├── vitest.config.ts        # Vitest configuration
├── vitest.setup.ts         # Vitest setup and mocks
└── playwright.config.ts    # Playwright configuration
```

## Running Tests

### All Tests

```bash
# Run all tests (unit + E2E)
pnpm test:all
```

### Unit & Integration Tests

```bash
# Run tests in watch mode (development)
pnpm test

# Run tests once
pnpm test:run

# Run with UI
pnpm test:ui

# Run with coverage
pnpm test:coverage

# Run tests in watch mode
pnpm test:watch
```

### End-to-End Tests

```bash
# Run E2E tests (headless)
pnpm test:e2e

# Run with UI mode (interactive)
pnpm test:e2e:ui

# Run in headed mode (see browser)
pnpm test:e2e:headed

# Debug mode
pnpm test:e2e:debug

# Show last report
pnpm test:e2e:report
```

## Unit & Integration Tests (Vitest)

### Configuration

Tests are configured in `vitest.config.ts`:

- **Environment**: jsdom for component tests
- **Coverage Tool**: V8
- **Minimum Coverage**: 70% across all metrics
- **Test Files**: `**/*.{test,spec}.{ts,tsx}`
- **Excluded Folders**: `node_modules`, `.next`, `e2e`

### Mock Setup

The `vitest.setup.ts` file includes mocks for:

- Next.js Router (`next/navigation`)
- Next.js Image component
- next-themes
- Environment variables

### Example Test

```typescript
import { describe, it, expect } from "vitest";
import { render, screen } from "@/__tests__/utils/test-utils";
import BlogStats from "@/components/BlogStats";

describe("BlogStats Component", () => {
  it("should render total posts", () => {
    render(<BlogStats totalPosts={10} filteredPosts={10} />);

    expect(screen.getByText("10")).toBeInTheDocument();
    expect(screen.getByText("posts")).toBeInTheDocument();
  });
});
```

### Coverage Report

After running `pnpm test:coverage`, view the HTML report:

```bash
open coverage/index.html
```

Current coverage targets:

- **Statements**: 70%
- **Branches**: 70%
- **Functions**: 70%
- **Lines**: 70%

## End-to-End Tests (Playwright)

### Configuration

Tests are configured in `playwright.config.ts`:

- **Test Directory**: `./e2e`
- **Base URL**: `http://localhost:3000`
- **Browsers**: Chromium, Firefox, WebKit
- **Mobile**: Pixel 5, iPhone 12
- **Timeout**: 30 seconds per test
- **Retries**: 2 on CI, 0 locally

### Test Structure

E2E tests are organized by page/feature:

- `homepage.spec.ts`: Home page functionality and navigation
- `blog.spec.ts`: Blog listing, search, filter, and sort
- `post-detail.spec.ts`: Individual post pages
- `accessibility.spec.ts`: WCAG compliance checks

### Example E2E Test

```typescript
import { test, expect } from "@playwright/test";

test.describe("Blog Page", () => {
  test("should display blog posts", async ({ page }) => {
    await page.goto("/blog");

    const heading = page.getByRole("heading", { level: 1 });
    await expect(heading).toBeVisible();

    const articles = page.locator("article");
    await expect(articles.first()).toBeVisible();
  });
});
```

### Debugging E2E Tests

1. **UI Mode** (recommended):

   ```bash
   pnpm test:e2e:ui
   ```

2. **Debug Mode**:

   ```bash
   pnpm test:e2e:debug
   ```

3. **Headed Mode**:
   ```bash
   pnpm test:e2e:headed
   ```

## Accessibility Testing

### WCAG Compliance

All pages are tested against WCAG 2.1 Level AA standards using axe-core:

```typescript
import AxeBuilder from "@axe-core/playwright";

test("should pass accessibility checks", async ({ page }) => {
  await page.goto("/");

  const accessibilityScanResults = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .analyze();

  expect(accessibilityScanResults.violations).toEqual([]);
});
```

### Accessibility Tests Include

- Color contrast ratios
- Keyboard navigation
- Focus indicators
- ARIA attributes
- Semantic HTML structure
- Heading hierarchy
- Form labels
- Image alt text
- Landmark regions

## Coverage Requirements

### Unit Test Coverage

Current coverage (lib and components):

- **lib/posts.ts**: 98.3%
- **lib/type-guards.ts**: 98.87%
- **components/BlogStats.tsx**: 100%
- **components/PostItem.tsx**: 100%

### Minimum Thresholds

The following thresholds are enforced in CI:

```javascript
{
  lines: 70,
  functions: 70,
  branches: 70,
  statements: 70
}
```

### Excluded from Coverage

- `node_modules/**`
- `.next/**`
- `app/layout.tsx` (Next.js boilerplate)
- `app/sitemap.ts` (Generated files)
- `app/robots.ts` (Static files)
- Configuration files (`*.config.*`)

## Continuous Integration

### GitHub Actions Workflow

The CI workflow (`.github/workflows/test.yml`) runs on:

- Push to `main` or `develop`
- Pull requests to `main` or `develop`

### CI Jobs

1. **Unit Tests**:

   - Runs Vitest tests
   - Generates coverage report
   - Uploads coverage to Codecov

2. **E2E Tests**:

   - Builds the application
   - Installs Playwright browsers
   - Runs E2E tests
   - Uploads test reports as artifacts

3. **Lint**:
   - Runs ESLint
   - Checks code formatting with Prettier

### Viewing CI Results

- **Test Results**: Check the Actions tab on GitHub
- **Coverage**: View reports on Codecov (if configured)
- **Playwright Report**: Download from workflow artifacts

## Writing New Tests

### Adding a Unit Test

1. Create a test file next to the code or in `__tests__/`:

   ```
   __tests__/components/MyComponent.test.tsx
   ```

2. Use the custom render function:

   ```typescript
   import { render, screen } from "@/__tests__/utils/test-utils";
   import MyComponent from "@/components/MyComponent";

   describe("MyComponent", () => {
     it("should render correctly", () => {
       render(<MyComponent />);
       expect(screen.getByText(/hello/i)).toBeInTheDocument();
     });
   });
   ```

### Adding an E2E Test

1. Create a new spec file in `e2e/`:

   ```
   e2e/my-feature.spec.ts
   ```

2. Write your test:

   ```typescript
   import { test, expect } from "@playwright/test";

   test.describe("My Feature", () => {
     test("should work correctly", async ({ page }) => {
       await page.goto("/my-feature");
       await expect(page.getByRole("heading")).toBeVisible();
     });
   });
   ```

### Adding Accessibility Tests

Include axe-core in your E2E tests:

```typescript
import AxeBuilder from "@axe-core/playwright";

test("should be accessible", async ({ page }) => {
  await page.goto("/my-page");

  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations).toEqual([]);
});
```

## Troubleshooting

### Common Issues

#### Vitest Tests Failing

1. **Environment variable issues**:

   - Check `vitest.setup.ts` for proper mocks
   - Verify `process.env` variables are set

2. **Module resolution**:

   - Ensure `vitest.config.ts` has correct path aliases
   - Check that `@/` alias points to project root

3. **React/Next.js mocks**:
   - Verify mocks in `vitest.setup.ts` are correct
   - Update mocks if Next.js API changes

#### Playwright Tests Failing

1. **Port conflicts**:

   - Ensure port 3000 is available
   - Kill any running dev servers

2. **Browser installation**:

   ```bash
   pnpm exec playwright install --with-deps
   ```

3. **Timeout issues**:
   - Increase timeout in `playwright.config.ts`
   - Add explicit waits in tests

#### Coverage Not Meeting Threshold

1. **Add more tests** for uncovered code
2. **Check excluded files** in `vitest.config.ts`
3. **Run coverage report**:
   ```bash
   pnpm test:coverage
   ```

### Debug Commands

```bash
# Run specific test file
pnpm vitest run __tests__/lib/posts.test.ts

# Run tests matching pattern
pnpm vitest run -t "should render"

# Run Playwright test in debug mode
pnpm exec playwright test --debug e2e/homepage.spec.ts

# Generate Playwright trace
pnpm exec playwright test --trace on
```

## Best Practices

### Unit Tests

- ✅ Test behavior, not implementation
- ✅ Use descriptive test names
- ✅ Keep tests focused and small
- ✅ Mock external dependencies
- ✅ Aim for high coverage on critical paths

### E2E Tests

- ✅ Test user flows, not every edge case
- ✅ Use semantic selectors (roles, labels)
- ✅ Keep tests independent
- ✅ Add explicit waits for dynamic content
- ✅ Group related tests in describe blocks

### Accessibility

- ✅ Test on every page
- ✅ Include keyboard navigation tests
- ✅ Check focus management
- ✅ Verify ARIA attributes
- ✅ Test with screen readers when possible

## Resources

- [Vitest Documentation](https://vitest.dev/)
- [Playwright Documentation](https://playwright.dev/)
- [Testing Library Documentation](https://testing-library.com/)
- [axe-core Documentation](https://github.com/dequelabs/axe-core)
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
