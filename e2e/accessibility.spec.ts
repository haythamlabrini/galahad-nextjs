import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.describe("Accessibility Tests", () => {
  const pages = [
    { url: "/", name: "Homepage" },
    { url: "/blog", name: "Blog" },
  ];

  for (const { url, name } of pages) {
    test(`${name} should pass WCAG 2.1 Level AA`, async ({ page }) => {
      await page.goto(url);

      const accessibilityScanResults = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();

      expect(accessibilityScanResults.violations).toEqual([]);
    });

    test(`${name} should have proper heading hierarchy`, async ({ page }) => {
      await page.goto(url);

      const headings = await page.locator("h1, h2, h3, h4, h5, h6").all();
      const headingLevels = await Promise.all(
        headings.map(async (h) => {
          const tagName = await h.evaluate((el) => el.tagName);
          return parseInt(tagName.replace("H", ""));
        })
      );

      // Should have at least one h1
      expect(
        headingLevels.filter((level) => level === 1).length
      ).toBeGreaterThan(0);

      // Headings should not skip levels
      for (let i = 1; i < headingLevels.length; i++) {
        const diff = headingLevels[i]! - headingLevels[i - 1]!;
        expect(diff).toBeLessThanOrEqual(1);
      }
    });

    test(`${name} should have proper color contrast`, async ({ page }) => {
      await page.goto(url);

      const accessibilityScanResults = await new AxeBuilder({ page })
        .withTags(["color-contrast"])
        .analyze();

      expect(accessibilityScanResults.violations).toEqual([]);
    });

    test(`${name} should have accessible images`, async ({ page }) => {
      await page.goto(url);

      const images = page.locator("img");
      const imageCount = await images.count();

      for (let i = 0; i < imageCount; i++) {
        const img = images.nth(i);
        const alt = await img.getAttribute("alt");
        const ariaLabel = await img.getAttribute("aria-label");

        // Images should have alt text or aria-label
        expect(alt !== null || ariaLabel !== null).toBeTruthy();
      }
    });

    test(`${name} should have keyboard navigation`, async ({ page }) => {
      await page.goto(url);

      // Tab through interactive elements
      const interactiveElements = page.locator(
        "a, button, input, textarea, select"
      );
      const count = await interactiveElements.count();

      if (count > 0) {
        // Press Tab
        await page.keyboard.press("Tab");
        await page.waitForTimeout(100);

        // Should have focus on an interactive element
        const focusedElement = await page.evaluate(() => {
          const el = document.activeElement;
          return el?.tagName;
        });

        expect(["A", "BUTTON", "INPUT", "TEXTAREA", "SELECT"]).toContain(
          focusedElement
        );
      }
    });

    test(`${name} should have focus indicators`, async ({ page }) => {
      await page.goto(url);

      // Find a link or button
      const button = page.locator("a, button").first();

      if (await button.isVisible()) {
        await button.focus();

        // Check that focus is visible
        const focusStyles = await button.evaluate((el) => {
          const styles = window.getComputedStyle(el);
          return {
            outline: styles.outline,
            outlineWidth: styles.outlineWidth,
            boxShadow: styles.boxShadow,
          };
        });

        // Should have some form of focus indicator
        const hasFocusIndicator =
          focusStyles.outline !== "none" ||
          focusStyles.outlineWidth !== "0px" ||
          focusStyles.boxShadow !== "none";

        expect(hasFocusIndicator).toBeTruthy();
      }
    });

    test(`${name} should have accessible form elements`, async ({ page }) => {
      await page.goto(url);

      const inputs = page.locator("input, textarea, select");
      const inputCount = await inputs.count();

      for (let i = 0; i < inputCount; i++) {
        const input = inputs.nth(i);

        // Check for label association
        const id = await input.getAttribute("id");
        const ariaLabel = await input.getAttribute("aria-label");
        const ariaLabelledBy = await input.getAttribute("aria-labelledby");
        const placeholder = await input.getAttribute("placeholder");

        // Form elements should have labels or ARIA labels
        const hasLabel = id
          ? (await page.locator(`label[for="${id}"]`).count()) > 0
          : false;

        expect(
          hasLabel || ariaLabel || ariaLabelledBy || placeholder
        ).toBeTruthy();
      }
    });

    test(`${name} should have valid ARIA attributes`, async ({ page }) => {
      await page.goto(url);

      const accessibilityScanResults = await new AxeBuilder({ page })
        .withTags(["aria"])
        .analyze();

      expect(accessibilityScanResults.violations).toEqual([]);
    });

    test(`${name} should have proper landmark regions`, async ({ page }) => {
      await page.goto(url);

      // Check for main landmark
      const main = page.locator("main, [role='main']");
      await expect(main).toHaveCount(1);

      // Check for navigation landmarks
      const nav = page.locator("nav, [role='navigation']");
      expect(await nav.count()).toBeGreaterThan(0);
    });

    test(`${name} should support high contrast mode`, async ({ page }) => {
      await page.goto(url);

      // Emulate forced colors (high contrast mode)
      await page.emulateMedia({ forcedColors: "active" });

      const accessibilityScanResults = await new AxeBuilder({ page })
        .withTags(["color-contrast"])
        .analyze();

      expect(accessibilityScanResults.violations).toEqual([]);
    });
  }
});
