/**
 * Runtime type guards and validation utilities
 * Provides type-safe runtime validation for external data
 */

import type { PostData, PostFrontmatter, SortOption } from "@/types";

/**
 * Type guard for string validation
 */
export function isString(value: unknown): value is string {
  return typeof value === "string";
}

/**
 * Type guard for number validation
 */
export function isNumber(value: unknown): value is number {
  return typeof value === "number" && !Number.isNaN(value);
}

/**
 * Type guard for boolean validation
 */
export function isBoolean(value: unknown): value is boolean {
  return typeof value === "boolean";
}

/**
 * Type guard for object validation (non-null)
 */
export function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/**
 * Type guard for array validation
 */
export function isArray<T>(value: unknown): value is T[] {
  return Array.isArray(value);
}

/**
 * Type guard for non-null/undefined values
 */
export function isDefined<T>(value: T | null | undefined): value is T {
  return value !== null && value !== undefined;
}

/**
 * Type guard for PostFrontmatter validation
 * Validates the structure of frontmatter data from markdown files
 */
export function isPostFrontmatter(data: unknown): data is PostFrontmatter {
  if (!isObject(data)) {
    return false;
  }

  const requiredFields = ["title", "date", "excerpt", "tag", "slug"] as const;

  for (const field of requiredFields) {
    if (!isString(data[field])) {
      return false;
    }
  }

  // Validate date format (YYYY-MM-DD)
  const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
  if (!dateRegex.test(data["date"] as string)) {
    return false;
  }

  return true;
}

/**
 * Type guard for PostData validation
 * Validates complete post data including optional fields
 */
export function isPostData(data: unknown): data is PostData {
  if (!isObject(data)) {
    return false;
  }

  // Check required fields
  if (!isString(data["id"]) || !isPostFrontmatter(data)) {
    return false;
  }

  // Check optional fields if present
  if ("contentHtml" in data && !isString(data["contentHtml"])) {
    return false;
  }

  if ("readingTime" in data && !isNumber(data["readingTime"])) {
    return false;
  }

  return true;
}

/**
 * Type guard for SortOption validation
 */
export function isSortOption(value: unknown): value is SortOption {
  const validOptions: SortOption[] = [
    "newest",
    "oldest",
    "title-asc",
    "reading-time",
  ];
  return isString(value) && validOptions.includes(value as SortOption);
}

/**
 * Type guard for environment variable validation
 */
export function isValidEnv(env: unknown): env is NodeJS.ProcessEnv {
  if (!isObject(env)) {
    return false;
  }

  // Check NODE_ENV is valid
  const nodeEnv = env["NODE_ENV"];
  if (
    nodeEnv !== "development" &&
    nodeEnv !== "production" &&
    nodeEnv !== "test"
  ) {
    return false;
  }

  return true;
}

/**
 * Type guard for valid URL string
 */
export function isValidUrl(value: unknown): value is string {
  if (!isString(value)) {
    return false;
  }

  try {
    new URL(value);
    return true;
  } catch {
    return false;
  }
}

/**
 * Type guard for valid email string
 */
export function isValidEmail(value: unknown): value is string {
  if (!isString(value)) {
    return false;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(value);
}

/**
 * Type guard for valid date string
 */
export function isValidDateString(value: unknown): value is string {
  if (!isString(value)) {
    return false;
  }

  const date = new Date(value);
  return !Number.isNaN(date.getTime());
}

/**
 * Assert function that throws if condition is false
 * Useful for runtime validation with type narrowing
 */
export function assert(
  condition: unknown,
  message = "Assertion failed"
): asserts condition {
  if (!condition) {
    throw new Error(message);
  }
}

/**
 * Assert function for defined values (non-null/undefined)
 */
export function assertDefined<T>(
  value: T | null | undefined,
  message = "Value must be defined"
): asserts value is T {
  assert(isDefined(value), message);
}

/**
 * Assert function for string values
 */
export function assertString(
  value: unknown,
  message = "Value must be a string"
): asserts value is string {
  assert(isString(value), message);
}

/**
 * Assert function for number values
 */
export function assertNumber(
  value: unknown,
  message = "Value must be a number"
): asserts value is number {
  assert(isNumber(value), message);
}

/**
 * Validation result type for more detailed error handling
 */
export type ValidationResult<T> =
  | { success: true; data: T }
  | { success: false; errors: string[] };

/**
 * Validate PostFrontmatter with detailed error messages
 */
export function validatePostFrontmatter(
  data: unknown
): ValidationResult<PostFrontmatter> {
  const errors: string[] = [];

  if (!isObject(data)) {
    return { success: false, errors: ["Data must be an object"] };
  }

  const requiredFields = ["title", "date", "excerpt", "tag", "slug"] as const;

  for (const field of requiredFields) {
    if (!isString(data[field])) {
      errors.push(`Field '${field}' must be a non-empty string`);
    }
  }

  // Validate date format
  if (isString(data["date"])) {
    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
    if (!dateRegex.test(data["date"])) {
      errors.push("Field 'date' must be in YYYY-MM-DD format");
    }
  }

  if (errors.length > 0) {
    return { success: false, errors };
  }

  // At this point, we know all required fields are strings
  return {
    success: true,
    data: {
      title: data["title"] as string,
      date: data["date"] as string,
      excerpt: data["excerpt"] as string,
      tag: data["tag"] as string,
      slug: data["slug"] as string,
    },
  };
}

/**
 * Validate array of PostData
 */
export function validatePostDataArray(
  data: unknown
): ValidationResult<PostData[]> {
  if (!isArray(data)) {
    return { success: false, errors: ["Data must be an array"] };
  }

  const errors: string[] = [];
  const validPosts: PostData[] = [];

  for (let i = 0; i < data.length; i++) {
    const item = data[i];
    if (!isPostData(item)) {
      errors.push(`Item at index ${i} is not a valid PostData object`);
    } else {
      validPosts.push(item);
    }
  }

  if (errors.length > 0) {
    return { success: false, errors };
  }

  return { success: true, data: validPosts };
}
