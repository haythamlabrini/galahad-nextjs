import type { Page } from "@playwright/test";
import { expect } from "@playwright/test";

/**
 * Theme Helper Functions for E2E Testing
 *
 * Provides reusable utilities for testing the 3-state theme system
 * (Light/System/Dark) in the Galahad Next.js template.
 */

export type ThemeMode = "light" | "dark" | "system";

/**
 * Set the theme to a specific mode by clicking the corresponding button
 */
export async function setTheme(page: Page, theme: ThemeMode): Promise<void> {
  const buttonLabels: Record<ThemeMode, string | RegExp> = {
    light: "Light mode",
    dark: "Dark mode",
    system: /System mode/i,
  };

  await page.getByRole("button", { name: buttonLabels[theme] }).click();
  await waitForThemeTransition(page);
}

/**
 * Get the current theme from localStorage
 */
export async function getTheme(page: Page): Promise<string | null> {
  return await page.evaluate(() => localStorage.getItem("theme"));
}

/**
 * Get the resolved theme (what's actually being displayed)
 */
export async function getResolvedTheme(page: Page): Promise<"light" | "dark"> {
  const htmlClass = await page.evaluate(() =>
    document.documentElement.classList.contains("dark")
  );
  return htmlClass ? "dark" : "light";
}

/**
 * Cycle through themes using keyboard shortcut (Cmd/Ctrl+Shift+L)
 */
export async function cycleThemeWithKeyboard(
  page: Page,
  platform: "mac" | "windows" = "mac"
): Promise<void> {
  if (platform === "mac") {
    await page.keyboard.press("Meta+Shift+L");
  } else {
    await page.keyboard.press("Control+Shift+L");
  }
  await waitForThemeTransition(page);
}

/**
 * Wait for theme transition to complete (200ms default)
 */
export async function waitForThemeTransition(
  page: Page,
  duration = 250
): Promise<void> {
  await page.waitForTimeout(duration);
}

/**
 * Get computed background color of an element
 */
export async function getBackgroundColor(
  page: Page,
  selector: string
): Promise<string> {
  return await page.evaluate((sel) => {
    const el = document.querySelector(sel);
    if (!el) throw new Error(`Element not found: ${sel}`);
    return window.getComputedStyle(el).backgroundColor;
  }, selector);
}

/**
 * Get computed text color of an element
 */
export async function getTextColor(
  page: Page,
  selector: string
): Promise<string> {
  return await page.evaluate((sel) => {
    const el = document.querySelector(sel);
    if (!el) throw new Error(`Element not found: ${sel}`);
    return window.getComputedStyle(el).color;
  }, selector);
}

/**
 * Get all computed colors of an element (bg, text, border)
 */
export async function getComputedColors(
  page: Page,
  selector: string
): Promise<{
  background: string;
  color: string;
  borderColor: string;
}> {
  return await page.evaluate((sel) => {
    const el = document.querySelector(sel);
    if (!el) throw new Error(`Element not found: ${sel}`);
    const styles = window.getComputedStyle(el);
    return {
      background: styles.backgroundColor,
      color: styles.color,
      borderColor: styles.borderColor,
    };
  }, selector);
}

/**
 * Set reduced motion preference
 */
export async function setReducedMotion(
  page: Page,
  enabled: boolean
): Promise<void> {
  await page.emulateMedia({
    reducedMotion: enabled ? "reduce" : "no-preference",
  });
}

/**
 * Clear theme preference from localStorage
 */
export async function clearThemePreference(page: Page): Promise<void> {
  await page.evaluate(() => localStorage.removeItem("theme"));
}

/**
 * Verify theme button is pressed (active state)
 */
export async function expectThemeButtonPressed(
  page: Page,
  theme: ThemeMode
): Promise<void> {
  const buttonLabels: Record<ThemeMode, string | RegExp> = {
    light: "Light mode",
    dark: "Dark mode",
    system: /System mode/i,
  };

  const button = page.getByRole("button", { name: buttonLabels[theme] });
  await expect(button).toHaveAttribute("aria-pressed", "true");
}

/**
 * Verify ARIA live region announces theme change
 */
export async function expectThemeAnnouncement(
  page: Page,
  theme: ThemeMode
): Promise<void> {
  const announcement = page.getByRole("status");
  await expect(announcement).toContainText(`Theme changed to ${theme} mode`);
}

/**
 * Convert RGB string to hex color
 */
export function rgbToHex(rgb: string): string {
  const match = rgb.match(/^rgb\((\d+),\s*(\d+),\s*(\d+)\)$/);
  if (!match) return rgb;

  const [, r, g, b] = match;
  const hexParts = [r, g, b].map((x) => {
    const num = Number(x ?? "0");
    const hex = num.toString(16);
    return hex.length === 1 ? "0" + hex : hex;
  });
  return "#" + hexParts.join("");
}

/**
 * Check if element has focus ring (purple outline)
 */
export async function hasFocusRing(
  page: Page,
  selector: string
): Promise<boolean> {
  return await page.evaluate((sel) => {
    const el = document.querySelector(sel);
    if (!el) return false;
    const styles = window.getComputedStyle(el);
    // Check for ring-2 ring-brand-purple focus state
    return (
      styles.outlineWidth === "2px" ||
      styles.boxShadow.includes("rgb(124, 58, 237)") // #7C3AED
    );
  }, selector);
}

/**
 * Set system theme preference (dark/light)
 */
export async function setSystemTheme(
  page: Page,
  scheme: "light" | "dark"
): Promise<void> {
  await page.emulateMedia({ colorScheme: scheme });
}

/**
 * Verify no layout shift occurred
 */
export async function expectNoLayoutShift(page: Page): Promise<void> {
  const cls = await page.evaluate(() => {
    return new Promise<number>((resolve) => {
      let clsScore = 0;
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (
            entry.entryType === "layout-shift" &&
            !(entry as any).hadRecentInput
          ) {
            clsScore += (entry as any).value;
          }
        }
        resolve(clsScore);
      }).observe({ type: "layout-shift", buffered: true });

      setTimeout(() => resolve(clsScore), 1000);
    });
  });

  expect(cls).toBeLessThan(0.1); // Good CLS score threshold
}

/**
 * Wait for theme toggle to be mounted (avoid hydration issues)
 */
export async function waitForThemeToggle(page: Page): Promise<void> {
  await page.waitForSelector('[role="group"][aria-label="Theme selector"]', {
    state: "visible",
  });
}

/**
 * Verify theme colors match expected values
 */
export async function expectThemeColors(
  page: Page,
  expectedTheme: "light" | "dark"
): Promise<void> {
  const bodyBg = await getBackgroundColor(page, "body");
  const bodyColor = await getTextColor(page, "body");

  if (expectedTheme === "light") {
    // White background: rgb(255, 255, 255)
    expect(bodyBg).toMatch(/rgb\(255,\s*255,\s*255\)/);
    // Dark text: rgb(17, 17, 17) - #111111
    expect(bodyColor).toMatch(/rgb\(17,\s*17,\s*17\)/);
  } else {
    // Dark background: rgb(17, 17, 17) - #111111
    expect(bodyBg).toMatch(/rgb\(17,\s*17,\s*17\)/);
    // Light text: white with 87% opacity (could be rgba or oklab color space)
    // Tailwind v4 uses oklab color space: oklab(0.999994 ... / 0.87)
    // We just check it contains opacity around 0.87
    expect(bodyColor).toMatch(/0\.8[6-8]/);
  }
}
