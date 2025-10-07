# Quick Reference Guide

> **Component Inventory & Usage Guide**
> **Last Updated:** January 6, 2025

---

## 📦 Component Directory

### Core Layout Components

#### `Navigation.tsx`

**Location:** `components/Navigation.tsx`
**Type:** Client Component (`'use client'`)

**Features:**

- Active page detection with red underline
- Theme toggle integration
- Responsive layout

**Usage:**

```tsx
import Navigation from "@/components/Navigation";
<Navigation />;
```

---

#### `ThemeToggle.tsx`

**Location:** `components/ThemeToggle.tsx`
**Type:** Client Component

**Features:**

- Sun/moon icon toggle
- Rotation animation on hover
- Proper hydration handling

**Usage:**

```tsx
import ThemeToggle from "@/components/ThemeToggle";
<ThemeToggle />;
```

---

#### `BackToTop.tsx`

**Location:** `components/BackToTop.tsx`
**Type:** Client Component

**Features:**

- Appears after 200px scroll
- Smooth scroll to top
- Fade in/out animation

**Usage:**

```tsx
import BackToTop from "@/components/BackToTop";
<BackToTop />;
```

---

### Content Components

#### `Hero.tsx`

**Location:** `components/Hero.tsx`
**Type:** Server Component

**Features:**

- Playfair Display accent font
- Brand typography
- CTA button

**Usage:**

```tsx
import Hero from "@/components/Hero";
<Hero />;
```

---

#### `SkillsSection.tsx`

**Location:** `components/SkillsSection.tsx`
**Type:** Server Component

**Features:**

- Three-column layout
- Skill categorization
- Responsive grid

**Usage:**

```tsx
import SkillsSection from "@/components/SkillsSection";
<SkillsSection />;
```

---

### Blog Components

#### `BlogList.tsx`

**Location:** `components/BlogList.tsx`
**Type:** Client Component

**Props:**

```typescript
interface BlogListProps {
  allPosts: PostData[];
}
```

**Features:**

- Search functionality
- Tag filtering
- Sorting options
- Empty state handling

**Usage:**

```tsx
import BlogList from "@/components/BlogList";
<BlogList allPosts={posts} />;
```

---

#### `PostItem.tsx`

**Location:** `components/PostItem.tsx`
**Type:** Server Component

**Props:**

```typescript
interface PostItemProps {
  tag: string;
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  readingTime?: number;
}
```

**Features:**

- Hover effects (lift, background, scale)
- Reading time display
- Tag badge

**Usage:**

```tsx
import PostItem from "@/components/PostItem";
<PostItem
  tag="nextjs"
  slug="getting-started"
  title="Getting Started"
  date="2025-01-15"
  excerpt="Learn the basics..."
  readingTime={5}
/>;
```

---

#### `BlogSearch.tsx`

**Location:** `components/BlogSearch.tsx`
**Type:** Client Component

**Props:**

```typescript
interface BlogSearchProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
}
```

**Features:**

- CMD+K keyboard shortcut
- Clear button
- Visual keyboard hint

**Usage:**

```tsx
import BlogSearch from "@/components/BlogSearch";
<BlogSearch searchQuery={query} onSearchChange={setQuery} />;
```

---

#### `TagFilter.tsx`

**Location:** `components/TagFilter.tsx`
**Type:** Client Component

**Props:**

```typescript
interface TagFilterProps {
  tags: string[];
  selectedTag: string | null;
  postCountByTag: Record<string, number>;
  onTagSelect: (tag: string | null) => void;
}
```

**Features:**

- Sticky positioning
- Backdrop blur
- Post count badges

**Usage:**

```tsx
import TagFilter from "@/components/TagFilter";
<TagFilter
  tags={uniqueTags}
  selectedTag={selectedTag}
  postCountByTag={countByTag}
  onTagSelect={setSelectedTag}
/>;
```

---

#### `SortDropdown.tsx`

**Location:** `components/SortDropdown.tsx`
**Type:** Client Component

**Props:**

```typescript
interface SortDropdownProps {
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
}

type SortOption = "newest" | "oldest" | "title-asc" | "reading-time";
```

**Features:**

