/**
 * Type-safe environment variable access with runtime validation
 * Centralizes environment variable handling with proper fallbacks and validation
 */

// ============================================================================
// Environment Variable Schema
// ============================================================================

/**
 * Schema for all environment variables used in the application
 */
const envSchema = {
  // Public environment variables (available in browser)
  NEXT_PUBLIC_BASE_URL: {
    required: false,
    default: "https://galahad-template.vercel.app",
    description: "Base URL for the site (used for SEO, OG images, RSS feed)",
  },

  // Server-only environment variables
  NODE_ENV: {
    required: true,
    default: "development",
    allowedValues: ["development", "production", "test"] as const,
    description: "Node environment",
  },

  // Optional analytics/monitoring
  NEXT_PUBLIC_GA_ID: {
    required: false,
    default: undefined,
    description: "Google Analytics tracking ID",
  },

  NEXT_PUBLIC_VERCEL_ENV: {
    required: false,
    default: undefined,
    allowedValues: ["production", "preview", "development"] as const,
    description: "Vercel environment",
  },
} as const;

type EnvSchema = typeof envSchema;
type EnvKey = keyof EnvSchema;

// ============================================================================
// Runtime Validation
// ============================================================================

/**
 * Validates an environment variable against its schema
 */
function validateEnvVar<K extends EnvKey>(
  key: K,
  value: string | undefined
): string | undefined {
  const schema = envSchema[key];

  // Check if required
  if (schema.required && !value) {
    throw new Error(
      `Missing required environment variable: ${key}${schema.description ? ` - ${schema.description}` : ""}`
    );
  }

  // Check allowed values
  if (
    value &&
    "allowedValues" in schema &&
    schema.allowedValues &&
    !schema.allowedValues.includes(value as never)
  ) {
    throw new Error(
      `Invalid value for ${key}: "${value}". Allowed values: ${schema.allowedValues.join(", ")}`
    );
  }

  return value ?? schema.default;
}

/**
 * Gets a type-safe environment variable with validation
 */
function getEnvVar<K extends EnvKey>(key: K): string | undefined {
  const value = process.env[key];
  return validateEnvVar(key, value);
}

// ============================================================================
// Validation on Module Load (Server-Side Only)
// ============================================================================

/**
 * Validates all required environment variables on server startup
 * This runs once when the module is loaded on the server
 */
function validateRequiredEnvVars(): void {
  // Only validate on server-side
  if (typeof window !== "undefined") return;

  const errors: string[] = [];

  for (const [key, schema] of Object.entries(envSchema)) {
    if (schema.required) {
      try {
        validateEnvVar(key as EnvKey, process.env[key]);
      } catch (error) {
        errors.push(error instanceof Error ? error.message : String(error));
      }
    }
  }

  if (errors.length > 0) {
    console.error("\n❌ Environment variable validation failed:\n");
    errors.forEach((error) => console.error(`  - ${error}`));
    console.error(
      "\n💡 Check your .env.local file and ensure all required variables are set.\n"
    );

    // In production, fail fast
    if (process.env.NODE_ENV === "production") {
      throw new Error("Environment validation failed. See errors above.");
    }
  }
}

// Run validation on server startup
validateRequiredEnvVars();

// ============================================================================
// Public API - Typed Environment Getters
// ============================================================================

/**
 * Get the base URL for the site with proper fallback
 */
export function getBaseUrl(): string {
  return (
    getEnvVar("NEXT_PUBLIC_BASE_URL") ?? "https://galahad-template.vercel.app"
  );
}

/**
 * Get the current environment
 */
export function getNodeEnv(): "development" | "production" | "test" {
  return process.env.NODE_ENV;
}

/**
 * Check if we're in production
 */
export function isProduction(): boolean {
  return getNodeEnv() === "production";
}

/**
 * Check if we're in development
 */
export function isDevelopment(): boolean {
  return getNodeEnv() === "development";
}

/**
 * Check if we're in test environment
 */
export function isTest(): boolean {
  return getNodeEnv() === "test";
}

/**
 * Get Google Analytics ID if configured
 */
export function getGoogleAnalyticsId(): string | undefined {
  return getEnvVar("NEXT_PUBLIC_GA_ID");
}

/**
 * Get Vercel environment
 */
export function getVercelEnv():
  | "production"
  | "preview"
  | "development"
  | undefined {
  return getEnvVar("NEXT_PUBLIC_VERCEL_ENV") as
    | "production"
    | "preview"
    | "development"
    | undefined;
}

/**
 * Check if running on Vercel
 */
export function isVercel(): boolean {
  return !!process.env["VERCEL"];
}

// ============================================================================
// Type Exports
// ============================================================================

export type { EnvKey, EnvSchema };

/**
 * Export the schema for documentation purposes
 */
export { envSchema };
