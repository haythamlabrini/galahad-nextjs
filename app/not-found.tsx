import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center text-center">
      <h1 className="mb-4 font-heading text-6xl font-bold text-brand-purple dark:text-brand-purple-dark">
        404
      </h1>
      <h2 className="mb-4 font-heading text-3xl font-bold text-brand-light-text dark:text-white">
        Page Not Found
      </h2>
      <p className="mb-8 font-body text-lg text-brand-light-text-secondary dark:text-brand-dark-gray">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Link
        href="/"
        className="rounded-lg bg-brand-purple px-6 py-3 font-body font-semibold text-white transition-colors hover:bg-brand-purple-dark dark:bg-brand-purple-dark dark:hover:bg-brand-purple"
      >
        Go Home
      </Link>
    </div>
  );
}
