"use client";

import { useState, type FormEvent } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");

    // Simulate API call - Replace with actual newsletter service integration
    // Examples: Mailchimp, ConvertKit, Buttondown, etc.
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setStatus("success");
      setMessage("Thanks for subscribing! Check your email to confirm.");
      setEmail("");
    } catch {
      setStatus("error");
      setMessage("Oops! Something went wrong. Please try again.");
    }
  };

  return (
    <div className="border-brand-light-border bg-brand-light-gray/50 dark:bg-brand-charcoal/20 rounded-lg border p-6 sm:p-8 dark:border-white/10">
      <div className="mx-auto max-w-md text-center">
        <h3 className="font-heading text-brand-light-text dark:text-brand-white mb-3 text-xl font-bold sm:text-2xl">
          Subscribe to my newsletter
        </h3>
        <p className="text-brand-light-text-secondary dark:text-brand-dark-gray mb-6 text-sm sm:text-base">
          Get notified when I publish new posts. No spam, unsubscribe anytime.
        </p>

        {status === "success" ? (
          <div className="flex items-center justify-center gap-2 rounded-lg bg-green-50 p-4 text-green-600 dark:bg-green-900/20 dark:text-green-400">
            <svg
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
            <span className="text-sm font-medium">{message}</span>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-3 sm:flex-row"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              required
              disabled={status === "loading"}
              aria-describedby={
                status === "error" ? "newsletter-error" : undefined
              }
              aria-invalid={status === "error"}
              className="border-brand-light-border text-brand-light-text placeholder-brand-light-text-secondary/60 focus:ring-brand-purple dark:bg-brand-charcoal/50 dark:text-brand-white dark:placeholder-brand-dark-gray/60 flex-1 rounded-lg border bg-white px-4 py-3 text-base focus:border-transparent focus:ring-2 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50 dark:border-white/10"
              aria-label="Email address"
            />
            <button
              type="submit"
              disabled={status === "loading"}
              className="bg-brand-purple hover:bg-brand-purple-dark focus:ring-brand-purple dark:bg-brand-purple-dark dark:hover:bg-brand-purple dark:focus:ring-offset-brand-charcoal/20 min-h-[44px] rounded-lg px-6 py-3 font-semibold whitespace-nowrap text-white shadow-lg transition-all hover:scale-105 hover:shadow-xl focus:ring-2 focus:ring-offset-2 focus:ring-offset-white focus:outline-none disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100"
            >
              {status === "loading" ? (
                <span className="inline-flex items-center gap-2">
                  <svg
                    className="h-4 w-4 animate-spin"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  Subscribing...
                </span>
              ) : (
                "Subscribe"
              )}
            </button>
          </form>
        )}

        {status === "error" && (
          <div
            id="newsletter-error"
            role="alert"
            aria-live="polite"
            className="mt-3 flex items-center justify-center gap-2 text-sm text-red-600 dark:text-red-400"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span>{message}</span>
          </div>
        )}
      </div>
    </div>
  );
}
