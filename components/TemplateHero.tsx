import Link from "next/link";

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
      className="mb-16 animate-fade-in sm:mb-20"
      aria-labelledby="hero-heading"
    >
      {/* Main Heading */}
      <h1
        id="hero-heading"
        className="mb-4 font-heading text-3xl font-extrabold text-brand-light-text dark:text-white sm:mb-6 sm:text-4xl md:text-5xl lg:text-6xl"
      >
        Build Faster with{" "}
        <span className="text-brand-purple dark:text-brand-purple-dark">
          Galahad Nextjs
        </span>
      </h1>

      {/* Subheading */}
      <p className="mb-6 font-body text-lg text-brand-light-text-secondary dark:text-brand-dark-gray sm:mb-8 sm:text-xl">
        A production-ready{" "}
        <span className="font-semibold text-brand-purple dark:text-brand-purple-dark">
          Next.js 15
        </span>{" "}
        starter template with{" "}
        <span className="font-semibold text-brand-purple dark:text-brand-purple-dark">
          React 19
        </span>
        ,{" "}
        <span className="font-semibold text-brand-purple dark:text-brand-purple-dark">
          TypeScript
        </span>
        , and{" "}
        <span className="font-semibold text-brand-purple dark:text-brand-purple-dark">
          Tailwind CSS
        </span>
        . Skip the boilerplate and start building your next project today.
      </p>

      {/* CTA Buttons */}
      <div className="flex flex-col gap-4 sm:flex-row sm:gap-6">
        {/* Primary CTA - Get Started */}
        <Link
          href="#quick-start"
          className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-brand-purple px-6 py-3 font-body text-base font-semibold text-white transition-all hover:bg-brand-purple-dark focus:outline-none focus:ring-2 focus:ring-brand-purple focus:ring-offset-2 focus:ring-offset-white dark:bg-brand-purple-dark dark:hover:bg-brand-purple dark:focus:ring-offset-brand-black sm:text-lg"
          aria-label="Scroll to quick start guide"
        >
          Get Started
        </Link>

        {/* Secondary CTA - View Demo */}
        <Link
          href="/blog"
          className="inline-flex min-h-[44px] items-center justify-center rounded-lg border-2 border-brand-light-border bg-transparent px-6 py-3 font-body text-base font-semibold text-brand-light-text transition-all hover:border-brand-purple hover:text-brand-purple focus:outline-none focus:ring-2 focus:ring-brand-purple focus:ring-offset-2 focus:ring-offset-white dark:border-white/10 dark:text-white dark:hover:border-brand-purple-dark dark:hover:text-brand-purple-dark dark:focus:ring-offset-brand-black sm:text-lg"
          aria-label="View blog system demo"
        >
          View Demo
        </Link>

        {/* Tertiary CTA - GitHub */}
        <a
          href="https://github.com/yourusername/galahad"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border-2 border-brand-light-border bg-transparent px-6 py-3 font-body text-base font-semibold text-brand-light-text transition-all hover:border-brand-purple hover:text-brand-purple focus:outline-none focus:ring-2 focus:ring-brand-purple focus:ring-offset-2 focus:ring-offset-white dark:border-white/10 dark:text-white dark:hover:border-brand-purple-dark dark:hover:text-brand-purple-dark dark:focus:ring-offset-brand-black sm:text-lg"
          aria-label="View source code on GitHub (opens in new tab)"
        >
          GitHub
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
