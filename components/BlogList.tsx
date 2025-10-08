"use client";

import { useState, useMemo } from "react";
import type { PostData } from "@/lib/posts";
import PostItem from "@/components/PostItem";
import BlogSearch from "@/components/BlogSearch";
import TagFilter from "@/components/TagFilter";
import SortDropdown, { type SortOption } from "@/components/SortDropdown";
import BlogStats from "@/components/BlogStats";
import EmptyState from "@/components/EmptyState";

interface BlogListProps {
  allPosts: PostData[];
}

export default function BlogList({ allPosts }: BlogListProps) {
  // State
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<SortOption>("newest");

  // Get unique tags and post counts
  const { uniqueTags, postCountByTag } = useMemo(() => {
    const tags = Array.from(new Set(allPosts.map((post) => post.tag))).sort();
    const countByTag = tags.reduce(
      (acc, tag) => {
        acc[tag] = allPosts.filter((post) => post.tag === tag).length;
        return acc;
      },
      {} as Record<string, number>
    );
    return { uniqueTags: tags, postCountByTag: countByTag };
  }, [allPosts]);

  // Filter and sort posts
  const filteredAndSortedPosts = useMemo(() => {
    let posts = [...allPosts];

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      posts = posts.filter(
        (post) =>
          post.title.toLowerCase().includes(query) ||
          post.excerpt.toLowerCase().includes(query) ||
          post.tag.toLowerCase().includes(query)
      );
    }

    // Filter by tag
    if (selectedTag) {
      posts = posts.filter((post) => post.tag === selectedTag);
    }

    // Sort posts
    posts.sort((a, b) => {
      switch (sortBy) {
        case "newest":
          return a.date < b.date ? 1 : -1;
        case "oldest":
          return a.date > b.date ? 1 : -1;
        case "title-asc":
          return a.title.localeCompare(b.title);
        case "reading-time":
          return (a.readingTime || 0) - (b.readingTime || 0);
        default:
          return 0;
      }
    });

    return posts;
  }, [allPosts, searchQuery, selectedTag, sortBy]);

  // Clear all filters
  const handleClearFilters = () => {
    setSearchQuery("");
    setSelectedTag(null);
  };

  const showFiltered = searchQuery !== "" || selectedTag !== null;

  return (
    <div className="mx-auto max-w-7xl">
      <h1 className="text-brand-light-text dark:text-brand-white mb-6 text-3xl font-extrabold sm:mb-8 sm:text-4xl lg:mb-10 lg:text-5xl">
        All Posts
      </h1>

      {/* Search */}
      <BlogSearch searchQuery={searchQuery} onSearchChange={setSearchQuery} />

      {/* Tag Filter */}
      <TagFilter
        tags={uniqueTags}
        selectedTag={selectedTag}
        postCountByTag={postCountByTag}
        onTagSelect={setSelectedTag}
      />

      {/* Sort and Stats */}
      <div className="mb-6 flex items-center justify-between">
        <BlogStats
          totalPosts={allPosts.length}
          filteredPosts={filteredAndSortedPosts.length}
          showFiltered={showFiltered}
        />
        <SortDropdown sortBy={sortBy} onSortChange={setSortBy} />
      </div>

      {/* Posts List or Empty State */}
      {filteredAndSortedPosts.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8 2xl:grid-cols-3">
          {filteredAndSortedPosts.map((post) => (
            <PostItem
              key={post.id}
              tag={post.tag}
              slug={post.slug}
              title={post.title}
              date={post.date}
              excerpt={post.excerpt}
              readingTime={post.readingTime}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          searchQuery={searchQuery}
          selectedTag={selectedTag}
          onClear={handleClearFilters}
        />
      )}
    </div>
  );
}
