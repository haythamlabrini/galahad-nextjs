import Link from "next/link";
import Newsletter from "@/components/Newsletter";
import ExternalLinkIcon from "@/components/icons/ExternalLinkIcon";
import { siteConfig } from "@/config/site";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-brand-light-border bg-brand-light-gray/30 px-4 py-8 dark:border-brand-charcoal/20 dark:bg-brand-charcoal/10 sm:px-6 sm:py-12 md:px-8 lg:px-12 xl:px-16">
      <div className="mx-auto max-w-7xl">
        {/* Newsletter Signup */}
        <div className="mb-12">
          <Newsletter />
        </div>

        <div className="mb-8 grid grid-cols-1 gap-8 sm:grid-cols-3">
          {/* Brand Column */}
          <div>
            <Link
              href="/"
              className="mb-3 inline-block font-heading text-xl font-extrabold tracking-tight text-brand-light-text transition-colors hover:text-brand-purple dark:text-brand-white"
            >
              {siteConfig.name}
            </Link>
            <p className="text-sm leading-relaxed text-brand-light-text-secondary dark:text-brand-dark-gray">
              {siteConfig.bio}
            </p>
          </div>

          {/* Quick Links Column */}
          <div>
            <h3 className="mb-3 font-heading text-sm font-semibold uppercase tracking-wide text-brand-light-text dark:text-brand-white">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm">
              {siteConfig.links.footer.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-brand-light-text-secondary transition-colors hover:text-brand-purple hover:underline dark:text-brand-dark-gray"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect Column */}
          <div>
            <h3 className="mb-3 font-heading text-sm font-semibold uppercase tracking-wide text-brand-light-text dark:text-brand-white">
              Connect
            </h3>
            <ul className="space-y-2 text-sm">
              {siteConfig.links.social.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-brand-light-text-secondary transition-colors hover:text-brand-purple hover:underline dark:text-brand-dark-gray"
                  >
                    {link.name}
                    <ExternalLinkIcon />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-brand-light-border pt-6 text-center dark:border-white/10">
          <p className="text-sm text-brand-light-text-secondary dark:text-brand-dark-gray">
            &copy; {currentYear} {siteConfig.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
