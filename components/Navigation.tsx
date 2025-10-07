"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeToggle from "./ThemeToggle";
import { siteConfig } from "@/config/site";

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
        className="font-heading text-xl font-extrabold tracking-tight text-brand-light-text transition-colors hover:text-brand-purple dark:text-brand-white sm:text-2xl"
      >
        {siteConfig.name}
      </Link>
      <div className="flex items-center gap-4 sm:gap-6">
        <Link
          href="/"
          className={`relative text-sm font-medium transition-colors sm:text-base ${
            isActive("/")
              ? "text-brand-purple dark:text-brand-purple"
              : "text-brand-light-text-secondary hover:text-brand-purple dark:text-brand-dark-gray"
          }`}
        >
          Home
          {isActive("/") && (
            <span className="absolute -bottom-1 left-0 right-0 h-0.5 rounded-full bg-brand-purple" />
          )}
        </Link>
        <Link
          href="/blog"
          className={`relative text-sm font-medium transition-colors sm:text-base ${
            isActive("/blog")
              ? "text-brand-purple dark:text-brand-purple"
              : "text-brand-light-text-secondary hover:text-brand-purple dark:text-brand-dark-gray"
          }`}
        >
          Blog
          {isActive("/blog") && (
            <span className="absolute -bottom-1 left-0 right-0 h-0.5 rounded-full bg-brand-purple" />
          )}
        </Link>
        <ThemeToggle />
      </div>
    </nav>
  );
}
