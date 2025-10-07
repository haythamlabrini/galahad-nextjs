# Galahad Nextjs - Next.js Starter Template

## Overview

A modern, production-ready Next.js 15 starter template with React 19, TypeScript, and Tailwind CSS. Features a professional black & white design with strategic purple accents, full dark/light mode support, mobile-first responsive design, and a built-in blog system. Perfect for developers who want to skip the boilerplate and start building.

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **React**: React 19
- **Language**: TypeScript 5.6
- **Styling**: Tailwind CSS 3.4 with Typography plugin
- **Theme System**: next-themes 0.4.6
- **Package Manager**: pnpm
- **Content**: Markdown with gray-matter
- **Markdown Processing**: remark + remark-html + rehype-highlight
- **SEO**: Dynamic OG images, RSS feed, structured data

## Project Structure

```
app/
   blog/
      [tag]/
         [slug]/
            page.tsx           # Individual post page (dynamic route)
            opengraph-image.tsx # Dynamic OG images
         page.tsx              # Tag-filtered posts page
      layout.tsx               # Blog-specific layout
      page.tsx                 # Blog list page with search/filter/sort
   feed.xml/
      route.ts                 # RSS feed generation
   layout.tsx                  # Root layout with theme provider & header
   page.tsx                    # Home page with template showcase
   globals.css                 # Global styles and syntax highlighting
   tailwind.css                # Custom animations
components/
   BlogList.tsx                # Main blog listing with filters
   BlogSearch.tsx              # Search input component
   BlogStats.tsx               # Post count display
   EmptyState.tsx              # No results state
   FeaturesSection.tsx         # Template features showcase
   PostItem.tsx                # Blog post card component
   QuickStartSection.tsx       # Getting started guide
   ResourcesSection.tsx        # Resources and helpful links
   SortDropdown.tsx            # Sort options dropdown
   TagFilter.tsx               # Tag filter buttons
   TechStack.tsx               # Technology stack display
   TemplateHero.tsx            # Home page hero section
   ThemeProvider.tsx           # next-themes wrapper (client component)
   ThemeToggle.tsx             # Theme switch button (sun/moon icon)
lib/
   posts.ts                    # Blog post utilities (getSortedPostsData, etc.)
   structured-data.ts          # Schema.org structured data helpers
posts/
   [tag]/
      [slug].md                # Blog posts organized by tag folders
```

## Setup Commands

```bash
# Install dependencies
pnpm install

# Run development server
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start

# Run tests
pnpm test

# Run E2E tests
pnpm test:e2e

# Lint code
pnpm lint

# Format code
pnpm format
```

## Getting Started with the Template

### First Steps

1. **Clone and Install**
   ```bash
   git clone https://github.com/yourusername/next-launch.git my-project
   cd my-project
   pnpm install
   ```

2. **Update Site Metadata**
   - Edit `config/site.ts` to update site name, title, description, and social links
   - Update `package.json` with your project name and details

3. **Customize Theme Colors**
   - Edit `tailwind.config.js` to change brand colors
   - Modify color variables in `app/globals.css` if needed

4. **Replace Homepage Content**
   - The current homepage showcases template features
   - Update `app/page.tsx` to replace with your own content
   - Or keep the template showcase and customize the copy

5. **Add Your Content**
   - Add blog posts in `posts/[tag]/[slug].md`
   - Update navigation in `config/site.ts`
   - Create new pages in `app/` directory

6. **Configure Environment Variables**
   - Copy `.env.example` to `.env.local`
   - Set `NEXT_PUBLIC_BASE_URL` to your domain (required for production)

### What to Customize

#### Essential Customizations
- `config/site.ts` - Site metadata, navigation, social links
- `package.json` - Project name, description, repository
- `.env.local` - Environment variables (copy from `.env.example`)

#### Optional Customizations
- `tailwind.config.js` - Theme colors and design tokens
- `app/globals.css` - Global styles and CSS variables
- `components/TemplateHero.tsx` - Hero section content
- `components/FeaturesSection.tsx` - Features showcase
- `app/layout.tsx` - Root layout and metadata

