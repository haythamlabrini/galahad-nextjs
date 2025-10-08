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

  test("should display template features", async ({ page }) => {
    const featuresHeading = page.getByRole("heading", {
      name: /What's Included/i,
    });
    await expect(featuresHeading).toBeVisible();
  });

  test("should have working navigation to blog", async ({ page }) => {
    const blogLink = page.getByRole("link", { name: /blog/i }).first();
    await blogLink.click();
    await expect(page).toHaveURL(/\/blog/);
  });

  test("should have working theme toggle", async ({ page }) => {
    // Click the dark mode button
    const darkButton = page.getByRole("button", { name: "Dark mode" });
    await darkButton.click();

    // Wait for theme transition
    await page.waitForTimeout(300);

    // Verify dark theme is active
    const htmlElement = page.locator("html");
    await expect(htmlElement).toHaveClass(/dark/);

    // Click light mode button
    const lightButton = page.getByRole("button", { name: "Light mode" });
    await lightButton.click();
    await page.waitForTimeout(300);

    // Verify light theme is active (no dark class)
    await expect(htmlElement).not.toHaveClass(/dark/);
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
