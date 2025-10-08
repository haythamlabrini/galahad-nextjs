import Link from "next/link";
import Newsletter from "@/components/Newsletter";
import ExternalLinkIcon from "@/components/icons/ExternalLinkIcon";
import { siteConfig } from "@/config/site";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-brand-light-border bg-brand-light-gray/30 dark:border-brand-charcoal/20 dark:bg-brand-charcoal/10 border-t px-4 py-8 sm:px-6 sm:py-12 md:px-8 lg:px-12 xl:px-16">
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
              className="font-heading text-brand-light-text hover:text-brand-purple dark:text-brand-white mb-3 inline-block text-xl font-extrabold tracking-tight transition-colors"
            >
              {siteConfig.name}
            </Link>
            <p className="text-brand-light-text-secondary dark:text-brand-dark-gray text-sm leading-relaxed">
              {siteConfig.bio}
            </p>
          </div>

          {/* Quick Links Column */}
          <div>
            <h3 className="font-heading text-brand-light-text dark:text-brand-white mb-3 text-sm font-semibold tracking-wide uppercase">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm">
              {siteConfig.links.footer.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-brand-light-text-secondary hover:text-brand-purple dark:text-brand-dark-gray transition-colors hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect Column */}
          <div>
            <h3 className="font-heading text-brand-light-text dark:text-brand-white mb-3 text-sm font-semibold tracking-wide uppercase">
              Connect
            </h3>
            <ul className="space-y-2 text-sm">
              {siteConfig.links.social.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brand-light-text-secondary hover:text-brand-purple dark:text-brand-dark-gray inline-flex items-center gap-1 transition-colors hover:underline"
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
        <div className="border-brand-light-border border-t pt-6 text-center dark:border-white/10">
          <p className="text-brand-light-text-secondary dark:text-brand-dark-gray text-sm">
            &copy; {currentYear} {siteConfig.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
