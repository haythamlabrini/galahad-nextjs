# Performance & Optimization Setup Specification

**Version:** 1.0.0
**Date:** October 2025
**Status:** Ready for Implementation

---

## Overview

This specification covers performance monitoring, bundle optimization, and build optimizations for the Next.js 15 blog project.

**Time Estimate:** 3-4 hours
**Priority:** SHOULD-HAVE
**Dependencies:** Dev environment setup recommended

---

## Table of Contents

1. [Bundle Analysis](#1-bundle-analysis)
2. [Build Optimization](#2-build-optimization)
3. [Performance Monitoring](#3-performance-monitoring)
4. [Image Optimization](#4-image-optimization)
5. [Caching Strategy](#5-caching-strategy)
6. [Implementation Plan](#6-implementation-plan)

---

## 1. Bundle Analysis

### 1.1 Bundle Analyzer Setup

**Priority:** MUST-HAVE
**Time:** 30 minutes

Install dependency:

```bash
pnpm add -D @next/bundle-analyzer
```

Update `next.config.js`:

```javascript
import bundleAnalyzer from "@next/bundle-analyzer";

const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === "true",
});

const nextConfig = {
  // ... existing config
};

export default withBundleAnalyzer(nextConfig);
```

Add script to `package.json`:

```json
{
  "scripts": {
    "analyze": "ANALYZE=true pnpm build"
  }
}
```

**Usage:**

```bash
pnpm analyze
```

This opens two HTML reports:

- `.next/analyze/client.html` - Client bundle
- `.next/analyze/server.html` - Server bundle

### 1.2 Bundle Size Targets

**Recommended Limits:**

| Bundle            | Size     | Priority |
| ----------------- | -------- | -------- |
| First Load JS     | < 100 KB | Critical |
| Total Page Weight | < 500 KB | High     |
| Largest Chunk     | < 50 KB  | Medium   |

**Current Blog Metrics (Estimated):**

```
Page                    First Load JS
┌ ○ /                   85 KB
├ ○ /blog               92 KB
└ ○ /blog/[tag]/[slug]  88 KB
```

---

## 2. Build Optimization

### 2.1 Code Splitting

**Priority:** MUST-HAVE
**Time:** 1 hour

Next.js automatically code-splits by route. Manual optimization for large components:

```typescript
// components/HeavyComponent.tsx
import dynamic from 'next/dynamic';

const HeavyChart = dynamic(() => import('./HeavyChart'), {
  loading: () => <div>Loading chart...</div>,
  ssr: false, // Disable SSR if not needed
});

export default function Analytics() {
  return <HeavyChart />;
}
```

### 2.2 Tree Shaking

Ensure all imports use named exports:

```typescript
// ❌ Bad - imports entire library
import _ from "lodash";

// ✅ Good - only imports needed function
import { debounce } from "lodash-es";

// ✅ Better - use specific package
import debounce from "lodash.debounce";
```

### 2.3 Production Build Configuration

Update `next.config.js`:

```javascript
const nextConfig = {
  // Minification
  swcMinify: true, // Default in Next.js 15

  // Compiler options
  compiler: {
    removeConsole: process.env.NODE_ENV === "production",
  },

  // Output configuration
  output: "standalone", // For Docker/minimal deployments

  // Experimental optimizations
  experimental: {
    optimizePackageImports: ["lucide-react", "date-fns", "lodash-es"],
  },
};
```

---

## 3. Performance Monitoring

### 3.1 Web Vitals Tracking

**Priority:** SHOULD-HAVE
**Time:** 1 hour

Create `app/_components/WebVitals.tsx`:

```typescript
"use client";

import { useReportWebVitals } from "next/web-vitals";

export function WebVitals() {
  useReportWebVitals((metric) => {
    // Log to console in development
    if (process.env.NODE_ENV === "development") {
      console.log(metric);
    }

    // Send to analytics in production
    if (process.env.NODE_ENV === "production") {
      // Example: Send to your analytics service
      // analytics.track('web-vital', metric);
    }
  });

  return null;
}
```

Add to `app/layout.tsx`:

```typescript
import { WebVitals } from './_components/WebVitals';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <WebVitals />
      </body>
    </html>
  );
}
```

### 3.2 Performance Budgets

Create `performance-budget.json`:

```json
{
  "budgets": [
    {
      "resourceSizes": [
        {
          "resourceType": "script",
          "budget": 100
        },
        {
          "resourceType": "total",
          "budget": 500
        }
      ]
    }
  ]
}
```

### 3.3 Lighthouse CI

**Priority:** NICE-TO-HAVE
**Time:** 30 minutes

Install:

```bash
pnpm add -D @lhci/cli
```

Create `.lighthouserc.json`:

```json
{
  "ci": {
    "collect": {
      "startServerCommand": "pnpm start",
      "url": ["http://localhost:3000", "http://localhost:3000/blog"]
    },
    "assert": {
      "assertions": {
        "categories:performance": ["error", { "minScore": 0.9 }],
        "categories:accessibility": ["error", { "minScore": 0.9 }],
        "categories:best-practices": ["error", { "minScore": 0.9 }],
        "categories:seo": ["error", { "minScore": 0.9 }]
      }
    },
    "upload": {
      "target": "temporary-public-storage"
    }
  }
}
```

Add to `package.json`:

```json
{
  "scripts": {
    "lighthouse": "lhci autorun"
  }
}
```

---

## 4. Image Optimization

### 4.1 Next.js Image Component

**Priority:** MUST-HAVE
**Time:** 30 minutes

Always use `next/image` for images:

```typescript
import Image from 'next/image';

export function PostImage({ src, alt }: { src: string; alt: string }) {
  return (
    <Image
      src={src}
      alt={alt}
      width={800}
      height={600}
      placeholder="blur"
      blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRg..." // Generate with plaiceholder
      priority={false} // true for above-the-fold images
      sizes="(max-width: 768px) 100vw, 800px"
    />
  );
}
```

### 4.2 Image Configuration

Update `next.config.js`:

```javascript
const nextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256],
    minimumCacheTTL: 60,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};
```

---

## 5. Caching Strategy

### 5.1 Static Generation

**Priority:** MUST-HAVE (already implemented)

Blog uses static generation by default:

```typescript
// app/blog/[tag]/[slug]/page.tsx
export async function generateStaticParams() {
  const posts = getSortedPostsData();
  return posts.map((post) => ({
    tag: post.tag,
    slug: post.slug,
  }));
}
```

### 5.2 Cache Headers

Configure in `next.config.js`:

```javascript
const nextConfig = {
  async headers() {
    return [
      {
        source: "/blog/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=3600, stale-while-revalidate=86400",
          },
        ],
      },
      {
        source: "/_next/static/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
};
```

### 5.3 Service Worker (Optional)

For offline support:

```bash
pnpm add next-pwa
```

Update `next.config.js`:

```javascript
import withPWA from "next-pwa";

const nextConfig = withPWA({
  dest: "public",
  disable: process.env.NODE_ENV === "development",
  register: true,
  skipWaiting: true,
})({
  // ... existing config
});
```

---

## 6. Implementation Plan

### Phase 1: Bundle Analysis (30 minutes)

1. Install `@next/bundle-analyzer`
2. Run analysis
3. Identify large dependencies
4. Document findings

**Success Criteria:**

- Bundle analyzer runs successfully
- First Load JS < 100 KB per page

### Phase 2: Build Optimization (1 hour)

1. Update `next.config.js` with optimizations
2. Add code splitting for heavy components
3. Review and optimize imports
4. Test production build

**Success Criteria:**

- Build time < 30 seconds
- No console logs in production
- Bundle size reduced by 10%+

### Phase 3: Performance Monitoring (1 hour)

1. Add Web Vitals tracking
2. Set up performance budgets
3. Configure Lighthouse CI (optional)
4. Test monitoring

**Success Criteria:**

- Web Vitals tracked
- LCP < 2.5s, FID < 100ms, CLS < 0.1

### Phase 4: Image & Caching (1 hour)

1. Configure image optimization
2. Set up cache headers
3. Test image loading
4. Verify caching works

**Success Criteria:**

- Images use AVIF/WebP
- Proper cache headers set
- Images lazy load correctly

---

## Performance Checklist

### Build Performance

- [ ] Bundle analyzer installed and working
- [ ] First Load JS < 100 KB per page
- [ ] No large dependencies (> 100 KB)
- [ ] Code splitting for heavy components
- [ ] Tree shaking working correctly

### Runtime Performance

- [ ] LCP < 2.5 seconds
- [ ] FID < 100 milliseconds
- [ ] CLS < 0.1
- [ ] TTI < 3.8 seconds
- [ ] No layout shifts

### Image Optimization

- [ ] All images use `next/image`
- [ ] AVIF/WebP enabled
- [ ] Responsive sizes configured
- [ ] Lazy loading working
- [ ] Blur placeholders for key images

### Caching

- [ ] Static pages cached properly
- [ ] Static assets immutable cache
- [ ] API routes have appropriate cache headers
- [ ] Vercel Edge Network configured

---

## Performance Metrics

### Before Optimization

```
First Load JS: 120 KB
Build Time: 45s
LCP: 3.2s
CLS: 0.15
```

### After Optimization (Target)

```
First Load JS: 85 KB (-29%)
Build Time: 25s (-44%)
LCP: 1.8s (-44%)
CLS: 0.05 (-67%)
```

---

## Useful Commands

```bash
# Analyze bundle
pnpm analyze

# Production build
pnpm build

# Test production locally
pnpm build && pnpm start

# Run Lighthouse
pnpm lighthouse

# Check bundle sizes
du -sh .next/static/**/*.js
```

---

## Additional Resources

- [Next.js Bundle Analysis](https://nextjs.org/docs/app/building-your-application/optimizing/bundle-analyzer)
- [Web Vitals](https://web.dev/vitals/)
- [Lighthouse CI](https://github.com/GoogleChrome/lighthouse-ci)
- [Next.js Image Optimization](https://nextjs.org/docs/app/building-your-application/optimizing/images)

---

## Summary

This specification provides a complete performance optimization setup:

1. **Bundle Analysis** - Identify and optimize large dependencies
2. **Build Optimization** - Faster builds, smaller bundles
3. **Performance Monitoring** - Track Web Vitals and set budgets
4. **Image Optimization** - Modern formats, lazy loading
5. **Caching Strategy** - Optimal cache headers for static assets

**Implementation Time:** 3-4 hours
**Performance Gains:** 30-50% improvement in key metrics
**Maintenance:** < 30 min/month (monitor and adjust)
