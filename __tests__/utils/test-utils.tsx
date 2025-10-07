import { type ReactElement } from "react";
import { render, type RenderOptions } from "@testing-library/react";
import { ThemeProvider } from "next-themes";

/**
 * Custom render function that wraps components with necessary providers
 */
function customRender(
  ui: ReactElement,
  options?: Omit<RenderOptions, "wrapper">
) {
  const Wrapper = ({ children }: { children: React.ReactNode }) => {
    return (
      <ThemeProvider attribute="class" defaultTheme="light">
        {children}
      </ThemeProvider>
    );
  };

  return render(ui, { wrapper: Wrapper, ...options });
}

// Re-export everything from testing-library
export * from "@testing-library/react";
export { customRender as render };

/**
 * Mock post data for testing
 */
export const mockPost = {
  id: "test-post",
  title: "Test Post Title",
  date: "2025-01-15",
  excerpt: "This is a test post excerpt for testing purposes",
  tag: "testing",
  slug: "test-post-slug",
  readingTime: 5,
};

export const mockPosts = [
  mockPost,
  {
    id: "second-post",
    title: "Second Test Post",
    date: "2025-01-14",
    excerpt: "Another test post",
    tag: "nextjs",
    slug: "second-post-slug",
    readingTime: 3,
  },
  {
    id: "third-post",
    title: "Third Test Post",
    date: "2025-01-13",
    excerpt: "Yet another test post",
    tag: "testing",
    slug: "third-post-slug",
    readingTime: 7,
  },
];

/**
 * Mock HTML content for testing
 */
export const mockHtmlContent = `
  <h1>Test Heading</h1>
  <p>This is a test paragraph with some content.</p>
  <pre><code class="language-typescript">const test = "code";</code></pre>
`;
