import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import remarkGfm from "remark-gfm";
import remarkHtml from "remark-html";
import type { PostData, PostParams } from "@/types";
import { isPostFrontmatter } from "@/lib/type-guards";

const postsDirectory = path.join(process.cwd(), "posts");

/**
 * Calculate reading time based on word count (avg 200 words per minute)
 */
function calculateReadingTime(content: string): number {
  const wordsPerMinute = 200;
  const wordCount = content.trim().split(/\s+/).length;
  const readingTime = Math.ceil(wordCount / wordsPerMinute);
  return readingTime;
}

// Re-export PostData for backward compatibility
export type { PostData };

/**
 * Recursively get all .md files from posts directory
 */
function getAllMarkdownFiles(dir: string): string[] {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files: string[] = [];

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...getAllMarkdownFiles(fullPath));
    } else if (entry.isFile() && entry.name.endsWith(".md")) {
      files.push(fullPath);
    }
  }

  return files;
}

export function getSortedPostsData(): PostData[] {
  const filePaths = getAllMarkdownFiles(postsDirectory);
  const allPostsData = filePaths.map((filePath) => {
    const relativePath = path.relative(postsDirectory, filePath);
    const id = relativePath.replace(/\.md$/, "");
    const fileContents = fs.readFileSync(filePath, "utf8");
    const matterResult = matter(fileContents);

    // Validate frontmatter data with type guard
    if (!isPostFrontmatter(matterResult.data)) {
      throw new Error(`Invalid frontmatter in file: ${relativePath}`);
    }

    const frontmatter = matterResult.data;

    return {
      id,
      title: frontmatter.title,
      date: frontmatter.date,
      excerpt: frontmatter.excerpt,
      tag: frontmatter.tag,
      slug: frontmatter.slug,
      readingTime: calculateReadingTime(matterResult.content),
    } satisfies PostData;
  });

  return allPostsData.sort((a, b) => {
    if (a.date < b.date) {
      return 1;
    } else {
      return -1;
    }
  });
}

export function getAllPostIds(): { params: PostParams }[] {
  const filePaths = getAllMarkdownFiles(postsDirectory);
  return filePaths.map((filePath) => {
    const relativePath = path.relative(postsDirectory, filePath);
    const fileContents = fs.readFileSync(filePath, "utf8");
    const matterResult = matter(fileContents);

    // Validate frontmatter data with type guard
    if (!isPostFrontmatter(matterResult.data)) {
      throw new Error(`Invalid frontmatter in file: ${relativePath}`);
    }

    const frontmatter = matterResult.data;

    return {
      params: {
        tag: frontmatter.tag,
        slug: frontmatter.slug,
      },
    };
  });
}

export async function getPostData(id: string): Promise<PostData> {
  const fullPath = path.join(postsDirectory, `${id}.md`);
  const fileContents = fs.readFileSync(fullPath, "utf8");
  const matterResult = matter(fileContents);

  // Validate frontmatter data with type guard
  if (!isPostFrontmatter(matterResult.data)) {
    throw new Error(`Invalid frontmatter in file: ${id}.md`);
  }

  const frontmatter = matterResult.data;

  const processedContent = await remark()
    .use(remarkGfm)
    .use(remarkHtml)
    .process(matterResult.content);
  const contentHtml = processedContent.toString();

  return {
    id,
    contentHtml,
    title: frontmatter.title,
    date: frontmatter.date,
    excerpt: frontmatter.excerpt,
    tag: frontmatter.tag,
    slug: frontmatter.slug,
    readingTime: calculateReadingTime(matterResult.content),
  } satisfies PostData;
}

export async function getPostByTagAndSlug(
  tag: string,
  slug: string
): Promise<PostData> {
  // Find the file that matches the tag and slug
  const filePaths = getAllMarkdownFiles(postsDirectory);

  for (const filePath of filePaths) {
    const relativePath = path.relative(postsDirectory, filePath);
    const fileContents = fs.readFileSync(filePath, "utf8");
    const matterResult = matter(fileContents);

    // Validate frontmatter data with type guard
    if (!isPostFrontmatter(matterResult.data)) {
      continue; // Skip invalid files
    }

    const frontmatter = matterResult.data;

    if (frontmatter.tag === tag && frontmatter.slug === slug) {
      const processedContent = await remark()
        .use(remarkGfm)
        .use(remarkHtml)
        .process(matterResult.content);
      const contentHtml = processedContent.toString();

      return {
        id: relativePath.replace(/\.md$/, ""),
        contentHtml,
        title: frontmatter.title,
        date: frontmatter.date,
        excerpt: frontmatter.excerpt,
        tag: frontmatter.tag,
        slug: frontmatter.slug,
        readingTime: calculateReadingTime(matterResult.content),
      } satisfies PostData;
    }
  }

  throw new Error(`Post not found for tag: ${tag}, slug: ${slug}`);
}
