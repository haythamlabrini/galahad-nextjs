import { test, expect } from "@playwright/test";
import {
  setTheme,
  waitForThemeToggle,
  clearThemePreference,
} from "./helpers/theme-helpers";

test.describe("Theme Visual Regression Tests", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    await waitForThemeToggle(page);
  });

  test.afterEach(async ({ page }) => {
    await clearThemePreference(page);
  });

  test.describe("Homepage Screenshots", () => {
    test("homepage renders correctly in light mode (desktop)", async ({
      page,
    }) => {
      await setTheme(page, "light");
      await expect(page).toHaveScreenshot("homepage-light-desktop.png", {
        fullPage: true,
        maxDiffPixels: 100,
        threshold: 0.2,
      });
    });

    test("homepage renders correctly in dark mode (desktop)", async ({
      page,
    }) => {
      await setTheme(page, "dark");
      await expect(page).toHaveScreenshot("homepage-dark-desktop.png", {
        fullPage: true,
        maxDiffPixels: 100,
        threshold: 0.2,
      });
    });

    test("homepage renders correctly in light mode (mobile)", async ({
      page,
    }) => {
      await page.setViewportSize({ width: 375, height: 667 }); // iPhone SE
      await setTheme(page, "light");
      await expect(page).toHaveScreenshot("homepage-light-mobile.png", {
        fullPage: true,
        maxDiffPixels: 100,
        threshold: 0.2,
      });
    });

    test("homepage renders correctly in dark mode (mobile)", async ({
      page,
    }) => {
      await page.setViewportSize({ width: 375, height: 667 }); // iPhone SE
      await setTheme(page, "dark");
      await expect(page).toHaveScreenshot("homepage-dark-mobile.png", {
        fullPage: true,
        maxDiffPixels: 100,
        threshold: 0.2,
      });
    });
  });

  test.describe("Blog Page Screenshots", () => {
    test.beforeEach(async ({ page }) => {
      await page.goto("/blog");
      await waitForThemeToggle(page);
    });

    test("blog listing renders correctly in light mode", async ({ page }) => {
      await setTheme(page, "light");
      await expect(page).toHaveScreenshot("blog-listing-light.png", {
        fullPage: true,
        maxDiffPixels: 100,
        threshold: 0.2,
      });
    });

    test("blog listing renders correctly in dark mode", async ({ page }) => {
      await setTheme(page, "dark");
      await expect(page).toHaveScreenshot("blog-listing-dark.png", {
        fullPage: true,
        maxDiffPixels: 100,
        threshold: 0.2,
      });
    });
  });

  test.describe("Blog Post Screenshots", () => {
    test.beforeEach(async ({ page }) => {
      await page.goto("/blog/guide/getting-started");
      await waitForThemeToggle(page);
    });

    test("blog post renders correctly in light mode", async ({ page }) => {
      await setTheme(page, "light");
      await expect(page).toHaveScreenshot("blog-post-light.png", {
        fullPage: true,
        maxDiffPixels: 150,
        threshold: 0.2,
      });
    });

    test("blog post renders correctly in dark mode", async ({ page }) => {
      await setTheme(page, "dark");
      await expect(page).toHaveScreenshot("blog-post-dark.png", {
        fullPage: true,
        maxDiffPixels: 150,
        threshold: 0.2,
      });
    });
  });

  test.describe("Component Screenshots", () => {
    test("theme toggle shows all 3 states correctly", async ({ page }) => {
      await setTheme(page, "light");
      const toggle = page.locator(
        '[role="group"][aria-label="Theme selector"]'
      );
      await expect(toggle).toHaveScreenshot("theme-toggle-light-active.png", {
        maxDiffPixels: 50,
      });

      await setTheme(page, "system");
      await expect(toggle).toHaveScreenshot("theme-toggle-system-active.png", {
        maxDiffPixels: 50,
      });

      await setTheme(page, "dark");
      await expect(toggle).toHaveScreenshot("theme-toggle-dark-active.png", {
        maxDiffPixels: 50,
      });
    });

    test("header renders correctly in both themes", async ({ page }) => {
      const header = page.locator("header");

      await setTheme(page, "light");
      await expect(header).toHaveScreenshot("header-light.png", {
        maxDiffPixels: 50,
      });

      await setTheme(page, "dark");
      await expect(header).toHaveScreenshot("header-dark.png", {
        maxDiffPixels: 50,
      });
    });

    test("code blocks render with correct syntax highlighting", async ({
      page,
    }) => {
      await page.goto("/blog/guide/getting-started");
      await waitForThemeToggle(page);

      const codeBlock = page.locator("pre").first();

      await setTheme(page, "light");
      await expect(codeBlock).toHaveScreenshot("code-block-light.png", {
        maxDiffPixels: 100,
      });

      await setTheme(page, "dark");
      await expect(codeBlock).toHaveScreenshot("code-block-dark.png", {
        maxDiffPixels: 100,
      });
    });
  });

  test.describe("Theme Transition States", () => {
    test("captures visual state during theme transition", async ({ page }) => {
      await setTheme(page, "light");

      // Capture before transition
      await expect(page).toHaveScreenshot("before-transition-light.png", {
        animations: "disabled",
        maxDiffPixels: 100,
      });

      // Click dark mode (don't wait for transition)
      await page.getByRole("button", { name: "Dark mode" }).click();

      // Capture immediately after click (mid-transition)
      await page.waitForTimeout(50); // 50ms into 200ms transition
      await expect(page).toHaveScreenshot("during-transition.png", {
        animations: "allow",
        maxDiffPixels: 200,
      });

      // Capture after transition
      await page.waitForTimeout(200);
      await expect(page).toHaveScreenshot("after-transition-dark.png", {
        animations: "disabled",
        maxDiffPixels: 100,
      });
    });
  });

  test.describe("Component-Specific Visual Tests", () => {
    test("PostCard component renders correctly in both themes", async ({
      page,
    }) => {
      // This test assumes PostCard exists on homepage or a test page
      // Adjust selector based on actual implementation
      await page.goto("/");
      await waitForThemeToggle(page);

      const card = page.locator("article").first(); // Assuming PostCard uses article tag

      if ((await card.count()) > 0) {
        await setTheme(page, "light");
        await expect(card).toHaveScreenshot("post-card-light.png", {
          maxDiffPixels: 50,
        });

        await setTheme(page, "dark");
        await expect(card).toHaveScreenshot("post-card-dark.png", {
          maxDiffPixels: 50,
        });
      }
    });

    test("TechStack badges render correctly in both themes", async ({
      page,
    }) => {
      const techStack = page.locator("#tech-stack-heading").locator("..");

      if ((await techStack.count()) > 0) {
        await setTheme(page, "light");
        await expect(techStack).toHaveScreenshot("tech-stack-light.png", {
          maxDiffPixels: 100,
        });

        await setTheme(page, "dark");
        await expect(techStack).toHaveScreenshot("tech-stack-dark.png", {
          maxDiffPixels: 100,
        });
      }
    });
  });

  test.describe("Responsive Visual Tests", () => {
    const viewports = [
      { name: "mobile", width: 375, height: 667 }, // iPhone SE
      { name: "tablet", width: 768, height: 1024 }, // iPad
      { name: "desktop", width: 1280, height: 720 }, // HD
      { name: "wide", width: 1920, height: 1080 }, // Full HD
    ];

    for (const viewport of viewports) {
      test(`theme toggle adapts correctly on ${viewport.name}`, async ({
        page,
      }) => {
        await page.setViewportSize({
          width: viewport.width,
          height: viewport.height,
        });
        await setTheme(page, "light");

        const toggle = page.locator(
          '[role="group"][aria-label="Theme selector"]'
        );
        await expect(toggle).toHaveScreenshot(
          `theme-toggle-${viewport.name}.png`,
          { maxDiffPixels: 50 }
        );
      });
    }
  });
});
