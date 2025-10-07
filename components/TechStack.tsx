/**
 * TechStack Component
 *
 * Displays all technologies included in the Galahad starter template.
 * Organized into categories with version numbers for transparency.
 *
 * Features:
 * - Badge/pill-style technology tags
 * - Grouped by technology category
 * - Version numbers for key technologies
 * - Responsive grid layout
 * - Dark mode support
 * - Hover effects for interactivity
 */
export default function TechStack() {
  // Define technology categories and their items
  const techCategories = [
    {
      name: "Framework & Runtime",
      technologies: ["Next.js 15", "React 19", "Node.js"],
    },
    {
      name: "Language & Types",
      technologies: ["TypeScript 5.6", "JavaScript ES2024"],
    },
    {
      name: "Styling & UI",
      technologies: ["Tailwind CSS 3.4", "next-themes 0.4.6", "CSS3"],
    },
    {
      name: "Development Tools",
      technologies: [
        "ESLint",
        "Prettier",
        "Husky",
        "lint-staged",
        "commitlint",
      ],
    },
    {
      name: "Testing",
      technologies: [
        "Vitest",
        "Playwright",
        "React Testing Library",
        "@axe-core/playwright",
      ],
    },
    {
      name: "Content & Data",
      technologies: ["Markdown", "gray-matter", "remark", "rehype"],
    },
    {
      name: "Build & Deploy",
      technologies: ["pnpm", "Vercel-ready", "GitHub Actions"],
    },
  ];

  return (
    <section className="mb-16 sm:mb-20" aria-labelledby="tech-stack-heading">
      {/* Section Heading */}
      <h2
        id="tech-stack-heading"
        className="mb-4 text-center font-heading text-2xl font-bold text-brand-light-text dark:text-white sm:mb-6 sm:text-3xl"
      >
        Built with Modern Technologies
      </h2>

      {/* Description */}
      <p className="mb-8 text-center font-body text-base text-brand-light-text-secondary dark:text-brand-dark-gray sm:mb-10 sm:text-lg">
        Production-ready tools and frameworks that developers trust
      </p>

      {/* Technology Categories Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {techCategories.map((category) => (
          <div
            key={category.name}
            className="rounded-lg border border-brand-light-border bg-white p-6 dark:border-white/10 dark:bg-brand-charcoal"
          >
            {/* Category Name */}
            <h3 className="mb-3 font-heading text-lg font-semibold text-brand-light-text dark:text-white">
              {category.name}
            </h3>

            {/* Technology Badges */}
            <div className="flex flex-wrap gap-2">
              {category.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-brand-light-border bg-brand-light-gray px-4 py-2 font-body text-sm font-medium text-brand-light-text transition-colors hover:border-brand-purple dark:border-white/10 dark:bg-brand-charcoal dark:text-white dark:hover:border-brand-purple-dark"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
