/**
 * ConnectLinks
 * Renders the social connection links list. Sources hrefs from `config/site.ts` constants.
 */

import { siteConfig } from "@/config/site";

export default function ConnectLinks() {
  const socialLinks = siteConfig.links.social;

  return (
    <section>
      <h2 className="mb-4 text-xl font-semibold text-brand-light-text dark:text-brand-white sm:text-2xl">
        🔗 Connect
      </h2>
      <ul className="list-none space-y-2 pl-0 sm:space-y-3">
        {socialLinks.map((link) => (
          <li
            key={link.name}
            className="relative pl-5 text-base leading-relaxed text-brand-light-text-secondary before:absolute before:left-0 before:text-brand-light-text-secondary before:content-['•'] dark:text-white/75 dark:before:text-brand-dark-gray sm:pl-6 sm:text-lg"
          >
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded font-medium text-brand-purple no-underline transition-colors hover:text-red-600 hover:underline focus:outline-none focus:ring-2 focus:ring-brand-purple focus:ring-offset-2 focus:ring-offset-white dark:hover:text-red-400 dark:focus:ring-offset-brand-black"
            >
              {link.name}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
