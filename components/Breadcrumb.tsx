import Link from "next/link";

interface BreadcrumbItem {
  name: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export default function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6 sm:mb-8">
      <ol className="flex flex-wrap items-center gap-2 text-sm text-brand-light-text-secondary dark:text-brand-dark-gray">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;

          return (
            <li key={item.name} className="flex items-center gap-2">
              {!isLast && item.href ? (
                <>
                  <Link
                    href={item.href}
                    className="rounded px-1 underline-offset-2 transition-colors hover:text-brand-red hover:underline focus:outline-none focus:ring-2 focus:ring-brand-red focus:ring-offset-2 focus:ring-offset-white dark:hover:text-brand-red dark:focus:ring-offset-brand-black"
                  >
                    {item.name}
                  </Link>
                  <span
                    className="text-brand-light-text-secondary/40 dark:text-brand-dark-gray/40"
                    aria-hidden="true"
                  >
                    /
                  </span>
                </>
              ) : (
                <span
                  className={isLast ? "font-medium text-brand-red" : ""}
                  aria-current={isLast ? "page" : undefined}
                >
                  {item.name}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
