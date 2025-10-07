import Link from "next/link";

/**
 * ResourcesSection Component
 *
 * Provides helpful links and resources for Galahad template users.
 * Organized into 4 categories: Documentation, Development, Examples, Deploy.
 *
 * Features:
 * - Card-based layout with hover effects
 * - Mix of internal and external links
 * - Clear visual indicators for external links
 * - Responsive grid layout
 * - Dark mode support
 * - Accessible with proper ARIA labels
 */
export default function ResourcesSection() {
  return (
    <section className="mb-16 sm:mb-20" aria-labelledby="resources-heading">
      {/* Section Heading */}
      <h2
        id="resources-heading"
        className="mb-8 font-heading text-2xl font-bold text-brand-light-text dark:text-white sm:text-3xl"
      >
        Resources & Links
      </h2>

      {/* Resources Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {/* Documentation Card */}
        <div className="rounded-lg border border-brand-light-border bg-white p-6 shadow-sm transition-all hover:border-brand-purple hover:shadow-lg dark:border-white/10 dark:bg-brand-charcoal dark:hover:border-brand-purple-dark">
          <h3 className="mb-4 flex items-center gap-2 font-heading text-xl font-semibold text-brand-light-text dark:text-white">
            <span aria-hidden="true">📚</span>
            Documentation
          </h3>
          <nav aria-label="Documentation links">
            <ul className="space-y-3">
              <li>
                <Link
                  href="/blog"
                  className="group flex min-h-[44px] items-center gap-2 font-body text-base text-brand-light-text-secondary transition-colors hover:text-brand-purple dark:text-brand-dark-gray dark:hover:text-brand-purple-dark sm:text-lg"
                >
                  <span
                    className="transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  >
                    →
                  </span>
                  Getting Started Guide
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="group flex min-h-[44px] items-center gap-2 font-body text-base text-brand-light-text-secondary transition-colors hover:text-brand-purple dark:text-brand-dark-gray dark:hover:text-brand-purple-dark sm:text-lg"
                >
                  <span
                    className="transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  >
                    →
                  </span>
                  Customization Guide
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="group flex min-h-[44px] items-center gap-2 font-body text-base text-brand-light-text-secondary transition-colors hover:text-brand-purple dark:text-brand-dark-gray dark:hover:text-brand-purple-dark sm:text-lg"
                >
                  <span
                    className="transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  >
                    →
                  </span>
                  Architecture Overview
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        {/* Development Card */}
        <div className="rounded-lg border border-brand-light-border bg-white p-6 shadow-sm transition-all hover:border-brand-purple hover:shadow-lg dark:border-white/10 dark:bg-brand-charcoal dark:hover:border-brand-purple-dark">
          <h3 className="mb-4 flex items-center gap-2 font-heading text-xl font-semibold text-brand-light-text dark:text-white">
            <span aria-hidden="true">💻</span>
            Development
          </h3>
          <nav aria-label="Development links">
            <ul className="space-y-3">
              <li>
                <a
                  href="https://github.com/yourusername/next-launch"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-[44px] items-center gap-2 font-body text-base text-brand-light-text-secondary transition-colors hover:text-brand-purple dark:text-brand-dark-gray dark:hover:text-brand-purple-dark sm:text-lg"
                >
                  <span
                    className="transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  >
                    ↗
                  </span>
                  GitHub Repository
                  <span className="sr-only">(opens in new tab)</span>
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/yourusername/next-launch/issues"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-[44px] items-center gap-2 font-body text-base text-brand-light-text-secondary transition-colors hover:text-brand-purple dark:text-brand-dark-gray dark:hover:text-brand-purple-dark sm:text-lg"
                >
                  <span
                    className="transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  >
                    ↗
                  </span>
                  Report an Issue
                  <span className="sr-only">(opens in new tab)</span>
                </a>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="group flex min-h-[44px] items-center gap-2 font-body text-base text-brand-light-text-secondary transition-colors hover:text-brand-purple dark:text-brand-dark-gray dark:hover:text-brand-purple-dark sm:text-lg"
                >
                  <span
                    className="transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  >
                    →
                  </span>
                  Contributing Guide
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        {/* Examples Card */}
        <div className="rounded-lg border border-brand-light-border bg-white p-6 shadow-sm transition-all hover:border-brand-purple hover:shadow-lg dark:border-white/10 dark:bg-brand-charcoal dark:hover:border-brand-purple-dark">
          <h3 className="mb-4 flex items-center gap-2 font-heading text-xl font-semibold text-brand-light-text dark:text-white">
            <span aria-hidden="true">🎨</span>
            Examples
          </h3>
          <nav aria-label="Example links">
            <ul className="space-y-3">
              <li>
                <Link
                  href="/blog"
                  className="group flex min-h-[44px] items-center gap-2 font-body text-base text-brand-light-text-secondary transition-colors hover:text-brand-purple dark:text-brand-dark-gray dark:hover:text-brand-purple-dark sm:text-lg"
                >
                  <span
                    className="transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  >
                    →
                  </span>
                  Blog System Demo
                </Link>
              </li>
              <li>
                <Link
                  href="/"
                  className="group flex min-h-[44px] items-center gap-2 font-body text-base text-brand-light-text-secondary transition-colors hover:text-brand-purple dark:text-brand-dark-gray dark:hover:text-brand-purple-dark sm:text-lg"
                >
                  <span
                    className="transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  >
                    →
                  </span>
                  Dark Mode Toggle
                </Link>
              </li>
              <li>
                <Link
                  href="/"
                  className="group flex min-h-[44px] items-center gap-2 font-body text-base text-brand-light-text-secondary transition-colors hover:text-brand-purple dark:text-brand-dark-gray dark:hover:text-brand-purple-dark sm:text-lg"
                >
                  <span
                    className="transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  >
                    →
                  </span>
                  Responsive Design
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        {/* Deploy Card */}
        <div className="rounded-lg border border-brand-light-border bg-white p-6 shadow-sm transition-all hover:border-brand-purple hover:shadow-lg dark:border-white/10 dark:bg-brand-charcoal dark:hover:border-brand-purple-dark">
          <h3 className="mb-4 flex items-center gap-2 font-heading text-xl font-semibold text-brand-light-text dark:text-white">
            <span aria-hidden="true">🚀</span>
            Deploy
          </h3>
          <nav aria-label="Deployment links">
            <ul className="space-y-3">
              <li>
                <a
                  href="https://vercel.com/new/clone?repository-url=https://github.com/yourusername/next-launch"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-[44px] items-center gap-2 font-body text-base text-brand-light-text-secondary transition-colors hover:text-brand-purple dark:text-brand-dark-gray dark:hover:text-brand-purple-dark sm:text-lg"
                >
                  <span
                    className="transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  >
                    ↗
                  </span>
                  Deploy to Vercel
                  <span className="sr-only">(opens in new tab)</span>
                </a>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="group flex min-h-[44px] items-center gap-2 font-body text-base text-brand-light-text-secondary transition-colors hover:text-brand-purple dark:text-brand-dark-gray dark:hover:text-brand-purple-dark sm:text-lg"
                >
                  <span
                    className="transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  >
                    →
                  </span>
                  Deployment Guide
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="group flex min-h-[44px] items-center gap-2 font-body text-base text-brand-light-text-secondary transition-colors hover:text-brand-purple dark:text-brand-dark-gray dark:hover:text-brand-purple-dark sm:text-lg"
                >
                  <span
                    className="transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  >
                    →
                  </span>
                  Environment Setup
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </section>
  );
}
