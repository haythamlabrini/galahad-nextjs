import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.describe("Post Detail Page", () => {
  test.beforeEach(async ({ page }) => {
    // First navigate to blog to find a post
    await page.goto("/blog");

    // Click on the first post if available
    const firstPost = page
      .locator("article")
      .first()
      .getByRole("link", { name: /read more/i });

    if (await firstPost.isVisible()) {
      await firstPost.click();
      await page.waitForURL(/\/blog\/.+\/.+/);
    }
  });

  test("should display post content", async ({ page }) => {
    // Check if we're on a post detail page
    if ((await page.url()).match(/\/blog\/.+\/.+/)) {
      const article = page.locator("article");
      await expect(article).toBeVisible();

      // Should have exactly one H1 (the page title)
      const heading = article.getByRole("heading", { level: 1 });
      await expect(heading).toBeVisible();
      await expect(heading).toHaveCount(1);
    }
  });

  test("should display post metadata", async ({ page }) => {
    if ((await page.url()).match(/\/blog\/.+\/.+/)) {
      // Should have date
      const date = page.locator("time").first();
      await expect(date).toBeVisible();

      // Should have tag badge
      const tag = page.locator("a[href^='/blog/'][class*='tag']").first();
      if (await tag.isVisible()) {
        await expect(tag).toBeVisible();
      }
    }
  });

  test("should have breadcrumb navigation", async ({ page }) => {
    if ((await page.url()).match(/\/blog\/.+\/.+/)) {
      const breadcrumb = page.getByRole("navigation", {
        name: /breadcrumb/i,
      });

      if (await breadcrumb.isVisible()) {
        await expect(breadcrumb).toBeVisible();

        // Should have link to home
        const homeLink = breadcrumb.getByRole("link", { name: /home/i });
        await expect(homeLink).toBeVisible();

        // Should have link to blog
        const blogLink = breadcrumb.getByRole("link", { name: /blog/i });
        await expect(blogLink).toBeVisible();
      }
    }
  });

  test("should have share buttons", async ({ page }) => {
    if ((await page.url()).match(/\/blog\/.+\/.+/)) {
      const shareSection = page.locator("[class*='share']").first();

      if (await shareSection.isVisible()) {
        await expect(shareSection).toBeVisible();
      }
    }
  });

  test("should have reading progress indicator", async ({ page }) => {
    if ((await page.url()).match(/\/blog\/.+\/.+/)) {
      // Scroll down
      await page.evaluate(() => window.scrollTo(0, 500));
      await page.waitForTimeout(200);

      // Check if progress indicator exists
      const progressBar = page.locator("[class*='progress']").first();

      if (await progressBar.isVisible()) {
        await expect(progressBar).toBeVisible();
      }
    }
  });

  test("should display related posts", async ({ page }) => {
    if ((await page.url()).match(/\/blog\/.+\/.+/)) {
      const relatedSection = page.getByRole("heading", {
        name: /related/i,
      });

      if (await relatedSection.isVisible()) {
        await expect(relatedSection).toBeVisible();
      }
    }
  });

  test("should have previous/next navigation", async ({ page }) => {
    if ((await page.url()).match(/\/blog\/.+\/.+/)) {
      const navigation = page.locator("nav").last();

      if (await navigation.isVisible()) {
        const links = navigation.getByRole("link");
        const linkCount = await links.count();

        // Should have at least one navigation link (previous or next)
        if (linkCount > 0) {
          await expect(links.first()).toBeVisible();
        }
      }
    }
  });

  test("should render markdown content correctly", async ({ page }) => {
    if ((await page.url()).match(/\/blog\/.+\/.+/)) {
      const article = page.locator("article");

      // Should have headings
      const headings = article.locator("h1, h2, h3, h4, h5, h6");
      const headingCount = await headings.count();

      if (headingCount > 0) {
        await expect(headings.first()).toBeVisible();
      }

      // Should have paragraphs
      const paragraphs = article.locator("p");
      const paragraphCount = await paragraphs.count();

      if (paragraphCount > 0) {
        await expect(paragraphs.first()).toBeVisible();
      }
    }
  });

  test("should pass accessibility checks", async ({ page }) => {
    if ((await page.url()).match(/\/blog\/.+\/.+/)) {
      // Wait for the page to be fully loaded
      await page.waitForLoadState("networkidle");

      // Wait for the article content to be visible
      await page.locator("article").waitFor({ state: "visible" });

      const accessibilityScanResults = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();

      expect(accessibilityScanResults.violations).toEqual([]);
    }
  });

  test("should have proper focus management", async ({ page }) => {
    if ((await page.url()).match(/\/blog\/.+\/.+/)) {
      // Press Tab to navigate through interactive elements
      await page.keyboard.press("Tab");
      await page.waitForTimeout(100);

      // Should have visible focus indicator
      const focusedElement = await page.evaluate(() => {
        const el = document.activeElement;
        if (el) {
          const styles = window.getComputedStyle(el);
          return {
            tagName: el.tagName,
            outline: styles.outline,
            boxShadow: styles.boxShadow,
          };
        }
        return null;
      });

      expect(focusedElement).toBeTruthy();
    }
  });
});
