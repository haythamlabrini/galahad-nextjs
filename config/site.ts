/**
 * Site-wide configuration and constants
 * Single source of truth for all site metadata, links, and content
 */

import { getBaseUrl } from "@/lib/env";

export interface NavLink {
  label: string;
  href: string;
}

export interface SocialLink {
  name: string;
  href: string;
  icon?: string;
}

export interface SiteConfig {
  name: string;
  title: string;
  description: string;
  tagline: string;
  bio: string;
  url: string;
  locale: string;
  github: {
    url: string;
    repo: string;
    owner: string;
  };
  links: {
    navigation: NavLink[];
    footer: NavLink[];
    social: SocialLink[];
  };
  author: {
    name: string;
    jobTitle: string;
  };
}

const baseUrl = getBaseUrl();

export const siteConfig: SiteConfig = {
  name: "Galahad Nextjs",
  title: "Galahad Nextjs - Modern Next.js 15 Starter Template",
  description:
    "Production-ready Next.js 15 starter template with React 19, TypeScript, Tailwind CSS, dark mode, and more. Start building faster with Galahad Nextjs.",
  tagline: "Build faster with Galahad Nextjs",
  bio: "A modern, production-ready Next.js starter template for developers who want to skip the boilerplate and start building.",
  url: baseUrl,
  locale: "en_US",

  // GitHub repository configuration (update with your repository details)
  github: {
    url: "https://github.com/yourusername/galahad-nextjs",
    repo: "galahad-nextjs",
    owner: "yourusername",
  },

  author: {
    name: "Your Name",
    jobTitle: "Your Title",
  },

  links: {
    // Main navigation links (header)
    navigation: [
      {
        label: "Home",
        href: "/",
      },
      {
        label: "Blog",
        href: "/blog",
      },
    ],

    // Footer quick links
    footer: [
      {
        label: "Home",
        href: "/",
      },
      {
        label: "Blog",
        href: "/blog",
      },
      {
        label: "RSS Feed",
        href: "/feed.xml",
      },
    ],

    // Social media links (update these with your own)
    social: [
      {
        name: "GitHub",
        href: "https://github.com/yourusername/galahad-nextjs",
      },
      {
        name: "LinkedIn",
        href: "https://linkedin.com/in/yourusername",
      },
      {
        name: "Twitter",
        href: "https://twitter.com/yourusername",
      },
    ],
  },
};