- Four sorting options
- Dropdown UI
- Icons for each option

**Usage:**

```tsx
import SortDropdown from "@/components/SortDropdown";
<SortDropdown sortBy={sort} onSortChange={setSort} />;
```

---

#### `BlogStats.tsx`

**Location:** `components/BlogStats.tsx`
**Type:** Server Component

**Props:**

```typescript
interface BlogStatsProps {
  totalPosts: number;
  filteredPosts: number;
  showFiltered: boolean;
}
```

**Usage:**

```tsx
import BlogStats from "@/components/BlogStats";
<BlogStats totalPosts={100} filteredPosts={25} showFiltered={true} />;
```

---

#### `EmptyState.tsx`

**Location:** `components/EmptyState.tsx`
**Type:** Client Component

**Props:**

```typescript
interface EmptyStateProps {
  searchQuery?: string;
  selectedTag?: string | null;
  onClear: () => void;
}
```

**Features:**

- Contextual messaging
- Search suggestions
- Clear filters button

**Usage:**

```tsx
import EmptyState from "@/components/EmptyState";
<EmptyState searchQuery={query} selectedTag={tag} onClear={handleClear} />;
```

---

### Loading & Error Components

#### `BlogSkeleton.tsx`

**Location:** `components/BlogSkeleton.tsx`
**Type:** Server Component

**Props:**

```typescript
interface BlogSkeletonProps {
  count?: number; // default: 6
}
```

**Features:**

- Shimmer animation
- Matches PostItem layout

**Usage:**

```tsx
import BlogSkeleton from "@/components/BlogSkeleton";
<BlogSkeleton count={6} />;
```

---

#### `ErrorBoundary.tsx`

**Location:** `components/ErrorBoundary.tsx`
**Type:** Client Component (Class)

**Props:**

```typescript
interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
}
```

**Features:**

- Catches React errors
- Friendly error message
- Refresh button

**Usage:**

```tsx
import ErrorBoundary from "@/components/ErrorBoundary";
<ErrorBoundary>
  <YourComponent />
</ErrorBoundary>;
```

---

### Navigation Components

#### `Breadcrumb.tsx`

**Location:** `components/Breadcrumb.tsx`
**Type:** Server Component

**Props:**

```typescript
interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

interface BreadcrumbItem {
  name: string;
  href?: string;
}
```

**Features:**

- Visual breadcrumb trail
- Active page highlighting
- Accessibility labels

**Usage:**

```tsx
import Breadcrumb from "@/components/Breadcrumb";
<Breadcrumb
  items={[
    { name: "Home", href: "/" },
    { name: "Blog", href: "/blog" },
    { name: "Current Page" },
  ]}
/>;
```

---

#### `ReadingProgress.tsx`

**Location:** `components/ReadingProgress.tsx`
**Type:** Client Component

**Features:**

- Scroll percentage calculation
- Fixed top positioning
- ARIA progressbar

**Usage:**

```tsx
import ReadingProgress from "@/components/ReadingProgress";
<ReadingProgress />;
```

---

### Engagement Components

#### `ShareButtons.tsx`

**Location:** `components/ShareButtons.tsx`
**Type:** Client Component

**Props:**

```typescript
interface ShareButtonsProps {
  url: string;
  title: string;
}
```

**Features:**

- Twitter share
- LinkedIn share
- Copy link with feedback

**Usage:**

```tsx
import ShareButtons from "@/components/ShareButtons";
<ShareButtons url="https://example.com/post" title="My Post Title" />;
```

---

#### `Newsletter.tsx`

**Location:** `components/Newsletter.tsx`
**Type:** Client Component

**Features:**

- Email validation
- Loading/success/error states
- Responsive layout
- Ready for API integration

**Usage:**

```tsx
import Newsletter from "@/components/Newsletter";
<Newsletter />;
```

**API Integration:**
Replace the simulated API call in `handleSubmit` with your newsletter service (Mailchimp, ConvertKit, etc.)

---

#### `CodeBlock.tsx`

**Location:** `components/CodeBlock.tsx`
**Type:** Client Component

**Props:**

```typescript
interface CodeBlockProps {
  code: string;
  language?: string;
}
```

