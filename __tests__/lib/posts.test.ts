import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import fs from "fs";
import path from "path";
import matter from "gray-matter";
import {
  getSortedPostsData,
  getAllPostIds,
  getPostData,
  getPostByTagAndSlug,
} from "@/lib/posts";

// Mock fs module
vi.mock("fs");
vi.mock("path");

// Helper to create mock Dirent objects
const createMockDirent = (name: string, isDirectory = false) => ({
  name,
  isDirectory: () => isDirectory,
  isFile: () => !isDirectory,
});

describe("lib/posts", () => {
  const mockPostsDirectory = "/mock/posts";
  const mockPostContent = `---
title: "Test Post"
date: "2025-01-15"
excerpt: "This is a test post"
tag: "testing"
slug: "test-post"
---

# Test Content

This is the content of the test post.`;

  const mockPostContent2 = `---
title: "Second Post"
date: "2025-01-14"
excerpt: "This is another test post"
tag: "nextjs"
slug: "second-post"
---

# Second Content

This is the content of the second post.`;

  beforeEach(() => {
    vi.clearAllMocks();

    // Mock path.join to return predictable paths
    vi.mocked(path.join).mockImplementation((...args) => args.join("/"));

    // Mock path.relative to return filename
    vi.mocked(path.relative).mockImplementation((from, to) => {
      const result = to.replace(from + "/", "");
      // Handle edge case where the result starts with /
      return result.startsWith("/") ? result.substring(1) : result;
    });

    // Mock process.cwd
    vi.spyOn(process, "cwd").mockReturnValue("/mock");
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe("getSortedPostsData", () => {
    it("should return sorted posts data", () => {
      // Mock fs.readdirSync to return test files
      vi.mocked(fs.readdirSync).mockReturnValue([
        createMockDirent("test-post.md"),
        createMockDirent("second-post.md"),
      ] as any);

      // Mock fs.readFileSync to return test content
      vi.mocked(fs.readFileSync)
        .mockReturnValueOnce(mockPostContent)
        .mockReturnValueOnce(mockPostContent2);

      const posts = getSortedPostsData();

      expect(posts).toHaveLength(2);
      expect(posts[0]?.title).toBe("Test Post");
      expect(posts[1]?.title).toBe("Second Post");
      // Should be sorted by date (newest first)
      expect(posts[0]?.date).toBe("2025-01-15");
      expect(posts[1]?.date).toBe("2025-01-14");
    });

    it("should calculate reading time correctly", () => {
      const longContent = `---
title: "Long Post"
date: "2025-01-15"
excerpt: "A long post"
tag: "testing"
slug: "long-post"
---

${"word ".repeat(600)}`; // 600 words = 3 min reading time

      vi.mocked(fs.readdirSync).mockReturnValue([
        createMockDirent("long-post.md"),
      ] as any);
      vi.mocked(fs.readFileSync).mockReturnValue(longContent);

      const posts = getSortedPostsData();

      expect(posts[0]?.readingTime).toBe(3);
    });

    it("should throw error for invalid frontmatter", () => {
      const invalidContent = `---
title: Invalid Post
---
Content without required fields`;

      vi.mocked(fs.readdirSync).mockReturnValue([
        createMockDirent("invalid.md"),
      ] as any);
      vi.mocked(fs.readFileSync).mockReturnValue(invalidContent);

      expect(() => getSortedPostsData()).toThrow("Invalid frontmatter");
    });

    it("should handle empty posts directory", () => {
      vi.mocked(fs.readdirSync).mockReturnValue([] as any);

      const posts = getSortedPostsData();

      expect(posts).toHaveLength(0);
    });
  });

  describe("getAllPostIds", () => {
    it("should return all post IDs with tag and slug", () => {
      vi.mocked(fs.readdirSync).mockReturnValue([
        createMockDirent("test-post.md"),
        createMockDirent("second-post.md"),
      ] as any);

      vi.mocked(fs.readFileSync)
        .mockReturnValueOnce(mockPostContent)
        .mockReturnValueOnce(mockPostContent2);

      const ids = getAllPostIds();

      expect(ids).toHaveLength(2);
      expect(ids[0]?.params).toEqual({
        tag: "testing",
        slug: "test-post",
      });
      expect(ids[1]?.params).toEqual({
        tag: "nextjs",
        slug: "second-post",
      });
    });

    it("should handle invalid frontmatter gracefully", () => {
      const invalidContent = `---
title: Invalid
---
Content`;

      vi.mocked(fs.readdirSync).mockReturnValue([
        createMockDirent("invalid.md"),
      ] as any);
      vi.mocked(fs.readFileSync).mockReturnValue(invalidContent);

      expect(() => getAllPostIds()).toThrow("Invalid frontmatter");
    });
  });

  describe("getPostData", () => {
    it("should return post data with HTML content", async () => {
      vi.mocked(fs.readFileSync).mockReturnValue(mockPostContent);

      const post = await getPostData("test-post");

      expect(post.id).toBe("test-post");
      expect(post.title).toBe("Test Post");
      expect(post.date).toBe("2025-01-15");
      expect(post.excerpt).toBe("This is a test post");
      expect(post.tag).toBe("testing");
      expect(post.slug).toBe("test-post");
      expect(post.contentHtml).toBeDefined();
      expect(post.contentHtml).toContain("<h1>Test Content</h1>");
    });

    it("should calculate reading time from content", async () => {
      const contentWithManyWords = `---
title: "Test Post"
date: "2025-01-15"
excerpt: "Test"
tag: "testing"
slug: "test-post"
---

${"word ".repeat(400)}`; // 400 words = 2 min

      vi.mocked(fs.readFileSync).mockReturnValue(contentWithManyWords);

      const post = await getPostData("test-post");

      expect(post.readingTime).toBe(2);
    });

    it("should throw error for invalid frontmatter", async () => {
      const invalidContent = `---
title: Invalid
---
Content`;

      vi.mocked(fs.readFileSync).mockReturnValue(invalidContent);

      await expect(getPostData("invalid")).rejects.toThrow(
        "Invalid frontmatter"
      );
    });
  });

  describe("getPostByTagAndSlug", () => {
    it("should find and return post by tag and slug", async () => {
      vi.mocked(fs.readdirSync).mockReturnValue([
        createMockDirent("test-post.md"),
        createMockDirent("second-post.md"),
      ] as any);

      vi.mocked(fs.readFileSync)
        .mockReturnValueOnce(mockPostContent)
        .mockReturnValueOnce(mockPostContent2);

      const post = await getPostByTagAndSlug("nextjs", "second-post");

      expect(post.title).toBe("Second Post");
      expect(post.tag).toBe("nextjs");
      expect(post.slug).toBe("second-post");
      expect(post.contentHtml).toBeDefined();
    });

    it("should skip files with invalid frontmatter", async () => {
      const invalidContent = `---
title: Invalid
---
Content`;

      vi.mocked(fs.readdirSync).mockReturnValue([
        createMockDirent("invalid.md"),
        createMockDirent("valid.md"),
      ] as any);

      vi.mocked(fs.readFileSync)
        .mockReturnValueOnce(invalidContent)
        .mockReturnValueOnce(mockPostContent);

      const post = await getPostByTagAndSlug("testing", "test-post");

      expect(post.title).toBe("Test Post");
    });

    it("should throw error when post not found", async () => {
      vi.mocked(fs.readdirSync).mockReturnValue([
        createMockDirent("test-post.md"),
      ] as any);
      vi.mocked(fs.readFileSync).mockReturnValue(mockPostContent);

      await expect(
        getPostByTagAndSlug("nonexistent", "nonexistent")
      ).rejects.toThrow("Post not found");
    });

    it("should return correct reading time and HTML content", async () => {
      vi.mocked(fs.readdirSync).mockReturnValue([
        createMockDirent("test-post.md"),
      ] as any);
      vi.mocked(fs.readFileSync).mockReturnValue(mockPostContent);

      const post = await getPostByTagAndSlug("testing", "test-post");

      expect(post.readingTime).toBeGreaterThan(0);
      expect(post.contentHtml).toContain("<h1>");
      expect(post.id).toBe("test-post");
    });
  });

  describe("edge cases", () => {
    it("should handle posts with minimal content", () => {
      const minimalContent = `---
title: "Min"
date: "2025-01-15"
excerpt: "Min"
tag: "test"
slug: "min"
---

Short.`;

      vi.mocked(fs.readdirSync).mockReturnValue([
        createMockDirent("min.md"),
      ] as any);
      vi.mocked(fs.readFileSync).mockReturnValue(minimalContent);

      const posts = getSortedPostsData();

      expect(posts[0]?.readingTime).toBe(1); // Minimum 1 minute
    });

    it("should handle posts with special characters in content", async () => {
      const specialContent = `---
title: "Special"
date: "2025-01-15"
excerpt: "Special chars"
tag: "testing"
slug: "special"
---

# Special Characters

<script>alert('xss')</script>
**Bold** and *italic* text.`;

      vi.mocked(fs.readFileSync).mockReturnValue(specialContent);

      const post = await getPostData("special");

      expect(post.contentHtml).toBeDefined();
      expect(post.title).toBe("Special");
    });
  });
});