### Homepage Components

The template includes 5 homepage sections:

1. **TemplateHero** - Main hero with CTAs
2. **FeaturesSection** - Key features organized by category
3. **TechStack** - Technology stack showcase
4. **QuickStartSection** - Getting started guide
5. **ResourcesSection** - Helpful links and resources

You can use these as-is, customize them, or replace them with your own components.

## Design System

### Color Palette

**Light Mode:**

- Background: `#FFFFFF` (white)
- Text Primary: `#111111` (brand-light-text)
- Text Secondary: `#404040` (brand-light-text-secondary)
- Border: `#E5E5E5` (brand-light-border)
- Surface: `#F5F5F5` (brand-light-gray)
- Accent: `#7C3AED` (brand-purple)

**Dark Mode:**

- Background: `#111111` (brand-black - not pure black for better eye comfort)
- Text Primary: `rgba(255,255,255,0.87)` (87% opacity for optimal readability)
- Text Secondary: `#CCCCCC` (brand-dark-gray)
- Border: `rgba(255,255,255,0.1)` (10% white)
- Surface: `#1E1E1E` (brand-charcoal)
- Accent: `#9333EA` (brand-purple-dark - optimized for dark mode)

### Typography

- **Headings**: Sora (sans-serif) - Bold, extrabold weights
- **Body**: Inter (sans-serif) - Regular, medium, semibold weights
- **Accent**: Playfair Display (serif) - For special emphasis (optional)

### Responsive Breakpoints

- **Mobile**: Base styles (< 640px)
- **Tablet**: `sm:` (≥ 640px)
- **Desktop**: `md:` (≥ 768px)
- **Large**: `lg:` (≥ 1024px)

## Theme System

### Implementation

The blog uses `next-themes` for seamless dark/light mode switching:

1. **ThemeProvider** wraps the entire app in `app/layout.tsx`
2. **System preference detection** - Auto-detects user's OS theme
3. **Manual toggle** - Sun/moon icon button in header
4. **No flash** - Uses `suppressHydrationWarning` on `<html>` tag
5. **Persistent** - User preference saved to localStorage

### Theme Toggle Component

Located in `components/ThemeToggle.tsx`:

- Client-side only with proper hydration handling
- Accessible with ARIA labels
- Keyboard navigable with focus states
- 44x44px touch target for mobile

## Responsive Design

### Mobile-First Approach

All components are built mobile-first with progressive enhancement:

```tsx
// Example: Responsive text sizing
className = "text-base sm:text-lg md:text-xl";

// Example: Responsive spacing
className = "px-4 py-3 sm:px-6 sm:py-4";

// Example: Responsive layout
className = "flex flex-col sm:flex-row gap-4";
```

### Touch Targets

All interactive elements meet **44x44px minimum** for mobile accessibility:

- Buttons have `min-h-[44px]` classes
- Links have adequate padding
- Icon buttons are properly sized

## Accessibility Features

### WCAG Compliance

- **WCAG AA** contrast ratios maintained in both themes
- **Focus indicators** - 2px purple ring on all interactive elements
- **ARIA labels** - Proper labels for screen readers
- **Semantic HTML** - Correct heading hierarchy (h1→h2→h3)
- **Keyboard navigation** - Full keyboard support

### Focus States

```tsx
// Standard focus ring pattern used throughout
className =
  "focus:outline-none focus:ring-2 focus:ring-brand-purple focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-brand-black";
```

## Blog Features

### Post Organization

Posts are organized by tags in the file system:

```
posts/
   nextjs/
      getting-started.md
      advanced-features.md
   react/
      hooks-guide.md
   typescript/
      best-practices.md
```

### Frontmatter Format

```yaml
---
title: "Your Post Title"
date: "YYYY-MM-DD"
excerpt: "Brief description for listings and SEO"
tag: "category-name"
---
Your markdown content here...
```

### Blog List Features

