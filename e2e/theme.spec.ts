import { test, expect } from "@playwright/test";
import {
  setTheme,
  getTheme,
  getResolvedTheme,
  cycleThemeWithKeyboard,
  waitForThemeToggle,
  expectThemeButtonPressed,
  expectThemeAnnouncement,
  clearThemePreference,
  setSystemTheme,
  expectThemeColors,
  setReducedMotion,
} from "./helpers/theme-helpers";

test.describe("Theme Toggle - 3-State System", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    await waitForThemeToggle(page);
  });

  test.afterEach(async ({ page }) => {
    await clearThemePreference(page);
  });

  test.describe("Theme Toggle Buttons", () => {
    test("clicking light mode button switches to light theme", async ({
      page,
    }) => {
      await setTheme(page, "light");

      // Verify localStorage
      const storedTheme = await getTheme(page);
      expect(storedTheme).toBe("light");

      // Verify button state
      await expectThemeButtonPressed(page, "light");

      // Verify visual theme
      const resolvedTheme = await getResolvedTheme(page);
      expect(resolvedTheme).toBe("light");

      // Verify colors
      await expectThemeColors(page, "light");
    });

    test("clicking dark mode button switches to dark theme", async ({
      page,
    }) => {
      await setTheme(page, "dark");

      // Verify localStorage
      const storedTheme = await getTheme(page);
      expect(storedTheme).toBe("dark");

      // Verify button state
      await expectThemeButtonPressed(page, "dark");

      // Verify visual theme
      const resolvedTheme = await getResolvedTheme(page);
      expect(resolvedTheme).toBe("dark");

      // Verify colors
      await expectThemeColors(page, "dark");
    });

    test("clicking system mode button follows OS preference", async ({
      page,
    }) => {
      // Set system to dark
      await setSystemTheme(page, "dark");
      await setTheme(page, "system");

      // Verify localStorage
      const storedTheme = await getTheme(page);
      expect(storedTheme).toBe("system");

      // Verify button state
      await expectThemeButtonPressed(page, "system");

      // Should resolve to dark (following OS)
      const resolvedTheme = await getResolvedTheme(page);
      expect(resolvedTheme).toBe("dark");
    });

    test("system mode updates when OS preference changes", async ({ page }) => {
      await setTheme(page, "system");

      // Start with dark
      await setSystemTheme(page, "dark");
      await page.waitForTimeout(100);
      let resolved = await getResolvedTheme(page);
      expect(resolved).toBe("dark");

      // Switch to light
      await setSystemTheme(page, "light");
      await page.waitForTimeout(100);
      resolved = await getResolvedTheme(page);
      expect(resolved).toBe("light");
    });
  });

  test.describe("Theme Persistence", () => {
    test("theme persists after page refresh", async ({ page }) => {
      await setTheme(page, "dark");

      // Reload page
      await page.reload();
      await waitForThemeToggle(page);

      // Theme should still be dark
      const storedTheme = await getTheme(page);
      expect(storedTheme).toBe("dark");

      const resolvedTheme = await getResolvedTheme(page);
      expect(resolvedTheme).toBe("dark");
    });

    test("theme persists across navigation", async ({ page }) => {
      await setTheme(page, "dark");

      // Navigate to blog
      await page.click('a[href="/blog"]');
      await page.waitForURL("/blog");
      await waitForThemeToggle(page);

      // Theme should still be dark
      const storedTheme = await getTheme(page);
      expect(storedTheme).toBe("dark");

      const resolvedTheme = await getResolvedTheme(page);
      expect(resolvedTheme).toBe("dark");
    });

    test("localStorage correctly stores theme preference", async ({ page }) => {
      await setTheme(page, "light");
      expect(await getTheme(page)).toBe("light");

      await setTheme(page, "dark");
      expect(await getTheme(page)).toBe("dark");

      await setTheme(page, "system");
      expect(await getTheme(page)).toBe("system");
    });
  });

  test.describe("Keyboard Shortcut", () => {
    test("Cmd+Shift+L cycles through themes on Mac", async ({ page }) => {
      // Start with light
      await setTheme(page, "light");

      // Cycle to system
      await cycleThemeWithKeyboard(page, "mac");
      expect(await getTheme(page)).toBe("system");

      // Cycle to dark
      await cycleThemeWithKeyboard(page, "mac");
      expect(await getTheme(page)).toBe("dark");

      // Cycle back to light
      await cycleThemeWithKeyboard(page, "mac");
      expect(await getTheme(page)).toBe("light");
    });

    test("Ctrl+Shift+L cycles through themes on Windows/Linux", async ({
      page,
    }) => {
      // Start with dark
      await setTheme(page, "dark");

      // Cycle to light
      await cycleThemeWithKeyboard(page, "windows");
      expect(await getTheme(page)).toBe("light");

      // Cycle to system
      await cycleThemeWithKeyboard(page, "windows");
      expect(await getTheme(page)).toBe("system");

      // Cycle to dark
      await cycleThemeWithKeyboard(page, "windows");
      expect(await getTheme(page)).toBe("dark");
    });

    test("keyboard shortcut updates UI and localStorage", async ({ page }) => {
      await setTheme(page, "light");

      await cycleThemeWithKeyboard(page, "mac");

      // Verify localStorage updated
      expect(await getTheme(page)).toBe("system");

      // Verify button state updated
      await expectThemeButtonPressed(page, "system");
    });
  });

  test.describe("Accessibility", () => {
    test("ARIA live region announces theme changes", async ({ page }) => {
      await setTheme(page, "light");
      await expectThemeAnnouncement(page, "light");

      await setTheme(page, "dark");
      await expectThemeAnnouncement(page, "dark");

      await setTheme(page, "system");
      await expectThemeAnnouncement(page, "system");
    });

    test("theme buttons have correct aria-pressed state", async ({ page }) => {
      await setTheme(page, "light");
      await expectThemeButtonPressed(page, "light");

      // Verify other buttons are NOT pressed
      const systemButton = page.getByRole("button", { name: /System mode/i });
      await expect(systemButton).toHaveAttribute("aria-pressed", "false");

      const darkButton = page.getByRole("button", { name: "Dark mode" });
      await expect(darkButton).toHaveAttribute("aria-pressed", "false");
    });

    test("theme toggle is keyboard navigable", async ({ page }) => {
      // Focus on the light mode button directly
      const lightButton = page.getByRole("button", { name: "Light mode" });
      await lightButton.focus();

      // Verify it's focused
      const lightFocused = await page.evaluate(() =>
        document.activeElement?.getAttribute("aria-label")
      );
      expect(lightFocused).toBe("Light mode");

      // Tab to next button (system mode)
      await page.keyboard.press("Tab");
      const systemFocused = await page.evaluate(() =>
        document.activeElement?.getAttribute("aria-label")
      );
      expect(systemFocused).toMatch(/System mode/i);

      // Tab to dark mode button
      await page.keyboard.press("Tab");
      const darkFocused = await page.evaluate(() =>
        document.activeElement?.getAttribute("aria-label")
      );
      expect(darkFocused).toBe("Dark mode");
    });

    test("reduced motion disables animations", async ({ page }) => {
      await setReducedMotion(page, true);
      await setTheme(page, "light");

      // Get sun icon element
      const sunIcon = page
        .getByRole("button", { name: "Light mode" })
        .locator("svg");

      // Should NOT have rotation animation
      const hasAnimation = await sunIcon.evaluate((el) => {
        return window
          .getComputedStyle(el)
          .getPropertyValue("transition")
          .includes("transform");
      });

      expect(hasAnimation).toBe(false);
    });

    test("focus states are visible in both themes", async ({ page }) => {
      // Light mode
      await setTheme(page, "light");
      await page.getByRole("button", { name: "Light mode" }).focus();

      let hasFocus = await page.evaluate(() => {
        const el = document.activeElement;
        const styles = window.getComputedStyle(el!);
        return (
          styles.outlineWidth === "2px" ||
          styles.boxShadow.includes("rgb(124, 58, 237)")
        );
      });
      expect(hasFocus).toBe(true);

      // Dark mode
      await setTheme(page, "dark");
      await page.getByRole("button", { name: "Dark mode" }).focus();

      hasFocus = await page.evaluate(() => {
        const el = document.activeElement;
        const styles = window.getComputedStyle(el!);
        return (
          styles.outlineWidth === "2px" ||
          styles.boxShadow.includes("rgb(124, 58, 237)")
        );
      });
      expect(hasFocus).toBe(true);
    });
  });

  test.describe("Visual Transitions", () => {
    test("no layout shift during theme change", async ({ page }) => {
      // Get initial page height
      const initialHeight = await page.evaluate(
        () => document.body.scrollHeight
      );

      await setTheme(page, "dark");

      // Check height didn't change
      const newHeight = await page.evaluate(() => document.body.scrollHeight);
      expect(newHeight).toBe(initialHeight);
    });

    test("smooth transition between themes (no flickering)", async ({
      page,
    }) => {
      await setTheme(page, "light");

      // Capture initial state
      const initialBg = await page.evaluate(
        () => window.getComputedStyle(document.body).backgroundColor
      );

      // Start timing
      const start = Date.now();

      await setTheme(page, "dark");

      // Transition should take ~200ms
      const duration = Date.now() - start;
      expect(duration).toBeGreaterThanOrEqual(150); // Allow some variance
      expect(duration).toBeLessThan(500);

      // Background should have changed
      const finalBg = await page.evaluate(
        () => window.getComputedStyle(document.body).backgroundColor
      );
      expect(finalBg).not.toBe(initialBg);
    });

    test("purple accent visible in both themes", async ({ page }) => {
      // Light mode - check logo/heading
      await setTheme(page, "light");
      const lightPurple = await page.evaluate(() => {
        const purpleEl = document.querySelector(".text-brand-purple");
        if (!purpleEl) return null;
        return window.getComputedStyle(purpleEl).color;
      });
      expect(lightPurple).toContain("124"); // rgb(124, 58, 237)

      // Dark mode - check same element
      await setTheme(page, "dark");
      const darkPurple = await page.evaluate(() => {
        const purpleEl = document.querySelector(
          ".dark\\:text-brand-purple-dark, .text-brand-purple"
        );
        if (!purpleEl) return null;
        return window.getComputedStyle(purpleEl).color;
      });
      expect(darkPurple).toBeTruthy();
    });
  });
});
