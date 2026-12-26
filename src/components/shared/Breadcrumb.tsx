import Link from "next/link";
import { breadcrumbJsonLd, pageUrl } from "@/lib/seo";

export type BreadcrumbItem = {
  label: string;
  href: string;
};

type BreadcrumbProps = {
  items: BreadcrumbItem[];
  /** Light variant for dark hero backgrounds. Defaults to dark. */
  variant?: "light" | "dark";
};

/**
 * Renders visible breadcrumb navigation + BreadcrumbList JSON-LD schema.
 * Always prepends Home as the first item.
 */
export function Breadcrumb({ items, variant = "dark" }: BreadcrumbProps) {
  const allItems = [{ label: "Home", href: "/" }, ...items];

  const schema = breadcrumbJsonLd(
    allItems.map((item) => ({
      name: item.label,
      url: pageUrl(item.href),
    })),
  );

  const textBase =
    variant === "light"
      ? "text-white/70 hover:text-white"
      : "text-muted hover:text-primary";
  const separatorColor =
    variant === "light" ? "text-white/40" : "text-primary/30";
  const currentColor =
    variant === "light" ? "text-white/90" : "text-primary";

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-x-1 gap-y-1 text-xs font-medium">
          {allItems.map((item, index) => {
            const isLast = index === allItems.length - 1;
            return (
              <li key={item.href} className="flex items-center gap-1">
                {isLast ? (
                  <span aria-current="page" className={currentColor}>
                    {item.label}
                  </span>
                ) : (
                  <>
                    <Link
                      href={item.href}
                      className={`transition-colors ${textBase}`}
                    >
                      <span>{item.label}</span>
                    </Link>
                    <span className={separatorColor} aria-hidden="true">
                      /
                    </span>
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
