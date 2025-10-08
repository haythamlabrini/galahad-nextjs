import Link from "next/link";
import { siteConfig } from "@/config/site";

/**
 * TemplateHero Component
 *
 * Main hero section for the Galahad Nextjs starter template homepage.
 * Introduces the template's value proposition and provides CTAs for getting started.
 *
 * Features:
 * - Welcoming introduction to the template
 * - Highlights key technologies (Next.js 15, React 19, TypeScript, Tailwind)
 * - Three CTAs: Get Started, View Demo (blog), GitHub
 * - Fully responsive with mobile-first design
 * - Dark mode support
 * - Accessibility compliant (WCAG AA)
 */
export default function TemplateHero() {
  return (
    <section
      className="animate-fade-in mb-16 sm:mb-20"
      aria-labelledby="hero-heading"
    >
      {/* Main Heading */}
      <h1
        id="hero-heading"
        className="font-heading text-brand-light-text mb-4 text-2xl font-extrabold sm:mb-6 sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl dark:text-white"
      >
        Build Faster with{" "}
        <span className="text-brand-purple dark:text-brand-purple-dark">
          Galahad Nextjs
        </span>
      </h1>

      {/* Subheading */}
      <p className="font-body text-brand-light-text-secondary dark:text-brand-dark-gray mb-6 text-lg sm:mb-8 sm:text-xl">
        A production-ready{" "}
        <span className="text-brand-purple dark:text-brand-purple-dark font-semibold">
          Next.js 15
        </span>{" "}
        starter template with{" "}
        <span className="text-brand-purple dark:text-brand-purple-dark font-semibold">
          React 19
        </span>
        ,{" "}
        <span className="text-brand-purple dark:text-brand-purple-dark font-semibold">
          TypeScript
        </span>
        , and{" "}
        <span className="text-brand-purple dark:text-brand-purple-dark font-semibold">
          Tailwind CSS
        </span>
        . Skip the boilerplate and start building your next project today.
      </p>

      {/* CTA Buttons */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
        {/* Primary CTA - Get Started (Enhanced) */}
        <Link
          href="#quick-start"
          className="bg-brand-purple font-body hover:bg-brand-purple-dark focus:ring-brand-purple dark:bg-brand-purple-dark dark:hover:bg-brand-purple dark:focus:ring-offset-brand-black inline-flex min-h-[52px] items-center justify-center rounded-lg px-8 py-4 text-lg font-semibold text-white shadow-xl transition-all hover:scale-105 hover:shadow-2xl focus:ring-2 focus:ring-offset-2 focus:ring-offset-white focus:outline-none"
          aria-label="Scroll to quick start guide"
        >
          Get Started
        </Link>

        {/* Secondary CTA - View Demo (Reduced prominence) */}
        <Link
          href="/blog"
          className="border-brand-light-border font-body text-brand-light-text hover:border-brand-purple hover:text-brand-purple focus:ring-brand-purple dark:hover:border-brand-purple-dark dark:hover:text-brand-purple-dark dark:focus:ring-offset-brand-black inline-flex min-h-[44px] items-center justify-center rounded-lg border-2 bg-transparent px-6 py-3 text-base font-medium transition-all focus:ring-2 focus:ring-offset-2 focus:ring-offset-white focus:outline-none dark:border-white/10 dark:text-white"
          aria-label="View blog system demo"
        >
          View Demo
        </Link>

        {/* Tertiary CTA - GitHub (Text link style) */}
        <a
          href={siteConfig.github.url}
          target="_blank"
          rel="noopener noreferrer"
          className="font-body text-brand-purple hover:text-brand-purple-dark dark:text-brand-purple-dark dark:hover:text-brand-purple inline-flex items-center gap-2 text-base font-medium transition-colors"
          aria-label="View source code on GitHub (opens in new tab)"
        >
          View on GitHub
          <svg
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
            />
          </svg>
        </a>
      </div>
    </section>
  );
}
