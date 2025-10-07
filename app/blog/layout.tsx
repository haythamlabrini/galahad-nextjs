import type { Metadata } from "next";
import { getBaseUrl } from "@/lib/env";

const baseUrl = getBaseUrl();

export const metadata: Metadata = {
  title: "Blog | Haytham",
  description:
    "Insights and articles on web development, JavaScript, React, TypeScript, and modern frameworks.",
  alternates: {
    canonical: `${baseUrl}/blog`,
  },
  openGraph: {
    title: "Blog | Haytham",
    description:
      "Insights and articles on web development, JavaScript, React, TypeScript, and modern frameworks.",
    type: "website",
    url: `${baseUrl}/blog`,
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog | Haytham",
    description:
      "Insights and articles on web development, JavaScript, React, TypeScript, and modern frameworks.",
  },
};

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
