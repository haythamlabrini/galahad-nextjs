import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
  test: {
    // Test environment configuration
    environment: "jsdom",

    // Setup files
    setupFiles: ["./vitest.setup.ts"],

    // Global test settings
    globals: true,

    // Coverage configuration
    coverage: {
      provider: "v8",
      reporter: ["text", "json", "html", "lcov"],
      exclude: [
        "node_modules/**",
        ".next/**",
        "out/**",
        "dist/**",
        "**/*.d.ts",
        "**/*.config.*",
        "**/coverage/**",
        "**/.{next,taskmaster,cursor,github}/**",
        "vitest.setup.ts",
        "playwright.config.ts",
        "e2e/**",
        "app/layout.tsx", // Root layout - mostly Next.js boilerplate
        "app/sitemap.ts", // Sitemap generation
        "app/robots.ts", // Robots.txt generation
      ],
      include: ["app/**/*.{ts,tsx}", "components/**/*.{ts,tsx}", "lib/**/*.ts"],
      all: true,
      thresholds: {
        lines: 70,
        functions: 70,
        branches: 70,
        statements: 70,
      },
    },

    // Include/exclude patterns
    include: ["**/*.{test,spec}.{ts,tsx}"],
    exclude: ["node_modules", ".next", "out", "dist", "e2e"],

    // Retry failed tests
    retry: 1,

    // Test timeout
    testTimeout: 10000,

    // Reporter configuration
    reporters: ["verbose"],

    // Mock reset behavior
    mockReset: true,
    restoreMocks: true,
    clearMocks: true,
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./"),
    },
  },
});
