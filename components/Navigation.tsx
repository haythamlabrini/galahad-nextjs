"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeToggle from "./ThemeToggle";

export default function Navigation() {
  const pathname = usePathname();

  const isActive = (path: string) => {
    if (path === "/") {
      return pathname === "/";
    }
    return pathname.startsWith(path);
  };

  return (
    <nav className="mx-auto flex max-w-7xl items-center justify-between">
      <Link
        href="/"
        className="font-heading text-xl font-extrabold tracking-tight text-brand-light-text transition-colors hover:text-brand-red dark:text-brand-white sm:text-2xl"
      >
        Haytham
      </Link>
      <div className="flex items-center gap-4 sm:gap-6">
        <Link
          href="/"
          className={`relative text-sm font-medium transition-colors sm:text-base ${
            isActive("/")
              ? "text-brand-red dark:text-brand-red"
              : "text-brand-light-text-secondary hover:text-brand-red dark:text-brand-dark-gray"
          }`}
        >
          Home
          {isActive("/") && (
            <span className="absolute -bottom-1 left-0 right-0 h-0.5 rounded-full bg-brand-red" />
          )}
        </Link>
        <Link
          href="/blog"
          className={`relative text-sm font-medium transition-colors sm:text-base ${
            isActive("/blog")
              ? "text-brand-red dark:text-brand-red"
              : "text-brand-light-text-secondary hover:text-brand-red dark:text-brand-dark-gray"
          }`}
        >
          Blog
          {isActive("/blog") && (
            <span className="absolute -bottom-1 left-0 right-0 h-0.5 rounded-full bg-brand-red" />
          )}
        </Link>
        <ThemeToggle />
      </div>
    </nav>
  );
}
