import { describe, it, expect } from "vitest";
import { render, screen } from "@/__tests__/utils/test-utils";
import BlogStats from "@/components/BlogStats";

describe("BlogStats Component", () => {
  describe("Basic rendering", () => {
    it("should render total posts when not filtered", () => {
      render(<BlogStats totalPosts={10} filteredPosts={10} />);

      expect(screen.getByText("10")).toBeInTheDocument();
      expect(screen.getByText("posts")).toBeInTheDocument();
    });

    it("should use singular 'post' for one post", () => {
      render(<BlogStats totalPosts={1} filteredPosts={1} />);

      expect(screen.getByText("1")).toBeInTheDocument();
      expect(screen.getByText("post")).toBeInTheDocument();
    });

    it("should use plural 'posts' for multiple posts", () => {
      render(<BlogStats totalPosts={5} filteredPosts={5} />);

      expect(screen.getByText("5")).toBeInTheDocument();
      expect(screen.getByText("posts")).toBeInTheDocument();
    });

    it("should render zero posts correctly", () => {
      render(<BlogStats totalPosts={0} filteredPosts={0} />);

      expect(screen.getByText("0")).toBeInTheDocument();
      expect(screen.getByText("posts")).toBeInTheDocument();
    });
  });

  describe("Filtered view", () => {
    it("should show filtered count when showFiltered is true", () => {
      render(
        <BlogStats totalPosts={10} filteredPosts={3} showFiltered={true} />
      );

      expect(screen.getByText("3")).toBeInTheDocument();
      expect(screen.getByText(/posts found/)).toBeInTheDocument();
      expect(screen.getByText(/10 total/)).toBeInTheDocument();
    });

    it("should use singular 'post' for one filtered post", () => {
      render(
        <BlogStats totalPosts={10} filteredPosts={1} showFiltered={true} />
      );

      expect(screen.getByText("1")).toBeInTheDocument();
      expect(screen.getByText(/post found/)).toBeInTheDocument();
    });

    it("should use plural 'posts' for multiple filtered posts", () => {
      render(
        <BlogStats totalPosts={10} filteredPosts={5} showFiltered={true} />
      );

      expect(screen.getByText("5")).toBeInTheDocument();
      expect(screen.getByText(/posts found/)).toBeInTheDocument();
    });

    it("should show separator bullet between counts", () => {
      render(
        <BlogStats totalPosts={10} filteredPosts={5} showFiltered={true} />
      );

      expect(screen.getByText("•")).toBeInTheDocument();
    });
  });

  describe("Edge cases", () => {
    it("should handle all posts filtered (same as total)", () => {
      render(
        <BlogStats totalPosts={10} filteredPosts={10} showFiltered={true} />
      );

      expect(screen.getByText("10")).toBeInTheDocument();
      expect(screen.getByText(/posts found/)).toBeInTheDocument();
      expect(screen.getByText(/10 total/)).toBeInTheDocument();
    });

    it("should handle no posts filtered", () => {
      render(
        <BlogStats totalPosts={10} filteredPosts={0} showFiltered={true} />
      );

      expect(screen.getByText("0")).toBeInTheDocument();
      expect(screen.getByText(/posts found/)).toBeInTheDocument();
    });

    it("should handle large numbers", () => {
      render(<BlogStats totalPosts={1000} filteredPosts={1000} />);

      expect(screen.getByText("1000")).toBeInTheDocument();
    });
  });

  describe("Accessibility", () => {
    it("should render with appropriate text contrast classes", () => {
      const { container } = render(
        <BlogStats totalPosts={10} filteredPosts={5} />
      );

      const statsDiv = container.querySelector("div");
      expect(statsDiv).toHaveClass(
        "text-brand-light-text-secondary",
        "dark:text-brand-dark-gray"
      );
    });

    it("should have readable text content", () => {
      render(
        <BlogStats totalPosts={10} filteredPosts={3} showFiltered={true} />
      );

      const text = screen.getByText(/posts found/);
      expect(text).toBeInTheDocument();
    });
  });
});
