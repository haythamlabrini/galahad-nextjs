/**
 * Global type augmentations and environment variable declarations
 * This file provides type safety for process.env and other global augmentations
 */

declare global {
  namespace NodeJS {
    interface ProcessEnv {
      readonly NODE_ENV: "development" | "production" | "test";
      readonly NEXT_PUBLIC_BASE_URL?: string;
      readonly PORT?: string;
    }
  }
}

// Ensure this file is treated as a module
export {};
