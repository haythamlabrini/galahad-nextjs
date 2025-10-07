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

export function getSortedPostsData(): PostData[] {
  const fileNames = fs.readdirSync(postsDirectory);
  const allPostsData = fileNames.map((fileName) => {
    const id = fileName.replace(/\.md$/, "");
    const fullPath = path.join(postsDirectory, fileName);
    const fileContents = fs.readFileSync(fullPath, "utf8");
    const matterResult = matter(fileContents);

    // Validate frontmatter data with type guard
    if (!isPostFrontmatter(matterResult.data)) {
      throw new Error(`Invalid frontmatter in file: ${fileName}`);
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
  const fileNames = fs.readdirSync(postsDirectory);
  return fileNames.map((fileName) => {
    const fullPath = path.join(postsDirectory, fileName);
    const fileContents = fs.readFileSync(fullPath, "utf8");
    const matterResult = matter(fileContents);

    // Validate frontmatter data with type guard
    if (!isPostFrontmatter(matterResult.data)) {
      throw new Error(`Invalid frontmatter in file: ${fileName}`);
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
  const fileNames = fs.readdirSync(postsDirectory);

  for (const fileName of fileNames) {
    const fullPath = path.join(postsDirectory, fileName);
    const fileContents = fs.readFileSync(fullPath, "utf8");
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
        id: fileName.replace(/\.md$/, ""),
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
