import Link from "next/link";

/**
 * QuickStartSection Component
 *
 * Provides a 3-step getting started guide for the Next Launch template.
 * Helps developers quickly understand how to start using the template.
 *
 * Features:
 * - 3 simple steps: Clone & Install, Run Dev Server, Customize
 * - Code blocks with syntax highlighting
 * - Customization checklist
 * - Link to full documentation
 * - Fully responsive
 * - Dark mode support
 */
export default function QuickStartSection() {
  return (
    <section
      id="quick-start"
      className="mb-16 scroll-mt-20 sm:mb-20"
      aria-labelledby="quick-start-heading"
    >
      {/* Section Heading */}
      <h2
        id="quick-start-heading"
        className="mb-10 font-heading text-2xl font-bold text-brand-light-text dark:text-white sm:mb-12 sm:text-3xl"
      >
        Get Started in 3 Steps
      </h2>

      {/* Step 1: Clone & Install */}
      <div className="mb-8 sm:mb-10">
        <h3 className="mb-3 font-heading text-xl font-semibold text-brand-light-text dark:text-white sm:mb-4 sm:text-2xl">
          <span className="text-brand-red dark:text-brand-red-dark">1.</span>{" "}
          Clone & Install
        </h3>
        <p className="mb-4 font-body text-base text-brand-light-text-secondary dark:text-brand-dark-gray sm:text-lg">
          Clone the repository and install dependencies with your preferred
          package manager
        </p>
        <pre className="overflow-x-auto rounded-lg border-l-4 border-brand-red bg-brand-light-gray p-4 dark:border-brand-red-dark dark:bg-brand-charcoal">
          <code className="font-mono text-sm text-brand-light-text dark:text-white">
            <span className="text-brand-light-text-secondary dark:text-brand-dark-gray">
              # Clone the repository
            </span>
            {"\n"}git clone https://github.com/yourusername/next-launch.git
            {"\n"}cd next-launch
            {"\n"}
            {"\n"}
            <span className="text-brand-light-text-secondary dark:text-brand-dark-gray">
              # Install dependencies
            </span>
            {"\n"}pnpm install
          </code>
        </pre>
      </div>

      {/* Step 2: Run Development Server */}
      <div className="mb-8 sm:mb-10">
        <h3 className="mb-3 font-heading text-xl font-semibold text-brand-light-text dark:text-white sm:mb-4 sm:text-2xl">
          <span className="text-brand-red dark:text-brand-red-dark">2.</span>{" "}
          Run Development Server
        </h3>
        <p className="mb-4 font-body text-base text-brand-light-text-secondary dark:text-brand-dark-gray sm:text-lg">
          Start the development server and see your site live
        </p>
        <pre className="overflow-x-auto rounded-lg border-l-4 border-brand-red bg-brand-light-gray p-4 dark:border-brand-red-dark dark:bg-brand-charcoal">
          <code className="font-mono text-sm text-brand-light-text dark:text-white">
            pnpm dev
          </code>
        </pre>
        <p className="mt-3 font-body text-sm text-brand-light-text-secondary dark:text-brand-dark-gray sm:text-base">
          Open{" "}
          <code className="rounded bg-brand-light-gray px-2 py-1 font-mono text-sm text-brand-red dark:bg-brand-charcoal dark:text-brand-red-dark">
            http://localhost:3000
          </code>{" "}
          in your browser
        </p>
      </div>

      {/* Step 3: Customize */}
      <div className="mb-8 sm:mb-10">
        <h3 className="mb-3 font-heading text-xl font-semibold text-brand-light-text dark:text-white sm:mb-4 sm:text-2xl">
          <span className="text-brand-red dark:text-brand-red-dark">3.</span>{" "}
          Customize
        </h3>
        <p className="mb-4 font-body text-base text-brand-light-text-secondary dark:text-brand-dark-gray sm:text-lg">
          Make the template your own by customizing these key areas:
        </p>
        <ul className="space-y-2 font-body text-base text-brand-light-text-secondary dark:text-brand-dark-gray sm:space-y-3 sm:text-lg">
          <li className="relative pl-5 before:absolute before:left-0 before:top-[0.6em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-brand-red dark:before:bg-brand-red-dark sm:pl-6">
            Update site metadata in{" "}
            <code className="rounded bg-brand-light-gray px-2 py-1 font-mono text-sm text-brand-red dark:bg-brand-charcoal dark:text-brand-red-dark">
              app/layout.tsx
            </code>
          </li>
          <li className="relative pl-5 before:absolute before:left-0 before:top-[0.6em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-brand-red dark:before:bg-brand-red-dark sm:pl-6">
            Customize theme colors in{" "}
            <code className="rounded bg-brand-light-gray px-2 py-1 font-mono text-sm text-brand-red dark:bg-brand-charcoal dark:text-brand-red-dark">
              tailwind.config.js
            </code>
          </li>
          <li className="relative pl-5 before:absolute before:left-0 before:top-[0.6em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-brand-red dark:before:bg-brand-red-dark sm:pl-6">
            Replace homepage content in{" "}
            <code className="rounded bg-brand-light-gray px-2 py-1 font-mono text-sm text-brand-red dark:bg-brand-charcoal dark:text-brand-red-dark">
              app/page.tsx
            </code>
          </li>
          <li className="relative pl-5 before:absolute before:left-0 before:top-[0.6em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-brand-red dark:before:bg-brand-red-dark sm:pl-6">
            Add your own content and pages
          </li>
        </ul>
      </div>

      {/* Documentation CTA */}
      <div className="text-center">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 font-body text-base font-medium text-brand-red transition-colors hover:text-brand-red-dark dark:text-brand-red-dark dark:hover:text-brand-red sm:text-lg"
          aria-label="View full documentation"
        >
          View Full Documentation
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
              d="M9 5l7 7-7 7"
            />
          </svg>
        </Link>
      </div>
    </section>
  );
}