- **Search** - Real-time search across titles, excerpts, and tags
- **Filter** - Filter by tag with post counts
- **Sort** - Sort by newest, oldest, title (A-Z), or reading time
- **Stats** - Shows filtered vs total post counts
- **Empty state** - Helpful message when no posts match filters

### SEO Features

- Dynamic Open Graph images per post
- Structured data (Schema.org) for posts and listings
- RSS feed at `/feed.xml`
- Sitemap generation
- Meta tags optimized for social sharing
- Breadcrumb navigation with structured data

## Adding New Blog Posts

1. Create a new `.md` file in the appropriate tag folder: `posts/[tag]/[slug].md`
2. Add frontmatter:

```markdown
---
title: "Your Post Title"
date: "2025-01-15"
excerpt: "A brief description of your post"
tag: "nextjs"
---

# Your Content Here

Write your post in markdown...
```

3. The post will automatically appear in:
   - Blog list page (`/blog`)
   - Tag filter page (`/blog/[tag]`)
   - Home page (if in latest 3 posts)
   - RSS feed
   - Sitemap

## Development Notes

### Key Utilities

- `getSortedPostsData()` - Get all posts sorted by date
- `getPostByTagAndSlug(tag, slug)` - Get individual post
- `getAllPostIds()` - Get all post paths for static generation
- `generateItemListSchema()` - Create Schema.org structured data
- `generateBreadcrumbSchema()` - Create breadcrumb structured data

### Styling Conventions

- Use Tailwind utility classes
- Follow mobile-first responsive patterns
- Include both light and dark mode variants
- Add focus states for accessibility
- Maintain consistent spacing with `sm:` breakpoints

### Component Patterns

- Client components: Use `'use client'` directive
- Server components: Default for data fetching
- Theme-aware: Use `dark:` variant classes
- Accessible: Include ARIA labels and focus states

### Code Highlighting

Syntax highlighting powered by `rehype-highlight`:

- Light mode: Light gray background (#F5F5F5)
- Dark mode: Dark charcoal background (#1E1E1E)
- Purple left border accent on all code blocks
- Automatic language detection

## Performance Optimizations

- **Static Generation** - All pages pre-rendered at build time
- **Font optimization** - Using `font-display: swap`
- **Image optimization** - Next.js automatic image optimization
- **Code splitting** - Automatic by Next.js
- **CSS optimization** - Tailwind purges unused styles
- **No layout shift** - Theme loads without FOUC (Flash of Unstyled Content)

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile browsers (iOS Safari, Chrome Mobile)
- Progressive enhancement for older browsers

## Customization

### Changing Brand Colors

Update `tailwind.config.js`:

```js
colors: {
  brand: {
    purple: {
      DEFAULT: '#7C3AED',      // Your primary accent
      dark: '#9333EA',         // Optimized for dark mode
    },
    // ... other colors
  },
}
```

### Adding New Components

1. Create component in `components/` directory
2. Export from the component file
3. Import in pages where needed
4. Follow existing patterns for theme support and accessibility

### Modifying Typography

Update font imports in `app/globals.css` and `tailwind.config.js`:

```js
fontFamily: {
  heading: ['Your-Heading-Font', 'sans-serif'],
  body: ['Your-Body-Font', 'sans-serif'],
}
```

## Deployment

### Vercel (Recommended)

```bash
# Push to GitHub
git push origin main

# Vercel auto-deploys from main branch
```

### Environment Variables

Set in production:

```env
NEXT_PUBLIC_BASE_URL=https://yourdomain.com
```

## Troubleshooting

### Theme Not Switching

- Ensure `suppressHydrationWarning` is on `<html>` tag
- Check ThemeProvider is wrapping the app
- Verify `darkMode: 'class'` in tailwind.config.js

### Build Errors

- Run `pnpm install` to ensure all dependencies are installed
- Check for TypeScript errors with `pnpm build`
- Verify all imports are correct

### Styling Issues

- Clear `.next` cache: `rm -rf .next`
- Rebuild Tailwind: `pnpm dev`
- Check for conflicting utility classes

## Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [next-themes Documentation](https://github.com/pacocoursey/next-themes)
- [WCAG Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
