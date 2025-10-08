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
      <ol className="text-brand-light-text-secondary dark:text-brand-dark-gray flex flex-wrap items-center gap-2 text-sm">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;

          return (
            <li key={item.name} className="flex items-center gap-2">
              {!isLast && item.href ? (
                <>
                  <Link
                    href={item.href}
                    className="hover:text-brand-purple focus:ring-brand-purple dark:hover:text-brand-purple dark:focus:ring-offset-brand-black rounded px-1 underline-offset-2 transition-colors hover:underline focus:ring-2 focus:ring-offset-2 focus:ring-offset-white focus:outline-none"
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
                  className={isLast ? "text-brand-purple font-medium" : ""}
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
