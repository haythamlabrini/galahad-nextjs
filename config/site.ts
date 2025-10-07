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
  name: "Haytham",
  title: "Haytham | Bold presence. Clear mind.",
  description:
    "Bold presence. Clear mind. Authentic impact. A personal blog on web development, JavaScript, and modern frameworks.",
  tagline: "Bold presence. Clear mind.",
  bio: "Full-stack engineer and engineering manager building scalable systems.",
  url: baseUrl,
  locale: "en_US",

  author: {
    name: "Haytham",
    jobTitle: "Full-stack Engineer & Engineering Manager",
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

    // Social media links
    social: [
      {
        name: "GitHub",
        href: "https://github.com/haytham",
      },
      {
        name: "LinkedIn",
        href: "https://linkedin.com/in/haytham",
      },
      {
        name: "Twitter",
        href: "https://twitter.com/haytham",
      },
    ],
  },
};
