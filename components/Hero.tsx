export default function Hero() {
  return (
    <section className="animate-fade-in mb-10 sm:mb-12">
      {/* Main heading with brand typography */}
      <h1 className="font-heading text-brand-light-text dark:text-brand-white mb-5 text-3xl leading-tight font-bold tracking-tight sm:mb-6 sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl">
        👋 Welcome to Galahad Nextjs
      </h1>

      {/* Tagline with accent font */}
      <p className="font-accent text-brand-light-text-secondary mb-5 text-2xl leading-snug italic sm:mb-6 sm:text-3xl dark:text-white/75">
        Bold presence. Clear mind.
      </p>

      {/* Primary description with brand colors */}
      <p className="font-body text-brand-light-text-secondary mb-5 text-lg leading-relaxed sm:mb-6 sm:text-xl dark:text-white/75">
        I&apos;m a{" "}
        <span className="text-brand-purple font-semibold">
          full-stack engineer
        </span>{" "}
        and{" "}
        <span className="text-brand-purple font-semibold">
          engineering manager
        </span>{" "}
        focused on building scalable systems and high-performing teams.
      </p>

      {/* Secondary description */}
      <p className="font-body text-brand-light-text-secondary text-base leading-relaxed sm:text-lg dark:text-white/75">
        I specialize in Next.js, React, TypeScript, and PostgreSQL —
        architecting solutions that balance technical excellence with business
        impact.
      </p>

      {/* Call-to-action button with brand styling */}
      <div className="mt-6 sm:mt-8">
        <a
          href="#skills"
          className="bg-brand-purple focus:ring-brand-purple dark:bg-brand-purple-dark dark:focus:ring-offset-brand-black flex inline-block min-h-[44px] min-w-[44px] items-center justify-center rounded-full px-6 py-3 font-semibold text-white shadow-lg transition-all duration-200 hover:scale-105 hover:bg-red-600 hover:shadow-xl focus:ring-2 focus:ring-offset-2 focus:ring-offset-white focus:outline-none sm:px-8 dark:hover:bg-red-700"
        >
          Explore My Work
        </a>
      </div>
    </section>
  );
}
