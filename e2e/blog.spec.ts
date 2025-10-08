import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.describe("Blog Page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/blog");
  });

  test("should display blog posts", async ({ page }) => {
    // Check for blog heading
    const heading = page.getByRole("heading", { level: 1 });
    await expect(heading).toBeVisible();

    // Check for at least one post (if posts exist)
    const articles = page.locator("article");
    const count = await articles.count();

    if (count > 0) {
      await expect(articles.first()).toBeVisible();
    }
  });

  test("should have working search functionality", async ({ page }) => {
    const searchInput = page.getByPlaceholder(/search/i);
    await expect(searchInput).toBeVisible();

    // Type in search box
    await searchInput.fill("test");
    await page.waitForTimeout(300); // Wait for debounce

    // Search should update results
    await expect(searchInput).toHaveValue("test");
  });

  test("should display post metadata", async ({ page }) => {
    const articles = page.locator("article");
    const count = await articles.count();

    if (count > 0) {
      const firstArticle = articles.first();

      // Should have title
      const title = firstArticle.getByRole("heading", { level: 2 });
      await expect(title).toBeVisible();

      // Should have date
      const date = firstArticle.locator("time");
      await expect(date).toBeVisible();
    }
  });

  test("should allow clicking on a post", async ({ page }) => {
    const articles = page.locator("article");
    const count = await articles.count();

    if (count > 0) {
      // Find "Read more" link - matches both "Read more" and "Read more →"
      const firstPostLink = articles.first().locator('a:has-text("Read more")');
      await firstPostLink.click();

      // Should navigate to post detail page
      await expect(page).toHaveURL(/\/blog\/.+\/.+/);
    }
  });

  test("should have tag filtering", async ({ page }) => {
    const tags = page.locator("button[class*='tag'], a[class*='tag']");
    const tagCount = await tags.count();

    if (tagCount > 0) {
      await tags.first().click();
      await page.waitForTimeout(300);

      // URL should change or posts should filter
      const articles = page.locator("article");
      await expect(articles.first()).toBeVisible();
    }
  });

  test("should have sort options", async ({ page }) => {
    const sortButton = page.getByRole("button", { name: /sort/i });

    if (await sortButton.isVisible()) {
      await sortButton.click();

      // Should show sort options
      const sortOptions = page.locator("[role='menuitem'], [role='option']");
      const optionsCount = await sortOptions.count();

      expect(optionsCount).toBeGreaterThan(0);
    }
  });

  test("should pass accessibility checks", async ({ page }) => {
    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });

  test("should be responsive on tablet", async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 });

    const heading = page.getByRole("heading", { level: 1 });
    await expect(heading).toBeVisible();

    const articles = page.locator("article");
    if ((await articles.count()) > 0) {
      await expect(articles.first()).toBeVisible();
    }
  });
});
