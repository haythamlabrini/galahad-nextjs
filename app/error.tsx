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
      <h1 className="font-heading text-brand-purple dark:text-brand-purple-dark mb-4 text-6xl font-bold">
        Error
      </h1>
      <h2 className="font-heading text-brand-light-text mb-4 text-3xl font-bold dark:text-white">
        Something went wrong
      </h2>
      <p className="font-body text-brand-light-text-secondary dark:text-brand-dark-gray mb-8 text-lg">
        An unexpected error occurred. Please try again.
      </p>
      <div className="flex gap-4">
        <button
          onClick={reset}
          className="bg-brand-purple font-body hover:bg-brand-purple-dark dark:bg-brand-purple-dark dark:hover:bg-brand-purple rounded-lg px-6 py-3 font-semibold text-white transition-colors"
        >
          Try Again
        </button>
        <Link
          href="/"
          className="border-brand-light-border font-body text-brand-light-text hover:border-brand-purple hover:text-brand-purple dark:hover:border-brand-purple-dark dark:hover:text-brand-purple-dark rounded-lg border-2 px-6 py-3 font-semibold transition-colors dark:border-white/10 dark:text-white"
        >
          Go Home
        </Link>
      </div>
    </div>
  );
}
