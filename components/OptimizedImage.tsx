import Image, { type ImageProps } from "next/image";

/**
 * OptimizedImage component
 *
 * A wrapper around Next.js Image component with optimized defaults.
 * Automatically handles:
 * - Modern image formats (AVIF, WebP)
 * - Responsive sizing
 * - Lazy loading
 * - Blur placeholder
 *
 * @example
 * ```tsx
 * // Basic usage
 * <OptimizedImage
 *   src="/images/hero.jpg"
 *   alt="Hero image"
 *   width={1200}
 *   height={600}
 * />
 *
 * // With priority loading (above the fold)
 * <OptimizedImage
 *   src="/images/logo.png"
 *   alt="Company logo"
 *   width={200}
 *   height={100}
 *   priority
 * />
 *
 * // With custom quality
 * <OptimizedImage
 *   src="/images/gallery-item.jpg"
 *   alt="Gallery item"
 *   width={800}
 *   height={600}
 *   quality={90}
 * />
 * ```
 */

interface OptimizedImageProps extends Omit<ImageProps, "src"> {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  fill?: boolean;
  priority?: boolean;
  quality?: number;
  className?: string;
}

export function OptimizedImage({
  src,
  alt,
  width,
  height,
  fill = false,
  priority = false,
  quality = 85,
  className = "",
  ...props
}: OptimizedImageProps) {
  // Determine if image should be lazy loaded
  const loading: "eager" | "lazy" = priority ? "eager" : "lazy";

  // Common props for both fill and sized images
  const commonProps = {
    src,
    alt,
    quality,
    priority,
    loading,
    className,
    ...props,
  };

  // If using fill mode (for background images, etc.)
  if (fill) {
    return (
      <Image
        {...commonProps}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      />
    );
  }

  // Standard image with explicit dimensions
  if (!width || !height) {
    console.warn(
      `OptimizedImage: width and height should be provided for image: ${src}`
    );
    // Provide defaults to satisfy TypeScript
    return (
      <Image
        {...commonProps}
        width={width || 800}
        height={height || 600}
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
      />
    );
  }

  return (
    <Image
      {...commonProps}
      width={width}
      height={height}
      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
    />
  );
}

/**
 * Avatar component using OptimizedImage
 *
 * @example
 * ```tsx
 * <Avatar
 *   src="/images/profile.jpg"
 *   alt="John Doe"
 *   size={64}
 * />
 * ```
 */
interface AvatarProps {
  src: string;
  alt: string;
  size?: number;
  className?: string;
}

export function Avatar({ src, alt, size = 48, className = "" }: AvatarProps) {
  return (
    <OptimizedImage
      src={src}
      alt={alt}
      width={size}
      height={size}
      className={`rounded-full ${className}`}
      quality={90}
    />
  );
}

/**
 * Hero image component with optimized defaults
 *
 * @example
 * ```tsx
 * <HeroImage
 *   src="/images/hero.jpg"
 *   alt="Hero section"
 * />
 * ```
 */
interface HeroImageProps {
  src: string;
  alt: string;
  className?: string;
}

export function HeroImage({ src, alt, className = "" }: HeroImageProps) {
  return (
    <div className={`relative w-full ${className}`}>
      <OptimizedImage
        src={src}
        alt={alt}
        width={1920}
        height={1080}
        priority
        quality={90}
        className="h-auto w-full"
      />
    </div>
  );
}
