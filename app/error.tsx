"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

  return (
    <div className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center text-center">
      <h1 className="mb-4 font-heading text-6xl font-bold text-brand-red dark:text-brand-red-dark">
        Error
      </h1>
      <h2 className="mb-4 font-heading text-3xl font-bold text-brand-light-text dark:text-white">
        Something went wrong
      </h2>
      <p className="mb-8 font-body text-lg text-brand-light-text-secondary dark:text-brand-dark-gray">
        An unexpected error occurred. Please try again.
      </p>
      <div className="flex gap-4">
        <button
          onClick={reset}
          className="rounded-lg bg-brand-red px-6 py-3 font-body font-semibold text-white transition-colors hover:bg-brand-red-dark dark:bg-brand-red-dark dark:hover:bg-brand-red"
        >
          Try Again
        </button>
        <Link
          href="/"
          className="rounded-lg border-2 border-brand-light-border px-6 py-3 font-body font-semibold text-brand-light-text transition-colors hover:border-brand-red hover:text-brand-red dark:border-white/10 dark:text-white dark:hover:border-brand-red-dark dark:hover:text-brand-red-dark"
        >
          Go Home
        </Link>
      </div>
    </div>
  );
}
