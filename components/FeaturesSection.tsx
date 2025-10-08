/**
 * FeaturesSection Component
 *
 * Showcases the key features of the Galahad starter template.
 * Organized into 4 categories: Core Framework, UI & Styling, Developer Experience, and Production Ready.
 *
 * Features:
 * - 4 feature categories with emoji icons
 * - Custom bullet styling with brand color accents
 * - Fully responsive layout
 * - Dark mode support
 * - Matches existing SkillsSection styling patterns
 */
export default function FeaturesSection() {
  return (
    <section className="mb-16 sm:mb-20" aria-labelledby="features-heading">
      {/* Section Heading */}
      <h2
        id="features-heading"
        className="font-heading text-brand-light-text mb-10 text-2xl font-bold sm:mb-12 sm:text-3xl dark:text-white"
      >
        What&apos;s Included
      </h2>

      {/* Core Framework Category */}
      <div className="mb-10 sm:mb-12">
        <h3 className="font-heading text-brand-light-text mb-4 text-xl font-semibold sm:text-2xl dark:text-white">
          🚀 Core Framework
        </h3>
        <ul className="font-body text-brand-light-text-secondary dark:text-brand-dark-gray space-y-2 text-base sm:space-y-3 sm:text-lg">
          <li className="before:bg-brand-purple dark:before:bg-brand-purple-dark relative pl-5 before:absolute before:top-[0.6em] before:left-0 before:h-1.5 before:w-1.5 before:rounded-full sm:pl-6">
            Next.js 15 with App Router and React Server Components
          </li>
          <li className="before:bg-brand-purple dark:before:bg-brand-purple-dark relative pl-5 before:absolute before:top-[0.6em] before:left-0 before:h-1.5 before:w-1.5 before:rounded-full sm:pl-6">
            React 19 with latest features and performance improvements
          </li>
          <li className="before:bg-brand-purple dark:before:bg-brand-purple-dark relative pl-5 before:absolute before:top-[0.6em] before:left-0 before:h-1.5 before:w-1.5 before:rounded-full sm:pl-6">
            TypeScript 5.6 for full type safety and better DX
          </li>
          <li className="before:bg-brand-purple dark:before:bg-brand-purple-dark relative pl-5 before:absolute before:top-[0.6em] before:left-0 before:h-1.5 before:w-1.5 before:rounded-full sm:pl-6">
            Server & Client Components with optimal data fetching
          </li>
        </ul>
      </div>

      {/* UI & Styling Category */}
      <div className="mb-10 sm:mb-12">
        <h3 className="font-heading text-brand-light-text mb-4 text-xl font-semibold sm:text-2xl dark:text-white">
          🎨 UI & Styling
        </h3>
        <ul className="font-body text-brand-light-text-secondary dark:text-brand-dark-gray space-y-2 text-base sm:space-y-3 sm:text-lg">
          <li className="before:bg-brand-purple dark:before:bg-brand-purple-dark relative pl-5 before:absolute before:top-[0.6em] before:left-0 before:h-1.5 before:w-1.5 before:rounded-full sm:pl-6">
            Tailwind CSS 3.4 with custom design system
          </li>
          <li className="before:bg-brand-purple dark:before:bg-brand-purple-dark relative pl-5 before:absolute before:top-[0.6em] before:left-0 before:h-1.5 before:w-1.5 before:rounded-full sm:pl-6">
            Dark/Light mode with next-themes (system preference detection)
          </li>
          <li className="before:bg-brand-purple dark:before:bg-brand-purple-dark relative pl-5 before:absolute before:top-[0.6em] before:left-0 before:h-1.5 before:w-1.5 before:rounded-full sm:pl-6">
            Responsive design with mobile-first approach
          </li>
          <li className="before:bg-brand-purple dark:before:bg-brand-purple-dark relative pl-5 before:absolute before:top-[0.6em] before:left-0 before:h-1.5 before:w-1.5 before:rounded-full sm:pl-6">
            WCAG AA accessible components with proper focus states
          </li>
        </ul>
      </div>

      {/* Developer Experience Category */}
      <div className="mb-10 sm:mb-12">
        <h3 className="font-heading text-brand-light-text mb-4 text-xl font-semibold sm:text-2xl dark:text-white">
          🛠️ Developer Experience
        </h3>
        <ul className="font-body text-brand-light-text-secondary dark:text-brand-dark-gray space-y-2 text-base sm:space-y-3 sm:text-lg">
          <li className="before:bg-brand-purple dark:before:bg-brand-purple-dark relative pl-5 before:absolute before:top-[0.6em] before:left-0 before:h-1.5 before:w-1.5 before:rounded-full sm:pl-6">
            ESLint & Prettier pre-configured for code quality
          </li>
          <li className="before:bg-brand-purple dark:before:bg-brand-purple-dark relative pl-5 before:absolute before:top-[0.6em] before:left-0 before:h-1.5 before:w-1.5 before:rounded-full sm:pl-6">
            Vitest for fast unit testing with React Testing Library
          </li>
          <li className="before:bg-brand-purple dark:before:bg-brand-purple-dark relative pl-5 before:absolute before:top-[0.6em] before:left-0 before:h-1.5 before:w-1.5 before:rounded-full sm:pl-6">
            Playwright for reliable E2E testing
          </li>
          <li className="before:bg-brand-purple dark:before:bg-brand-purple-dark relative pl-5 before:absolute before:top-[0.6em] before:left-0 before:h-1.5 before:w-1.5 before:rounded-full sm:pl-6">
            Husky + lint-staged for automatic code formatting
          </li>
          <li className="before:bg-brand-purple dark:before:bg-brand-purple-dark relative pl-5 before:absolute before:top-[0.6em] before:left-0 before:h-1.5 before:w-1.5 before:rounded-full sm:pl-6">
            Commitlint for conventional commit messages
          </li>
        </ul>
      </div>

      {/* Production Ready Category */}
      <div className="mb-10 sm:mb-12">
        <h3 className="font-heading text-brand-light-text mb-4 text-xl font-semibold sm:text-2xl dark:text-white">
          ⚡ Production Ready
        </h3>
        <ul className="font-body text-brand-light-text-secondary dark:text-brand-dark-gray space-y-2 text-base sm:space-y-3 sm:text-lg">
          <li className="before:bg-brand-purple dark:before:bg-brand-purple-dark relative pl-5 before:absolute before:top-[0.6em] before:left-0 before:h-1.5 before:w-1.5 before:rounded-full sm:pl-6">
            SEO optimized with dynamic meta tags and OG images
          </li>
          <li className="before:bg-brand-purple dark:before:bg-brand-purple-dark relative pl-5 before:absolute before:top-[0.6em] before:left-0 before:h-1.5 before:w-1.5 before:rounded-full sm:pl-6">
            Performance optimized with automatic code splitting
          </li>
          <li className="before:bg-brand-purple dark:before:bg-brand-purple-dark relative pl-5 before:absolute before:top-[0.6em] before:left-0 before:h-1.5 before:w-1.5 before:rounded-full sm:pl-6">
            Security best practices built-in
          </li>
          <li className="before:bg-brand-purple dark:before:bg-brand-purple-dark relative pl-5 before:absolute before:top-[0.6em] before:left-0 before:h-1.5 before:w-1.5 before:rounded-full sm:pl-6">
            RSS feed generation for content sites
          </li>
          <li className="before:bg-brand-purple dark:before:bg-brand-purple-dark relative pl-5 before:absolute before:top-[0.6em] before:left-0 before:h-1.5 before:w-1.5 before:rounded-full sm:pl-6">
            Vercel-ready deployment with zero configuration
          </li>
        </ul>
      </div>
    </section>
  );
}
