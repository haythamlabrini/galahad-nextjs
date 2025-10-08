import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center text-center">
      <h1 className="font-heading text-brand-purple dark:text-brand-purple-dark mb-4 text-6xl font-bold">
        404
      </h1>
      <h2 className="font-heading text-brand-light-text mb-4 text-3xl font-bold dark:text-white">
        Page Not Found
      </h2>
      <p className="font-body text-brand-light-text-secondary dark:text-brand-dark-gray mb-8 text-lg">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Link
        href="/"
        className="bg-brand-purple font-body hover:bg-brand-purple-dark dark:bg-brand-purple-dark dark:hover:bg-brand-purple rounded-lg px-6 py-3 font-semibold text-white transition-colors"
      >
        Go Home
      </Link>
    </div>
  );
}
