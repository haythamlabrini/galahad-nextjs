export default function Hero() {
  return (
    <section className="mb-10 animate-fade-in sm:mb-12">
      {/* Main heading with brand typography */}
      <h1 className="mb-5 font-heading text-3xl font-bold leading-tight tracking-tight text-brand-light-text dark:text-brand-white sm:mb-6 sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl">
        👋 Welcome to Galahad Nextjs
      </h1>

      {/* Tagline with accent font */}
      <p className="mb-5 font-accent text-2xl italic leading-snug text-brand-light-text-secondary dark:text-white/75 sm:mb-6 sm:text-3xl">
        Bold presence. Clear mind.
      </p>

      {/* Primary description with brand colors */}
      <p className="mb-5 font-body text-lg leading-relaxed text-brand-light-text-secondary dark:text-white/75 sm:mb-6 sm:text-xl">
        I&apos;m a{" "}
        <span className="font-semibold text-brand-purple">
          full-stack engineer
        </span>{" "}
        and{" "}
        <span className="font-semibold text-brand-purple">
          engineering manager
        </span>{" "}
        focused on building scalable systems and high-performing teams.
      </p>

      {/* Secondary description */}
      <p className="font-body text-base leading-relaxed text-brand-light-text-secondary dark:text-white/75 sm:text-lg">
        I specialize in Next.js, React, TypeScript, and PostgreSQL —
        architecting solutions that balance technical excellence with business
        impact.
      </p>

      {/* Call-to-action button with brand styling */}
      <div className="mt-6 sm:mt-8">
        <a
          href="#skills"
          className="inline-block flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-brand-purple px-6 py-3 font-semibold text-white shadow-lg transition-all duration-200 hover:scale-105 hover:bg-red-600 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-brand-purple focus:ring-offset-2 focus:ring-offset-white dark:bg-brand-purple-dark dark:hover:bg-red-700 dark:focus:ring-offset-brand-black sm:px-8"
        >
          Explore My Work
        </a>
      </div>
    </section>
  );
}
