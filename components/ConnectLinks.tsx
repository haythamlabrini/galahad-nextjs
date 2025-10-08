/**
 * ConnectLinks
 * Renders the social connection links list. Sources hrefs from `config/site.ts` constants.
 */

import { siteConfig } from "@/config/site";

export default function ConnectLinks() {
  const socialLinks = siteConfig.links.social;

  return (
    <section>
      <h2 className="text-brand-light-text dark:text-brand-white mb-4 text-xl font-semibold sm:text-2xl">
        🔗 Connect
      </h2>
      <ul className="list-none space-y-2 pl-0 sm:space-y-3">
        {socialLinks.map((link) => (
          <li
            key={link.name}
            className="text-brand-light-text-secondary before:text-brand-light-text-secondary dark:before:text-brand-dark-gray relative pl-5 text-base leading-relaxed before:absolute before:left-0 before:content-['•'] sm:pl-6 sm:text-lg dark:text-white/75"
          >
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-purple focus:ring-brand-purple dark:focus:ring-offset-brand-black rounded font-medium no-underline transition-colors hover:text-red-600 hover:underline focus:ring-2 focus:ring-offset-2 focus:ring-offset-white focus:outline-none dark:hover:text-red-400"
            >
              {link.name}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
