# Image Optimization Guide

This guide covers image optimization strategies in the Next.js blog project.

## Overview

Image optimization is configured in `next.config.js` with the following settings:

- **Formats**: AVIF (preferred) and WebP fallback
- **Device Sizes**: 640, 750, 828, 1080, 1200, 1920, 2048, 3840px
- **Image Sizes**: 16, 32, 48, 64, 96, 128, 256, 384px
- **Cache TTL**: 1 year (31536000 seconds)

## Configuration

```javascript
// next.config.js
images: {
  formats: ['image/avif', 'image/webp'],
  deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
  imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  minimumCacheTTL: 60 * 60 * 24 * 365, // 1 year
}
```

## Using the OptimizedImage Component

The project includes a custom `OptimizedImage` component that wraps Next.js Image with optimized defaults.

### Basic Usage

```tsx
import { OptimizedImage } from "@/components/OptimizedImage";

<OptimizedImage
  src="/images/hero.jpg"
  alt="Hero image"
  width={1200}
  height={600}
/>
```

### Priority Loading (Above the Fold)

For images that should load immediately (above the fold):

```tsx
<OptimizedImage
  src="/images/logo.png"
  alt="Company logo"
  width={200}
  height={100}
  priority
/>
```

### Fill Mode (Background Images)

For images that fill their container:

```tsx
<div className="relative w-full h-64">
  <OptimizedImage
    src="/images/background.jpg"
    alt="Background"
    fill
    className="object-cover"
  />
</div>
```

### Custom Quality

Adjust quality (1-100, default is 85):

```tsx
<OptimizedImage
  src="/images/gallery-item.jpg"
  alt="Gallery item"
  width={800}
  height={600}
  quality={90}
/>
```

## Specialized Components

### Avatar Component

For user avatars or profile pictures:

```tsx
import { Avatar } from "@/components/OptimizedImage";

<Avatar
  src="/images/profile.jpg"
  alt="John Doe"
  size={64}
/>
```

### Hero Image Component

For hero section images with optimized defaults:

```tsx
import { HeroImage } from "@/components/OptimizedImage";

<HeroImage
  src="/images/hero.jpg"
  alt="Hero section"
  className="mb-8"
/>
```

## Best Practices

### 1. Always Provide Width and Height

Prevents layout shift (CLS):

```tsx
// ✅ Good
<OptimizedImage src="/image.jpg" alt="..." width={800} height={600} />

// ❌ Bad (will cause layout shift)
<img src="/image.jpg" alt="..." />
```

### 2. Use Priority for Above-the-Fold Images

```tsx
// ✅ Good - Hero images, logos
<OptimizedImage src="/hero.jpg" alt="..." priority />

// ❌ Bad - Images below the fold
<OptimizedImage src="/footer-logo.jpg" alt="..." priority />
```

### 3. Choose Appropriate Quality

- **90-100**: High-quality images (hero, gallery)
- **75-85**: Standard content images (default: 85)
- **60-75**: Thumbnails, previews

### 4. Use Responsive Images

Next.js automatically generates responsive images. Use the `sizes` prop for optimal loading:

```tsx
<OptimizedImage
  src="/image.jpg"
  alt="..."
  width={1200}
  height={800}
  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 800px"
/>
```

### 5. External Images

For external images, add domains to `next.config.js`:

```javascript
images: {
  domains: ['example.com', 'cdn.example.com'],
  // or use remotePatterns for more control:
  remotePatterns: [
    {
      protocol: 'https',
      hostname: '**.example.com',
    },
  ],
}
```

## Image Format Priority

Next.js will serve images in this order of preference:

1. **AVIF** - Best compression, modern browsers
2. **WebP** - Good compression, wide support
3. **Original format** - Fallback for older browsers

## Performance Metrics

### Before Optimization
- Large PNG files: ~500KB-2MB
- No lazy loading
- No modern formats

### After Optimization
- AVIF images: ~50-200KB (60-90% reduction)
- Automatic lazy loading
- Responsive images per viewport

## Testing

### Test in Development

```bash
pnpm dev
```

Open DevTools Network tab and check:
- Image formats (AVIF/WebP)
- Image sizes (should match viewport)
- Loading behavior (lazy vs eager)

### Test in Production

```bash
pnpm build
pnpm start
```

Verify:
- Images are optimized on build
- Cache headers are set correctly
- Lazy loading works as expected

## Common Issues

### Issue: "Invalid src prop"

**Solution**: Ensure the image path starts with `/` for local images:

```tsx
// ✅ Correct
<OptimizedImage src="/images/photo.jpg" alt="..." />

// ❌ Incorrect
<OptimizedImage src="images/photo.jpg" alt="..." />
```

### Issue: "Image is missing required width/height"

**Solution**: Always provide dimensions or use `fill`:

```tsx
// ✅ Option 1: Provide dimensions
<OptimizedImage src="/image.jpg" alt="..." width={800} height={600} />

// ✅ Option 2: Use fill mode
<div className="relative w-full h-64">
  <OptimizedImage src="/image.jpg" alt="..." fill />
</div>
```

### Issue: "Invalid src prop (external domain)"

**Solution**: Add domain to `next.config.js`:

```javascript
images: {
  remotePatterns: [
    {
      protocol: 'https',
      hostname: 'example.com',
    },
  ],
}
```

## File Organization

Recommended structure:

```
public/
  images/
    hero/
      hero-home.jpg
      hero-about.jpg
    blog/
      post-1.jpg
      post-2.jpg
    icons/
      logo.svg
      favicon.png
    avatars/
      user-1.jpg
      user-2.jpg
```

## SEO Considerations

### 1. Always Provide Meaningful Alt Text

```tsx
// ✅ Good - Descriptive
<OptimizedImage src="/hero.jpg" alt="Modern office workspace with laptop" />

// ❌ Bad - Generic or empty
<OptimizedImage src="/hero.jpg" alt="image" />
```

### 2. Use Semantic File Names

```
✅ hero-modern-office-workspace.jpg
❌ IMG_1234.jpg
```

### 3. Optimize for Social Sharing

For blog post images:

```tsx
// In your post metadata
<meta property="og:image" content={`${siteUrl}/images/posts/${slug}.jpg`} />
```

## Performance Monitoring

Track image performance with Web Vitals:

- **LCP (Largest Contentful Paint)**: Ensure hero images load quickly
- **CLS (Cumulative Layout Shift)**: Always set width/height
- **FCP (First Contentful Paint)**: Prioritize above-the-fold images

## Cache Strategy

Images are cached with the following headers:

```
Cache-Control: public, max-age=31536000, immutable
```

- **public**: Can be cached by browsers and CDNs
- **max-age=31536000**: Cache for 1 year
- **immutable**: Content never changes (filename-based versioning)

## Resources

- [Next.js Image Optimization Documentation](https://nextjs.org/docs/app/building-your-application/optimizing/images)
- [Image Optimization Best Practices](https://web.dev/fast/#optimize-your-images)
- [WebP vs AVIF Comparison](https://www.industrialempathy.com/posts/avif-webp-quality-settings/)
