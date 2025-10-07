# Galahad Nextjs

> Modern Next.js 15 starter template with TypeScript, Tailwind CSS, and production-ready features

[![Next.js](https://img.shields.io/badge/Next.js-15-black?style=flat&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-blue?style=flat&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-blue?style=flat&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8?style=flat&logo=tailwind-css)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/license-MIT-green?style=flat)](/LICENSE)

A production-ready Next.js template that helps you build faster by skipping the boilerplate setup. Features a clean black & white design with purple accents, full dark/light mode support, and comprehensive tooling for modern web development.

[**Live Demo**](https://galahad-template.vercel.app) · [**Documentation**](./CLAUDE.md) · [**Report Bug**](../../issues) · [**Request Feature**](../../issues)

---

## ✨ Features

### Core Framework
- ⚡ **Next.js 15** with App Router and React Server Components
- ⚛️ **React 19** with latest features and performance improvements
- 📘 **TypeScript 5.6** for full type safety and better developer experience
- 🔄 Optimal data fetching with Server & Client Components

### UI & Styling
- 🎨 **Tailwind CSS 3.4** with custom design system
- 🌗 **Dark/Light mode** with next-themes (system preference detection)
- 📱 **Responsive design** with mobile-first approach
- ♿ **WCAG AA accessible** components with proper focus states
- 🎯 Professional purple accent colors (#7C3AED)

### Developer Experience
- ✅ **ESLint & Prettier** pre-configured for code quality
- 🧪 **Vitest** for fast unit testing with React Testing Library
- 🎭 **Playwright** for reliable E2E testing with accessibility checks
- 🎣 **Husky + lint-staged** for automatic code formatting
- 📝 **Commitlint** for conventional commit messages

### Production Ready
- 🔍 **SEO optimized** with dynamic meta tags and OG images
- ⚡ **Performance optimized** with automatic code splitting
- 🔒 **Security best practices** built-in
- 📡 **RSS feed generation** for content sites
- 🚀 **Vercel-ready** deployment with zero configuration

### Example Features
- 📝 **Blog system** with Markdown/MDX support
- 🔎 **Search, filter, and sort** functionality
- 🏷️ **Tag-based organization** for content
- 📊 **Reading time estimation** for posts

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** 20+ ([Download](https://nodejs.org/))
- **pnpm** 9+ (install with `npm install -g pnpm`)

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/galahad.git my-project
cd my-project

# Install dependencies
pnpm install

# Start development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to see your site.

### Customize

1. **Update site metadata** in `config/site.ts`
2. **Customize colors** in `tailwind.config.js`
3. **Replace homepage content** in `app/page.tsx`
4. **Add your own pages** in the `app/` directory

See [CLAUDE.md](./CLAUDE.md#getting-started-with-the-template) for detailed customization guide.

---

## 📂 Project Structure

```
galahad/
├── app/                    # Next.js App Router
│   ├── blog/              # Example blog implementation
│   │   ├── [tag]/        # Tag-filtered posts
│   │   │   ├── [slug]/   # Individual post pages
│   │   │   └── page.tsx  # Tag listing page
│   │   ├── layout.tsx    # Blog layout
│   │   └── page.tsx      # Blog list page
│   ├── feed.xml/         # RSS feed generation
│   ├── layout.tsx        # Root layout with theme provider
│   ├── page.tsx          # Homepage with template showcase
│   ├── not-found.tsx     # Custom 404 page
│   ├── error.tsx         # Custom error page
│   └── globals.css       # Global styles
├── components/           # React components
│   ├── TemplateHero.tsx        # Homepage hero
│   ├── FeaturesSection.tsx     # Features showcase
│   ├── TechStack.tsx           # Technology display
│   ├── QuickStartSection.tsx   # Getting started guide
│   ├── ResourcesSection.tsx    # Resource links
│   ├── ThemeToggle.tsx         # Dark/light mode toggle
│   └── ... (blog components)
├── lib/                  # Utility functions
│   ├── posts.ts         # Blog post utilities
│   └── structured-data.ts # Schema.org helpers
├── posts/                # Markdown content (example)
│   └── guide/
│       └── getting-started.md
├── config/               # Configuration
│   └── site.ts          # Site metadata
├── public/              # Static assets
└── docs/                # Documentation (optional)
```

---

## 🛠️ Available Scripts

```bash
# Development
pnpm dev              # Start development server (port 3000)

# Building
pnpm build            # Build for production
pnpm start            # Start production server

# Code Quality
pnpm lint             # Run ESLint
pnpm lint:fix         # Fix ESLint errors
pnpm format           # Format with Prettier
pnpm format:check     # Check formatting

# Testing
pnpm test             # Run unit tests
pnpm test:ui          # Run tests with UI
pnpm test:coverage    # Generate coverage report
pnpm test:e2e         # Run E2E tests
pnpm test:e2e:ui      # Run E2E tests with UI

# Analysis
pnpm analyze          # Analyze bundle size
```

---

## 🎨 Design System

### Color Palette

**Purple Accent** (Brand Color)
- Light Mode: `#7C3AED` (brand-purple)
- Dark Mode: `#9333EA` (brand-purple-dark)

**Neutrals**
- Background: White / `#111111`
- Text Primary: `#111111` / `rgba(255,255,255,0.87)`
- Text Secondary: `#404040` / `#CCCCCC`
- Border: `#E5E5E5` / `rgba(255,255,255,0.1)`

### Typography

- **Headings**: Sora (sans-serif) - Bold, extrabold
- **Body**: Inter (sans-serif) - Regular, medium, semibold

### Responsive Breakpoints

- `sm`: 640px (tablet)
- `md`: 768px (desktop)
- `lg`: 1024px (large desktop)
- `xl`: 1280px (extra large)

---

## 📝 Adding Content

### Blog Posts

1. Create a new `.md` file in `posts/[tag]/[slug].md`
2. Add frontmatter:

```markdown
---
title: "Your Post Title"
date: "2025-01-15"
excerpt: "Brief description for listings and SEO"
tag: "category-name"
slug: "post-slug"
---

# Your Content Here

Write your post in markdown...
```

3. Post automatically appears in blog list, tag filter, and RSS feed

### Custom Pages

Create a new file in the `app/` directory:

```tsx
// app/about/page.tsx
export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="mb-4 font-heading text-3xl font-bold">About</h1>
      <p>Your content here...</p>
    </div>
  );
}
```

---

## 🚀 Deployment

### Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/galahad)

1. Push your code to GitHub
2. Import project to Vercel
3. Configure environment variables (if needed)
4. Deploy!

### Other Platforms

Galahad Nextjs works with any Node.js hosting platform:

- **Netlify**: Connect GitHub repository
- **Railway**: One-click deploy from GitHub
- **Render**: Auto-deploy from GitHub
- **AWS Amplify**: Connect repository
- **Digital Ocean App Platform**: Deploy from GitHub

See [CLAUDE.md](./CLAUDE.md#deployment) for platform-specific instructions.

### Environment Variables

Create a `.env.local` file (copy from `.env.example`):

```env
# Required for production
NEXT_PUBLIC_BASE_URL=https://your-domain.com

# Optional: Analytics
# NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

---

## 🧪 Testing

### Unit Tests (Vitest)

```bash
pnpm test              # Run all tests
pnpm test:ui           # Interactive test UI
pnpm test:coverage     # Coverage report
```

### E2E Tests (Playwright)

```bash
pnpm test:e2e          # Run E2E tests
pnpm test:e2e:ui       # Interactive mode
pnpm test:e2e:headed   # With browser
pnpm test:e2e:debug    # Debug mode
```

### Accessibility Testing

E2E tests include automatic accessibility checks using `@axe-core/playwright` to ensure WCAG AA compliance.

---

## 📚 Tech Stack

| Category | Technologies |
|----------|-------------|
| **Framework** | Next.js 15, React 19 |
| **Language** | TypeScript 5.6, JavaScript ES2024 |
| **Styling** | Tailwind CSS 3.4, next-themes 0.4.6 |
| **Testing** | Vitest, Playwright, React Testing Library, axe-core |
| **Code Quality** | ESLint 9, Prettier, Husky, lint-staged, commitlint |
| **Content** | Markdown, gray-matter, remark, rehype |
| **Build** | pnpm, Vercel |

---

## 🤝 Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](./CONTRIBUTING.md) first.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'feat: add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](./LICENSE) file for details.

---

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Inspired by the Next.js community and modern web development best practices

---

## 📬 Support

- 📖 **Documentation**: [CLAUDE.md](./CLAUDE.md)
- 🐛 **Issues**: [GitHub Issues](../../issues)
- 💬 **Discussions**: [GitHub Discussions](../../discussions)

---

<div align="center">

**[⬆ back to top](#galahad)**

Built with ❤️ using Galahad Nextjs

</div>
