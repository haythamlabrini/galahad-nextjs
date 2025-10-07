import { getPostByTagAndSlug } from "@/lib/posts";
import { ImageResponse } from "next/og";

export const alt = "Blog Post";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({
  params,
}: {
  params: Promise<{ tag: string; slug: string }>;
}) {
  const { tag, slug } = await params;
  const post = await getPostByTagAndSlug(tag, slug);

  return new ImageResponse(
    (
      <div
        style={{
          background: "#0a0a0a",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          padding: "80px",
          position: "relative",
        }}
      >
        {/* Post Title */}
        <div
          style={{
            fontSize: 72,
            fontWeight: "bold",
            color: "white",
            marginBottom: 20,
            lineHeight: 1.1,
            maxWidth: "900px",
          }}
        >
          {post.title}
        </div>

        {/* Post Excerpt */}
        <div
          style={{
            fontSize: 32,
            color: "#9ca3af",
            maxWidth: "900px",
            lineHeight: 1.3,
          }}
        >
          {post.excerpt}
        </div>

        {/* Tag Badge */}
        <div
          style={{
            position: "absolute",
            top: 60,
            right: 80,
            fontSize: 28,
            color: "#7C3AED",
            textTransform: "uppercase",
            fontWeight: "bold",
            letterSpacing: "0.1em",
          }}
        >
          {post.tag}
        </div>

        {/* Author/Brand */}
        <div
          style={{
            position: "absolute",
            bottom: 60,
            left: 80,
            fontSize: 36,
            color: "white",
            fontWeight: "bold",
          }}
        >
          Galahad Nextjs
        </div>

        {/* Reading Time */}
        {post.readingTime && (
          <div
            style={{
              position: "absolute",
              bottom: 60,
              right: 80,
              fontSize: 24,
              color: "#9ca3af",
              display: "flex",
              alignItems: "center",
            }}
          >
            {post.readingTime} min read
          </div>
        )}
      </div>
    ),
    { ...size }
  );
}
