import { describe, it, expect } from "vitest";
import {
  isString,
  isNumber,
  isBoolean,
  isObject,
  isArray,
  isDefined,
  isPostFrontmatter,
  isPostData,
  isSortOption,
  isValidEnv,
  isValidUrl,
  isValidEmail,
  isValidDateString,
  assert,
  assertDefined,
  assertString,
  assertNumber,
  validatePostFrontmatter,
  validatePostDataArray,
} from "@/lib/type-guards";

describe("lib/type-guards", () => {
  describe("Primitive type guards", () => {
    describe("isString", () => {
      it("should return true for strings", () => {
        expect(isString("hello")).toBe(true);
        expect(isString("")).toBe(true);
        expect(isString("123")).toBe(true);
      });

      it("should return false for non-strings", () => {
        expect(isString(123)).toBe(false);
        expect(isString(null)).toBe(false);
        expect(isString(undefined)).toBe(false);
        expect(isString({})).toBe(false);
        expect(isString([])).toBe(false);
      });
    });

    describe("isNumber", () => {
      it("should return true for valid numbers", () => {
        expect(isNumber(0)).toBe(true);
        expect(isNumber(123)).toBe(true);
        expect(isNumber(-456)).toBe(true);
        expect(isNumber(3.14)).toBe(true);
      });

      it("should return false for NaN", () => {
        expect(isNumber(NaN)).toBe(false);
      });

      it("should return false for non-numbers", () => {
        expect(isNumber("123")).toBe(false);
        expect(isNumber(null)).toBe(false);
        expect(isNumber(undefined)).toBe(false);
      });
    });

    describe("isBoolean", () => {
      it("should return true for booleans", () => {
        expect(isBoolean(true)).toBe(true);
        expect(isBoolean(false)).toBe(true);
      });

      it("should return false for non-booleans", () => {
        expect(isBoolean(1)).toBe(false);
        expect(isBoolean(0)).toBe(false);
        expect(isBoolean("true")).toBe(false);
        expect(isBoolean(null)).toBe(false);
      });
    });

    describe("isObject", () => {
      it("should return true for plain objects", () => {
        expect(isObject({})).toBe(true);
        expect(isObject({ key: "value" })).toBe(true);
      });

      it("should return false for null", () => {
        expect(isObject(null)).toBe(false);
      });

      it("should return false for arrays", () => {
        expect(isObject([])).toBe(false);
        expect(isObject([1, 2, 3])).toBe(false);
      });

      it("should return false for primitives", () => {
        expect(isObject("string")).toBe(false);
        expect(isObject(123)).toBe(false);
        expect(isObject(true)).toBe(false);
      });
    });

    describe("isArray", () => {
      it("should return true for arrays", () => {
        expect(isArray([])).toBe(true);
        expect(isArray([1, 2, 3])).toBe(true);
        expect(isArray(["a", "b"])).toBe(true);
      });

      it("should return false for non-arrays", () => {
        expect(isArray({})).toBe(false);
        expect(isArray(null)).toBe(false);
        expect(isArray("array")).toBe(false);
      });
    });

    describe("isDefined", () => {
      it("should return true for defined values", () => {
        expect(isDefined(0)).toBe(true);
        expect(isDefined("")).toBe(true);
        expect(isDefined(false)).toBe(true);
        expect(isDefined({})).toBe(true);
      });

      it("should return false for null and undefined", () => {
        expect(isDefined(null)).toBe(false);
        expect(isDefined(undefined)).toBe(false);
      });
    });
  });

  describe("Domain-specific type guards", () => {
    describe("isPostFrontmatter", () => {
      it("should return true for valid frontmatter", () => {
        const validFrontmatter = {
          title: "Test Post",
          date: "2025-01-15",
          excerpt: "Test excerpt",
          tag: "testing",
          slug: "test-post",
        };

        expect(isPostFrontmatter(validFrontmatter)).toBe(true);
      });

      it("should return false for missing required fields", () => {
        const missingTitle = {
          date: "2025-01-15",
          excerpt: "Test",
          tag: "test",
          slug: "test",
        };

        expect(isPostFrontmatter(missingTitle)).toBe(false);
      });

      it("should return false for invalid date format", () => {
        const invalidDate = {
          title: "Test",
          date: "01/15/2025", // Invalid format
          excerpt: "Test",
          tag: "test",
          slug: "test",
        };

        expect(isPostFrontmatter(invalidDate)).toBe(false);
      });

      it("should return false for non-string fields", () => {
        const nonStringField = {
          title: 123, // Should be string
          date: "2025-01-15",
          excerpt: "Test",
          tag: "test",
          slug: "test",
        };

        expect(isPostFrontmatter(nonStringField)).toBe(false);
      });

      it("should return false for non-objects", () => {
        expect(isPostFrontmatter(null)).toBe(false);
        expect(isPostFrontmatter("string")).toBe(false);
        expect(isPostFrontmatter([])).toBe(false);
      });
    });

    describe("isPostData", () => {
      it("should return true for valid post data", () => {
        const validPost = {
          id: "test-post",
          title: "Test Post",
          date: "2025-01-15",
          excerpt: "Test excerpt",
          tag: "testing",
          slug: "test-post",
          readingTime: 5,
        };

        expect(isPostData(validPost)).toBe(true);
      });

      it("should return true for post data without optional fields", () => {
        const minimalPost = {
          id: "test-post",
          title: "Test Post",
          date: "2025-01-15",
          excerpt: "Test excerpt",
          tag: "testing",
          slug: "test-post",
        };

        expect(isPostData(minimalPost)).toBe(true);
      });

      it("should return false for invalid contentHtml type", () => {
        const invalidContentHtml = {
          id: "test-post",
          title: "Test Post",
          date: "2025-01-15",
          excerpt: "Test",
          tag: "test",
          slug: "test",
          contentHtml: 123, // Should be string
        };

        expect(isPostData(invalidContentHtml)).toBe(false);
      });

      it("should return false for invalid readingTime type", () => {
        const invalidReadingTime = {
          id: "test-post",
          title: "Test Post",
          date: "2025-01-15",
          excerpt: "Test",
          tag: "test",
          slug: "test",
          readingTime: "5", // Should be number
        };

        expect(isPostData(invalidReadingTime)).toBe(false);
      });

      it("should return false when missing id", () => {
        const missingId = {
          title: "Test Post",
          date: "2025-01-15",
          excerpt: "Test",
          tag: "test",
          slug: "test",
        };

        expect(isPostData(missingId)).toBe(false);
      });
    });

    describe("isSortOption", () => {
      it("should return true for valid sort options", () => {
        expect(isSortOption("newest")).toBe(true);
        expect(isSortOption("oldest")).toBe(true);
        expect(isSortOption("title-asc")).toBe(true);
        expect(isSortOption("reading-time")).toBe(true);
      });

      it("should return false for invalid sort options", () => {
        expect(isSortOption("invalid")).toBe(false);
        expect(isSortOption("title-desc")).toBe(false);
        expect(isSortOption(123)).toBe(false);
        expect(isSortOption(null)).toBe(false);
      });
    });
  });

  describe("Validation utilities", () => {
    describe("isValidUrl", () => {
      it("should return true for valid URLs", () => {
        expect(isValidUrl("https://example.com")).toBe(true);
        expect(isValidUrl("http://localhost:3000")).toBe(true);
        expect(isValidUrl("https://example.com/path?query=value")).toBe(true);
      });

      it("should return false for invalid URLs", () => {
        expect(isValidUrl("not a url")).toBe(false);
        expect(isValidUrl("example.com")).toBe(false);
        expect(isValidUrl(123)).toBe(false);
      });
    });

    describe("isValidEmail", () => {
      it("should return true for valid emails", () => {
        expect(isValidEmail("test@example.com")).toBe(true);
        expect(isValidEmail("user.name@domain.co.uk")).toBe(true);
      });

      it("should return false for invalid emails", () => {
        expect(isValidEmail("invalid")).toBe(false);
        expect(isValidEmail("@example.com")).toBe(false);
        expect(isValidEmail("test@")).toBe(false);
        expect(isValidEmail(123)).toBe(false);
      });
    });

    describe("isValidDateString", () => {
      it("should return true for valid date strings", () => {
        expect(isValidDateString("2025-01-15")).toBe(true);
        expect(isValidDateString("2025-01-15T10:00:00Z")).toBe(true);
      });

      it("should return false for invalid date strings", () => {
        expect(isValidDateString("not a date")).toBe(false);
        // Note: Date constructor is lenient and "2025-13-45" is valid (rolls over to next year)
        expect(isValidDateString(123)).toBe(false);
      });
    });

    describe("isValidEnv", () => {
      it("should return true for valid environment", () => {
        expect(isValidEnv({ NODE_ENV: "development" })).toBe(true);
        expect(isValidEnv({ NODE_ENV: "production" })).toBe(true);
        expect(isValidEnv({ NODE_ENV: "test" })).toBe(true);
      });

      it("should return false for invalid NODE_ENV", () => {
        expect(isValidEnv({ NODE_ENV: "invalid" })).toBe(false);
        expect(isValidEnv({ NODE_ENV: 123 })).toBe(false);
      });

      it("should return false for non-objects", () => {
        expect(isValidEnv(null)).toBe(false);
        expect(isValidEnv("string")).toBe(false);
      });
    });
  });

  describe("Assertion functions", () => {
    describe("assert", () => {
      it("should not throw for truthy conditions", () => {
        expect(() => assert(true)).not.toThrow();
        expect(() => assert(1)).not.toThrow();
        expect(() => assert("string")).not.toThrow();
      });

      it("should throw for falsy conditions", () => {
        expect(() => assert(false)).toThrow("Assertion failed");
        expect(() => assert(0)).toThrow();
        expect(() => assert(null)).toThrow();
      });

      it("should throw with custom message", () => {
        expect(() => assert(false, "Custom error")).toThrow("Custom error");
      });
    });

    describe("assertDefined", () => {
      it("should not throw for defined values", () => {
        expect(() => assertDefined(0)).not.toThrow();
        expect(() => assertDefined("")).not.toThrow();
        expect(() => assertDefined(false)).not.toThrow();
      });

      it("should throw for null and undefined", () => {
        expect(() => assertDefined(null)).toThrow("Value must be defined");
        expect(() => assertDefined(undefined)).toThrow("Value must be defined");
      });
    });

    describe("assertString", () => {
      it("should not throw for strings", () => {
        expect(() => assertString("hello")).not.toThrow();
      });

      it("should throw for non-strings", () => {
        expect(() => assertString(123)).toThrow("Value must be a string");
        expect(() => assertString(null)).toThrow();
      });
    });

    describe("assertNumber", () => {
      it("should not throw for numbers", () => {
        expect(() => assertNumber(123)).not.toThrow();
      });

      it("should throw for non-numbers", () => {
        expect(() => assertNumber("123")).toThrow("Value must be a number");
        expect(() => assertNumber(NaN)).toThrow();
      });
    });
  });

  describe("Validation with detailed errors", () => {
    describe("validatePostFrontmatter", () => {
      it("should return success for valid frontmatter", () => {
        const valid = {
          title: "Test",
          date: "2025-01-15",
          excerpt: "Test",
          tag: "test",
          slug: "test",
        };

        const result = validatePostFrontmatter(valid);

        expect(result.success).toBe(true);
        if (result.success) {
          expect(result.data.title).toBe("Test");
        }
      });

      it("should return errors for missing fields", () => {
        const invalid = {
          title: "Test",
          // Missing other required fields
        };

        const result = validatePostFrontmatter(invalid);

        expect(result.success).toBe(false);
        if (!result.success) {
          expect(result.errors.length).toBeGreaterThan(0);
          expect(result.errors.some((e) => e.includes("date"))).toBe(true);
        }
      });

      it("should return error for invalid date format", () => {
        const invalidDate = {
          title: "Test",
          date: "01/15/2025",
          excerpt: "Test",
          tag: "test",
          slug: "test",
        };

        const result = validatePostFrontmatter(invalidDate);

        expect(result.success).toBe(false);
        if (!result.success) {
          expect(result.errors.some((e) => e.includes("YYYY-MM-DD"))).toBe(
            true
          );
        }
      });

      it("should return error for non-object input", () => {
        const result = validatePostFrontmatter("not an object");

        expect(result.success).toBe(false);
        if (!result.success) {
          expect(result.errors).toContain("Data must be an object");
        }
      });
    });

    describe("validatePostDataArray", () => {
      it("should return success for valid post array", () => {
        const validPosts = [
          {
            id: "post1",
            title: "Test 1",
            date: "2025-01-15",
            excerpt: "Test",
            tag: "test",
            slug: "test-1",
          },
          {
            id: "post2",
            title: "Test 2",
            date: "2025-01-14",
            excerpt: "Test",
            tag: "test",
            slug: "test-2",
          },
        ];

        const result = validatePostDataArray(validPosts);

        expect(result.success).toBe(true);
        if (result.success) {
          expect(result.data).toHaveLength(2);
        }
      });

      it("should return errors for invalid items", () => {
        const invalid = [
          {
            id: "valid",
            title: "Valid",
            date: "2025-01-15",
            excerpt: "Test",
            tag: "test",
            slug: "valid",
          },
          {
            // Missing required fields
            id: "invalid",
          },
        ];

        const result = validatePostDataArray(invalid);

        expect(result.success).toBe(false);
        if (!result.success) {
          expect(result.errors.length).toBeGreaterThan(0);
        }
      });

      it("should return error for non-array input", () => {
        const result = validatePostDataArray("not an array");

        expect(result.success).toBe(false);
        if (!result.success) {
          expect(result.errors).toContain("Data must be an array");
        }
      });
    });
  });
});
