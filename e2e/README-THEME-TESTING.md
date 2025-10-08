# Theme Testing Guide

Comprehensive guide for testing the 3-state theme system (Light/System/Dark) in the Galahad Next.js template.

## Table of Contents

- [Overview](#overview)
- [Test Structure](#test-structure)
- [Running Tests](#running-tests)
- [Visual Regression Testing](#visual-regression-testing)
- [Writing New Tests](#writing-new-tests)
- [Troubleshooting](#troubleshooting)
- [CI/CD Integration](#cicd-integration)

---

## Overview

The theme testing suite validates:

- **3-state toggle**: Light, System, and Dark modes
- **Visual consistency**: Screenshots for regression testing
- **Accessibility**: ARIA labels, keyboard navigation, reduced motion
- **Persistence**: localStorage and cross-navigation
- **Keyboard shortcuts**: Cmd/Ctrl+Shift+L cycling

### Test Coverage

| Category | Tests | File |
|----------|-------|------|
| Core Theme Functionality | 20 | `theme.spec.ts` |
| Visual Regression | 15+ | `theme-visual.spec.ts` |
| **TOTAL** | **35+** | - |

---

## Test Structure

```
e2e/
├── helpers/
│   └── theme-helpers.ts          # Reusable test utilities
├── theme.spec.ts                 # Core functionality tests
├── theme-visual.spec.ts          # Visual regression tests
└── README-THEME-TESTING.md       # This file
```

### Theme Helpers (`helpers/theme-helpers.ts`)

Reusable functions for theme testing:

- `setTheme(page, theme)` - Set specific theme mode
- `getTheme(page)` - Get current theme from localStorage
- `cycleThemeWithKeyboard(page)` - Simulate Cmd/Ctrl+Shift+L
- `expectThemeColors(page, expectedTheme)` - Verify theme colors
- `waitForThemeToggle(page)` - Wait for toggle to mount

---

## Running Tests

### Run All Theme Tests

```bash
# Run all theme-related tests
pnpm test:e2e theme

# Run in headed mode (see browser)
pnpm test:e2e theme --headed

# Run with UI (interactive mode)
pnpm test:e2e theme --ui
```

### Run Specific Test Files

```bash
# Core functionality tests only
pnpm playwright test e2e/theme.spec.ts

# Visual regression tests only
pnpm playwright test e2e/theme-visual.spec.ts

# Run specific test by name
pnpm playwright test -g "clicking light mode button"
```

### Debug Mode

```bash
# Run in debug mode (step through tests)
pnpm test:e2e:debug theme

# Run with Playwright Inspector
PWDEBUG=1 pnpm playwright test e2e/theme.spec.ts
```

---

## Visual Regression Testing

### Initial Baseline Creation

When running visual tests for the first time, create baseline screenshots:

```bash
# Generate baseline screenshots (first run)
pnpm playwright test e2e/theme-visual.spec.ts --update-snapshots
```

This creates screenshots in `e2e/theme-visual.spec.ts-snapshots/`.

### Updating Baselines

After intentional UI changes, update baselines:

```bash
# Update all snapshots
pnpm test:e2e theme-visual --update-snapshots

# Update specific snapshot
pnpm playwright test -g "homepage renders correctly in light mode" --update-snapshots
```

### Comparing Results

Visual regression tests compare current screenshots with baselines:

- **Pass**: < 0.2% pixel difference (configurable)
- **Fail**: > 0.2% pixel difference or maxDiffPixels exceeded
- **Report**: HTML report shows visual diffs

```bash
# View visual diff report
pnpm test:e2e:report
```

### Screenshot Locations

```
e2e/
└── theme-visual.spec.ts-snapshots/
    ├── chromium/
    │   ├── homepage-light-desktop.png
    │   ├── homepage-dark-desktop.png
    │   └── ...
    └── webkit/
        └── ...
```

---

## Writing New Tests

### Basic Theme Test

```typescript
import { test, expect } from "@playwright/test";
import { setTheme, waitForThemeToggle } from "./helpers/theme-helpers";

test("my custom theme test", async ({ page }) => {
  await page.goto("/my-page");
  await waitForThemeToggle(page);

  await setTheme(page, "dark");

  // Your assertions here
  const bgColor = await page.evaluate(() =>
    window.getComputedStyle(document.body).backgroundColor
  );
  expect(bgColor).toContain("17"); // Dark background rgb(17, 17, 17)
});
```

### Visual Regression Test

```typescript
test("my component renders correctly in dark mode", async ({ page }) => {
  await page.goto("/");
  await waitForThemeToggle(page);

  await setTheme(page, "dark");

  const component = page.locator("#my-component");
  await expect(component).toHaveScreenshot("my-component-dark.png", {
    maxDiffPixels: 100,
    threshold: 0.2,
  });
});
```

### Testing Custom Components

```typescript
test("MyCard component theming", async ({ page }) => {
  await page.goto("/page-with-mycard");
  await waitForThemeToggle(page);

  const card = page.locator(".my-card");

  // Light mode
  await setTheme(page, "light");
  const lightBg = await card.evaluate(el =>
    window.getComputedStyle(el).backgroundColor
  );
  expect(lightBg).toBe("rgb(255, 255, 255)"); // White

  // Dark mode
  await setTheme(page, "dark");
  const darkBg = await card.evaluate(el =>
    window.getComputedStyle(el).backgroundColor
  );
  expect(darkBg).toBe("rgb(17, 17, 17)"); // #111111
});
```

---

## Troubleshooting

### Common Issues

#### 1. **Tests Fail Due to Timing Issues**

**Problem**: Theme transition not complete before assertion.

**Solution**: Use `waitForThemeTransition()`:

```typescript
import { setTheme, waitForThemeTransition } from "./helpers/theme-helpers";

await setTheme(page, "dark");
await waitForThemeTransition(page, 300); // Wait 300ms
```

#### 2. **Visual Tests Fail on CI**

**Problem**: Screenshots differ between local and CI environments.

**Solution**: Increase tolerance or use specific browser:

```typescript
await expect(page).toHaveScreenshot("test.png", {
  maxDiffPixels: 200,    // Allow more diff pixels
  threshold: 0.3,        // Increase threshold to 0.3%
});
```

#### 3. **Theme Toggle Not Found**

**Problem**: Trying to access toggle before hydration.

**Solution**: Always use `waitForThemeToggle()`:

```typescript
await page.goto("/");
await waitForThemeToggle(page); // Wait for client-side hydration
```

#### 4. **LocalStorage Not Persisting**

**Problem**: Theme not saved between tests.

**Solution**: Each test should be independent. Use `clearThemePreference()` in `afterEach`:

```typescript
test.afterEach(async ({ page }) => {
  await clearThemePreference(page);
});
```

#### 5. **Keyboard Shortcut Not Working**

**Problem**: Meta/Control key not recognized.

**Solution**: Specify platform:

```typescript
await cycleThemeWithKeyboard(page, "mac");      // Mac
await cycleThemeWithKeyboard(page, "windows");  // Windows/Linux
```

### Debug Tips

```bash
# Run single test with console logs
DEBUG=pw:api pnpm playwright test -g "specific test name"

# See browser console in headed mode
pnpm playwright test --headed --slowmo=500

# Trace mode (record test execution)
pnpm playwright test --trace on
```

### Viewing Test Reports

```bash
# Open HTML report
pnpm test:e2e:report

# Open trace viewer (after trace mode)
pnpm playwright show-trace trace.zip
```

---

## CI/CD Integration

### GitHub Actions Example

Create `.github/workflows/theme-tests.yml`:

```yaml
name: Theme Tests

on:
  pull_request:
    branches: [main, develop]
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'

      - name: Install pnpm
        uses: pnpm/action-setup@v2
        with:
          version: 8

      - name: Install dependencies
        run: pnpm install

      - name: Install Playwright browsers
        run: pnpm playwright install --with-deps

      - name: Run theme tests
        run: pnpm test:e2e theme

      - name: Upload test results
        if: failure()
        uses: actions/upload-artifact@v4
        with:
          name: playwright-results
          path: playwright-report/
          retention-days: 7

      - name: Upload visual diffs
        if: failure()
        uses: actions/upload-artifact@v4
        with:
          name: visual-diffs
          path: test-results/
          retention-days: 7
```

### Baseline Management in CI

**Option 1: Store baselines in repository**
```bash
git add e2e/theme-visual.spec.ts-snapshots/
git commit -m "Update visual test baselines"
```

**Option 2: Separate baseline branch**
```bash
git checkout -b visual-baselines
git add e2e/*-snapshots/
git commit -m "Update baselines"
git push origin visual-baselines
```

### PR Comments with Test Results

Add to workflow:

```yaml
- name: Comment PR with results
  if: github.event_name == 'pull_request'
  uses: actions/github-script@v7
  with:
    script: |
      const fs = require('fs');
      const report = fs.readFileSync('playwright-report/index.html', 'utf8');
      github.rest.issues.createComment({
        issue_number: context.issue.number,
        owner: context.repo.owner,
        repo: context.repo.repo,
        body: `## Theme Tests Results\n\n${report}`
      });
```

---

## Best Practices

### 1. **Always Use Helpers**

✅ **Good:**
```typescript
await setTheme(page, "dark");
await waitForThemeToggle(page);
```

❌ **Bad:**
```typescript
await page.click('button[aria-label="Dark mode"]');
await page.waitForTimeout(500);
```

### 2. **Independent Tests**

Each test should be able to run in isolation:

```typescript
test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await waitForThemeToggle(page);
});

test.afterEach(async ({ page }) => {
  await clearThemePreference(page);
});
```

### 3. **Descriptive Test Names**

```typescript
✅ test("clicking light mode button switches theme and updates localStorage", ...)
❌ test("light mode works", ...)
```

### 4. **Use Page Object Pattern for Complex Tests**

```typescript
class ThemePage {
  constructor(private page: Page) {}

  async setLightMode() {
    await setTheme(this.page, "light");
  }

  async expectLightTheme() {
    await expectThemeColors(this.page, "light");
  }
}
```

### 5. **Test Accessibility**

Always include accessibility assertions:

```typescript
await expect(button).toHaveAttribute("aria-pressed", "true");
await expectThemeAnnouncement(page, "dark");
```

---

## Test Maintenance

### When to Update Tests

- **After theme UI changes**: Update visual baselines
- **After color changes**: Update color assertions
- **After adding theme features**: Add new test cases
- **When tests become flaky**: Increase timeouts or add waits

### Review Checklist

Before merging theme changes:

- [ ] All theme tests pass locally
- [ ] Visual baselines updated if needed
- [ ] New features have test coverage
- [ ] Accessibility tests pass
- [ ] CI/CD pipeline succeeds
- [ ] Test report reviewed

---

## Additional Resources

- [Playwright Documentation](https://playwright.dev)
- [Playwright Visual Comparisons](https://playwright.dev/docs/test-snapshots)
- [next-themes Documentation](https://github.com/pacocoursey/next-themes)
- [WCAG Accessibility Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)

---

## Support

For issues with theme testing:

1. Check [Troubleshooting](#troubleshooting) section
2. Review test reports: `pnpm test:e2e:report`
3. Run in debug mode: `pnpm test:e2e:debug`
4. Check GitHub Issues
5. Contact maintainers

**Happy Testing! 🎨**
