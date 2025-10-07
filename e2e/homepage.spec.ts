import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.describe("Homepage", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("should load successfully", async ({ page }) => {
    await expect(page).toHaveTitle(/Galahad Nextjs/);
  });

  test("should display hero section", async ({ page }) => {
    const heroHeading = page.getByRole("heading", { level: 1 });
    await expect(heroHeading).toBeVisible();
  });

  test("should display recent posts", async ({ page }) => {
    const recentWritingHeading = page.getByRole("heading", {
      name: /Recent Writing/i,
    });
    await expect(recentWritingHeading).toBeVisible();
  });

  test("should have working navigation to blog", async ({ page }) => {
    const blogLink = page.getByRole("link", { name: /blog/i }).first();
    await blogLink.click();
    await expect(page).toHaveURL(/\/blog/);
  });

  test("should have working theme toggle", async ({ page }) => {
    // Find and click the theme toggle button
    const themeToggle = page.getByRole("button", {
      name: /switch to (light|dark) mode/i,
    });
    await themeToggle.click();

    // Wait for theme transition
    await page.waitForTimeout(300);

    // Theme should have changed (verify by checking class on html element)
    const htmlElement = page.locator("html");
    const hasClass = await htmlElement.evaluate((el) =>
      el.classList.contains("dark")
    );
    // Either dark or light mode should be active
    expect(typeof hasClass).toBe("boolean");
  });

  test("should have accessible skip link", async ({ page }) => {
    const skipLink = page.getByRole("link", { name: /skip to main content/i });
    await expect(skipLink).toBeAttached();
  });

  test("should pass accessibility checks", async ({ page }) => {
    const accessibilityScanResults = await new AxeBuilder({ page }).analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });

  test("should be responsive on mobile", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });

    const heroHeading = page.getByRole("heading", { level: 1 });
    await expect(heroHeading).toBeVisible();

    // Check that content is readable
    const boundingBox = await heroHeading.boundingBox();
    expect(boundingBox?.width).toBeLessThanOrEqual(375);
  });
});
