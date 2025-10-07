"use client";

import { useState } from "react";

interface CodeBlockProps {
  code: string;
  language?: string;
}

export default function CodeBlock({ code, language }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy code:", err);
    }
  };

  return (
    <div className="group relative">
      {/* Language indicator */}
      {language && (
        <div className="absolute left-0 top-0 rounded-br-lg rounded-tl-lg bg-brand-purple/90 px-3 py-1 text-xs font-semibold uppercase text-white">
          {language}
        </div>
      )}

      {/* Copy button */}
      <button
        onClick={handleCopy}
        className="absolute right-2 top-2 rounded-lg border border-brand-light-border bg-brand-light-gray p-2 opacity-0 transition-opacity duration-200 hover:bg-gray-200 focus:opacity-100 focus:outline-none focus:ring-2 focus:ring-brand-purple group-hover:opacity-100 dark:border-white/10 dark:bg-brand-charcoal dark:hover:bg-brand-charcoal/80"
        aria-label="Copy code to clipboard"
        title="Copy code"
      >
        {copied ? (
          <svg
            className="h-5 w-5 text-green-600 dark:text-green-400"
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
        ) : (
          <svg
            className="h-5 w-5 text-brand-light-text dark:text-brand-dark-gray"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
            />
          </svg>
        )}
      </button>

      {/* Code content */}
      <pre className="hljs overflow-x-auto">
        <code>{code}</code>
      </pre>
    </div>
  );
}
