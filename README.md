# Next.js Blog

A modern, production-ready blog built with Next.js 15, React 19, TypeScript, and Markdown support.

## Features

- 📝 Write blog posts in Markdown
- ⚡️ Static Site Generation (SSG) for optimal performance
- 🎨 Clean, responsive design with dark/light mode
- 🔍 SEO-friendly with dynamic OG images and RSS feed
- 📱 Mobile responsive with mobile-first design
- 🚀 Fast page loads with Next.js 15
- ♿ WCAG AA accessible
- 🧪 Comprehensive testing (Vitest + Playwright)
- 🔧 Production-ready with CI/CD pipeline

## Getting Started

### Prerequisites

- Node.js 20+
- pnpm 9+ (install with `npm install -g pnpm`)

### Installation

Install dependencies:

```bash
pnpm install
```

### Development

Run the development server:

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to view the blog.

### Building for Production

```bash
pnpm build
pnpm start
```

### Testing

```bash
# Unit tests
pnpm test

# E2E tests
pnpm test:e2e

# Test coverage
pnpm test:coverage
```

## Adding New Blog Posts

1. Create a new `.md` file in the `posts/` directory
2. Add frontmatter with title, date, and excerpt:

```markdown
---
title: "Your Post Title"
date: "2024-01-01"
excerpt: "A brief description of your post"
---

Your post content here...
```

3. The post will automatically appear in the blog

## Project Structure

```
├── app/
│   ├── blog/
│   │   ├── [id]/
│   │   │   └── page.tsx    # Individual post page
│   │   └── page.tsx        # Blog list page
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Home page
│   └── globals.css         # Global styles
├── lib/
│   └── posts.ts            # Blog post utilities
├── posts/
│   └── *.md                # Blog posts in Markdown
└── package.json
```

## 📚 Documentation

Comprehensive documentation is available in the [`docs/`](./docs/) directory:

- **[Setup Guides](./docs/setup/)** - Infrastructure and setup specifications
- **[Design System](./docs/design/)** - Branding and design guidelines
- **[Development](./docs/development/)** - Developer guides and best practices
- **[Content & SEO](./docs/content/)** - Content strategy and SEO optimization
- **[Reports](./docs/reports/)** - Implementation summaries and metrics

**Quick Links:**
- 🚀 [New Developer Onboarding](./docs/development/onboarding.md)
- 📖 [Quick Reference Guide](./docs/development/quick-reference.md)
- 🛠️ [Setup Overview](./docs/setup/overview.md)
- 🎨 [Design System](./docs/design/design-system.md)

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **React**: React 19
- **Language**: TypeScript 5.6
- **Styling**: Tailwind CSS 3.4 with Typography plugin
- **Theme**: next-themes with dark/light mode
- **Content**: Markdown with gray-matter
- **Markdown Processing**: remark + remark-html + rehype-highlight
- **Testing**: Vitest + Playwright + axe-core
- **Code Quality**: ESLint 9 + Prettier + Husky
- **Package Manager**: pnpm

## Deployment

This blog can be deployed to any platform that supports Next.js:

- [Vercel](https://vercel.com) (recommended)
- [Netlify](https://netlify.com)
- [Railway](https://railway.app)
- Or any Node.js hosting platform

## License

MIT
