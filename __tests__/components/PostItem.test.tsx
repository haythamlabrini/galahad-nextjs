import { describe, it, expect } from "vitest";
import { render, screen } from "@/__tests__/utils/test-utils";
import PostItem from "@/components/PostItem";

describe("PostItem Component", () => {
  const defaultProps = {
    tag: "testing",
    slug: "test-post",
    title: "Test Post Title",
    date: "2025-01-15",
    excerpt: "This is a test post excerpt describing the content.",
    readingTime: 5,
  };

  describe("Rendering", () => {
    it("should render post title", () => {
      render(<PostItem {...defaultProps} />);

      expect(screen.getByText("Test Post Title")).toBeInTheDocument();
    });

    it("should render post date", () => {
      render(<PostItem {...defaultProps} />);

      expect(screen.getByText("2025-01-15")).toBeInTheDocument();
    });

    it("should render post excerpt", () => {
      render(<PostItem {...defaultProps} />);

      expect(
        screen.getByText(/This is a test post excerpt/)
      ).toBeInTheDocument();
    });

    it("should render tag badge", () => {
      render(<PostItem {...defaultProps} />);

      expect(screen.getByText("testing")).toBeInTheDocument();
    });

    it("should render reading time when provided", () => {
      render(<PostItem {...defaultProps} />);

      expect(screen.getByText("5 min read")).toBeInTheDocument();
    });

    it("should not render reading time when not provided", () => {
      const propsWithoutReadingTime = { ...defaultProps };
      delete propsWithoutReadingTime.readingTime;

      render(<PostItem {...propsWithoutReadingTime} />);

      expect(screen.queryByText(/min read/)).not.toBeInTheDocument();
    });

    it("should render 'Read more' link", () => {
      render(<PostItem {...defaultProps} />);

      expect(screen.getByText("Read more →")).toBeInTheDocument();
    });
  });

  describe("Links", () => {
    it("should render post title as link with correct href", () => {
      render(<PostItem {...defaultProps} />);

      const titleLink = screen.getByRole("link", {
        name: "Test Post Title",
      });
      expect(titleLink).toHaveAttribute("href", "/blog/testing/test-post");
    });

    it("should render tag as link with correct href", () => {
      render(<PostItem {...defaultProps} />);

      const tagLink = screen.getByRole("link", { name: "testing" });
      expect(tagLink).toHaveAttribute("href", "/blog/testing");
    });

    it("should render 'Read more' link with correct href", () => {
      render(<PostItem {...defaultProps} />);

      const readMoreLink = screen.getByRole("link", {
        name: "Read more →",
      });
      expect(readMoreLink).toHaveAttribute("href", "/blog/testing/test-post");
    });

    it("should handle special characters in tag and slug", () => {
      const specialProps = {
        ...defaultProps,
        tag: "next-js",
        slug: "advanced-features",
      };

      render(<PostItem {...specialProps} />);

      const titleLink = screen.getByRole("link", {
        name: "Test Post Title",
      });
      expect(titleLink).toHaveAttribute(
        "href",
        "/blog/next-js/advanced-features"
      );
    });
  });

  describe("Semantic HTML", () => {
    it("should render as article element", () => {
      const { container } = render(<PostItem {...defaultProps} />);

      expect(container.querySelector("article")).toBeInTheDocument();
    });

    it("should have h2 heading for title", () => {
      render(<PostItem {...defaultProps} />);

      const heading = screen.getByRole("heading", { level: 2 });
      expect(heading).toHaveTextContent("Test Post Title");
    });

    it("should use time element for date", () => {
      const { container } = render(<PostItem {...defaultProps} />);

      const timeElement = container.querySelector("time");
      expect(timeElement).toBeInTheDocument();
      expect(timeElement).toHaveTextContent("2025-01-15");
    });

    it("should use paragraph element for excerpt", () => {
      const { container } = render(<PostItem {...defaultProps} />);

      const paragraph = container.querySelector("p");
      expect(paragraph).toBeInTheDocument();
      expect(paragraph).toHaveTextContent(/This is a test post excerpt/);
    });
  });

  describe("Accessibility", () => {
    it("should have accessible link text for title", () => {
      render(<PostItem {...defaultProps} />);

      const titleLink = screen.getByRole("link", {
        name: "Test Post Title",
      });
      expect(titleLink).toBeInTheDocument();
    });

    it("should have accessible link text for tag", () => {
      render(<PostItem {...defaultProps} />);

      const tagLink = screen.getByRole("link", { name: "testing" });
      expect(tagLink).toBeInTheDocument();
    });

    it("should have focus ring classes on links", () => {
      render(<PostItem {...defaultProps} />);

      const titleLink = screen.getByRole("link", {
        name: "Test Post Title",
      });
      expect(titleLink).toHaveClass("focus:ring-2", "focus:ring-brand-purple");
    });
  });

  describe("Edge cases", () => {
    it("should handle very long titles", () => {
      const longTitleProps = {
        ...defaultProps,
        title:
          "This is an extremely long post title that should still render correctly without breaking the layout or causing any issues",
      };

      render(<PostItem {...longTitleProps} />);

      expect(
        screen.getByText(/This is an extremely long post title/)
      ).toBeInTheDocument();
    });

    it("should handle very long excerpts", () => {
      const longExcerptProps = {
        ...defaultProps,
        excerpt:
          "This is a very long excerpt that contains a lot of text and information about the post content. ".repeat(
            5
          ),
      };

      render(<PostItem {...longExcerptProps} />);

      expect(
        screen.getByText(/This is a very long excerpt/)
      ).toBeInTheDocument();
    });

    it("should handle zero reading time", () => {
      const zeroReadingTimeProps = {
        ...defaultProps,
        readingTime: 0,
      };

      render(<PostItem {...zeroReadingTimeProps} />);

      // Zero is falsy, so reading time won't be displayed
      expect(screen.queryByText(/min read/)).not.toBeInTheDocument();
    });

    it("should handle large reading time", () => {
      const largeReadingTimeProps = {
        ...defaultProps,
        readingTime: 60,
      };

      render(<PostItem {...largeReadingTimeProps} />);

      expect(screen.getByText("60 min read")).toBeInTheDocument();
    });

    it("should handle special characters in excerpt", () => {
      const specialExcerptProps = {
        ...defaultProps,
        excerpt:
          "This excerpt has <special> & characters including 'quotes' and \"double quotes\"",
      };

      render(<PostItem {...specialExcerptProps} />);

      expect(
        screen.getByText(/This excerpt has <special>/)
      ).toBeInTheDocument();
    });
  });

  describe("Styling and Theme Support", () => {
    it("should have dark mode classes", () => {
      const { container } = render(<PostItem {...defaultProps} />);

      const article = container.querySelector("article");
      expect(article).toHaveClass("dark:border-white/10");
    });

    it("should have hover effects", () => {
      const { container } = render(<PostItem {...defaultProps} />);

      const article = container.querySelector("article");
      expect(article).toHaveClass("hover:-translate-y-1");
    });

    it("should have animation classes", () => {
      const { container } = render(<PostItem {...defaultProps} />);

      const article = container.querySelector("article");
      expect(article).toHaveClass("animate-slide-up");
    });
  });
});