**Features:**

- Copy to clipboard
- Language indicator
- Syntax highlighting integration

**Usage:**

```tsx
import CodeBlock from "@/components/CodeBlock";
<CodeBlock code="const x = 1;" language="javascript" />;
```

---

## 🎨 Tailwind CSS Custom Classes

### Animations

```css
.animate-fade-in      /* Fade in animation */
.animate-slide-up     /* Slide up from bottom */
.animate-shimmer      /* Skeleton loading shimmer */
```

### Custom Utilities

```css
.skip-to-content      /* Hidden skip link (focus to reveal) */
```

---

## 🎯 Color Palette Reference

### Brand Colors

```js
brand - red; // #E63946 (light mode)
brand - red - dark; // #D32F3C (dark mode)
```

### Light Mode

```js
brand - white; // #FFFFFF
brand - light - gray; // #F5F5F5
brand - light - border; // #E5E5E5
brand - light - text; // #111111
brand - light - text - secondary; // #404040
```

### Dark Mode

```js
brand - black; // #111111
brand - charcoal; // #1E1E1E
brand - dark - gray; // #CCCCCC
```

---

## ⌨️ Keyboard Shortcuts

### Search

- **CMD+K** (Mac) or **CTRL+K** (Windows/Linux) - Focus search input

### Navigation

- **Tab** - Cycle through interactive elements
- **Enter** - Activate buttons/links
- **Escape** - Close modals (when implemented)

### Accessibility

- **Tab** on page load - Reveals "Skip to content" link

---

## 📱 Responsive Breakpoints

```js
sm: 640px   // Tablet
md: 768px   // Desktop
lg: 1024px  // Large desktop
```

**Usage Pattern:** Mobile-first

```tsx
className = "text-base sm:text-lg md:text-xl";
```

---

## 🔧 Common Patterns

### Loading Pattern

```tsx
{
  isLoading ? <BlogSkeleton count={6} /> : <BlogList posts={posts} />;
}
```

### Error Handling

```tsx
<ErrorBoundary>
  <YourComponent />
</ErrorBoundary>
```

### Search with Keyboard Shortcut

```tsx
const inputRef = useRef<HTMLInputElement>(null);

useEffect(() => {
  const handler = (e: KeyboardEvent) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "k") {
      e.preventDefault();
      inputRef.current?.focus();
    }
  };
  window.addEventListener("keydown", handler);
  return () => window.removeEventListener("keydown", handler);
}, []);
```

### Sticky Header

```tsx
className =
  "sticky top-0 z-10 bg-white/80 dark:bg-brand-black/80 backdrop-blur-md";
```

### Hover Effects

```tsx
className = "transition-all duration-200 hover:scale-105 hover:-translate-y-1";
```

---

## 📝 Accessibility Checklist

When creating new components:

- [ ] Use semantic HTML (button, nav, article, etc.)
- [ ] Add ARIA labels where needed
- [ ] Ensure keyboard navigation works
- [ ] Test with screen reader
- [ ] Check color contrast (WCAG AA minimum)
- [ ] Add focus states (focus:ring-2 focus:ring-brand-purple)
- [ ] Ensure touch targets are 44x44px minimum
- [ ] Add reduced motion support if animated
- [ ] Test with Tab key navigation

---

## 🚀 Performance Tips

1. **Use Server Components by default** - Only add `'use client'` when needed
2. **Memoize expensive operations** - Use useMemo for filtering/sorting
3. **Passive event listeners** - Add `{ passive: true }` to scroll listeners
4. **CSS animations over JS** - Use Tailwind transitions and keyframes
5. **Lazy load images** - Next.js Image component handles this

---

## 📚 Further Reading

- [Next.js 15 Documentation](https://nextjs.org/docs)
- [React 19 Documentation](https://react.dev)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [WCAG Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [DESIGNS.md](./DESIGNS.md) - Full design recommendations
- [IMPLEMENTATION_SUMMARY.md](./IMPLEMENTATION_SUMMARY.md) - Complete implementation details

---

**Version:** 1.0
**Maintained by:** Galahad Nextjs
**Last Updated:** January 6, 2025
