import { siteConfig } from "@/config/site";

/**
 * QuickStartSection Component
 *
 * Provides a 3-step getting started guide for the Galahad template.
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
        className="font-heading text-brand-light-text mb-10 text-2xl font-bold sm:mb-12 sm:text-3xl dark:text-white"
      >
        Get Started in 3 Steps
      </h2>

      {/* Step 1: Clone & Install */}
      <div className="mb-8 sm:mb-10">
        <h3 className="font-heading text-brand-light-text mb-3 text-xl font-semibold sm:mb-4 sm:text-2xl dark:text-white">
          <span className="text-brand-purple dark:text-brand-purple-dark">
            1.
          </span>{" "}
          Clone & Install
        </h3>
        <p className="font-body text-brand-light-text-secondary dark:text-brand-dark-gray mb-4 text-base sm:text-lg">
          Clone the repository and install dependencies with your preferred
          package manager
        </p>
        <pre
          className="border-brand-purple bg-brand-light-gray dark:border-brand-purple-dark dark:bg-brand-charcoal overflow-x-auto rounded-lg border-l-4 p-4"
          aria-label="Bash commands for cloning and installing"
        >
          <code
            className="text-brand-light-text font-mono text-xs sm:text-sm dark:text-white"
            lang="bash"
          >
            <span className="text-brand-light-text-secondary dark:text-brand-dark-gray">
              # Clone the repository
            </span>
            {"\n"}git clone {siteConfig.github.url}
            {"\n"}cd {siteConfig.github.repo}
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
        <h3 className="font-heading text-brand-light-text mb-3 text-xl font-semibold sm:mb-4 sm:text-2xl dark:text-white">
          <span className="text-brand-purple dark:text-brand-purple-dark">
            2.
          </span>{" "}
          Run Development Server
        </h3>
        <p className="font-body text-brand-light-text-secondary dark:text-brand-dark-gray mb-4 text-base sm:text-lg">
          Start the development server and see your site live
        </p>
        <pre
          className="border-brand-purple bg-brand-light-gray dark:border-brand-purple-dark dark:bg-brand-charcoal overflow-x-auto rounded-lg border-l-4 p-4"
          aria-label="Bash command to start dev server"
        >
          <code
            className="text-brand-light-text font-mono text-xs sm:text-sm dark:text-white"
            lang="bash"
          >
            pnpm dev
          </code>
        </pre>
        <p className="font-body text-brand-light-text-secondary dark:text-brand-dark-gray mt-3 text-sm sm:text-base">
          Open{" "}
          <code className="bg-brand-light-gray text-brand-purple dark:bg-brand-charcoal dark:text-brand-purple-dark rounded px-2 py-1 font-mono text-sm">
            http://localhost:3000
          </code>{" "}
          in your browser
        </p>
      </div>

      {/* Step 3: Customize */}
      <div className="mb-8 sm:mb-10">
        <h3 className="font-heading text-brand-light-text mb-3 text-xl font-semibold sm:mb-4 sm:text-2xl dark:text-white">
          <span className="text-brand-purple dark:text-brand-purple-dark">
            3.
          </span>{" "}
          Customize
        </h3>
        <p className="font-body text-brand-light-text-secondary dark:text-brand-dark-gray mb-4 text-base sm:text-lg">
          Make the template your own by customizing these key areas:
        </p>
        <ul className="font-body text-brand-light-text-secondary dark:text-brand-dark-gray space-y-2 text-base sm:space-y-3 sm:text-lg">
          <li className="before:bg-brand-purple dark:before:bg-brand-purple-dark relative pl-5 before:absolute before:top-[0.6em] before:left-0 before:h-1.5 before:w-1.5 before:rounded-full sm:pl-6">
            Update site metadata in{" "}
            <code className="bg-brand-light-gray text-brand-purple dark:bg-brand-charcoal dark:text-brand-purple-dark rounded px-2 py-1 font-mono text-sm">
              app/layout.tsx
            </code>
          </li>
          <li className="before:bg-brand-purple dark:before:bg-brand-purple-dark relative pl-5 before:absolute before:top-[0.6em] before:left-0 before:h-1.5 before:w-1.5 before:rounded-full sm:pl-6">
            Customize theme colors in{" "}
            <code className="bg-brand-light-gray text-brand-purple dark:bg-brand-charcoal dark:text-brand-purple-dark rounded px-2 py-1 font-mono text-sm">
              tailwind.config.js
            </code>
          </li>
          <li className="before:bg-brand-purple dark:before:bg-brand-purple-dark relative pl-5 before:absolute before:top-[0.6em] before:left-0 before:h-1.5 before:w-1.5 before:rounded-full sm:pl-6">
            Replace homepage content in{" "}
            <code className="bg-brand-light-gray text-brand-purple dark:bg-brand-charcoal dark:text-brand-purple-dark rounded px-2 py-1 font-mono text-sm">
              app/page.tsx
            </code>
          </li>
          <li className="before:bg-brand-purple dark:before:bg-brand-purple-dark relative pl-5 before:absolute before:top-[0.6em] before:left-0 before:h-1.5 before:w-1.5 before:rounded-full sm:pl-6">
            Add your own content and pages
          </li>
        </ul>
      </div>

      {/* Documentation CTA */}
      {/* <div className="text-center">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 font-body text-base font-medium text-brand-purple transition-colors hover:text-brand-purple-dark dark:text-brand-purple-dark dark:hover:text-brand-purple sm:text-lg"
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
      </div> */}
    </section>
  );
}
