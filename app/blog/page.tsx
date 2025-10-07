import { getSortedPostsData } from "@/lib/posts";
import BlogList from "@/components/BlogList";
import { generateItemListSchema } from "@/lib/structured-data";
import { getBaseUrl } from "@/lib/env";

export default function Blog() {
  const allPosts = getSortedPostsData();
  const baseUrl = getBaseUrl();
  const itemListSchema = generateItemListSchema(allPosts, baseUrl);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />
      <BlogList allPosts={allPosts} />
    </>
  );
}
