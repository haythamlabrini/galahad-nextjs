---
title: "Getting Started with Galahad Nextjs"
date: "2025-01-15"
excerpt: "Learn how to customize this Next.js template and make it your own"
tag: "guide"
slug: "getting-started"
---

# Getting Started with Galahad Nextjs

Welcome to Galahad Nextjs! This is an example blog post to demonstrate the Markdown-based content system included in this template.

## What's Included

This template comes with:

- **Modern Stack**: Next.js 15, React 19, TypeScript 5.6
- **Styling**: Tailwind CSS with dark mode support
- **Content**: Markdown/MDX support for blog posts
- **SEO**: Optimized meta tags, OG images, RSS feed
- **Testing**: Vitest + Playwright configured
- **Quality**: ESLint, Prettier, Husky pre-configured

## Quick Customization

### 1. Update Site Metadata

Edit `app/layout.tsx` to change your site title, description, and meta tags:

```typescript
export const metadata: Metadata = {
  title: "Your Site Name",
  description: "Your site description",
  // ... more metadata
};
```

### 2. Customize Theme Colors

Modify `tailwind.config.js` to change the color scheme:

```javascript
theme: {
  extend: {
    colors: {
      brand: {
        purple: '#YOUR_COLOR',
        // ... more colors
      },
    },
  },
}
```

### 3. Replace Homepage Content

Update `app/page.tsx` with your own components and messaging. The current homepage showcases template features, but you can replace it with anything you want.

## Blog System

This template includes a full-featured blog system:

- Markdown content with frontmatter
- Tag-based organization
- Search and filter functionality
- Syntax highlighting for code blocks
- SEO optimization
- RSS feed generation

### Creating Posts

Add new posts in `posts/[tag]/[slug].md`:

```markdown
---
title: "Your Post Title"
date: "2025-01-15"
excerpt: "Brief description"
tag: "your-tag"
---

Your content here...
```

## Next Steps

1. Read the full documentation in `CLAUDE.md`
2. Explore the blog system at `/blog`
3. Customize the design to match your brand
4. Add your own content and pages
5. Deploy to Vercel or your preferred platform

## Useful Commands

```bash
# Development
pnpm dev

# Build for production
pnpm build

# Run production build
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

## Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)

Happy coding! 🚀
