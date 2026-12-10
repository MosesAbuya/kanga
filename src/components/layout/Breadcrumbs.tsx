/**
 * Breadcrumbs - Plain text trail with slashes on inner pages.
 * Emits BreadcrumbList JSON-LD.
 *
 * Usage: <Breadcrumbs items={[{ label: "Home", href: "/" }]} current="About" />
 */
export interface BreadcrumbItem {
  label: string;
  /** Optional href - if omitted, item is not a link */
  href?: string;
}

export interface BreadcrumbsProps {
  /** Breadcrumb trail items */
  items: BreadcrumbItem[];
  /** Current page label (last item or separate) */
  current?: string;
  /** Base URL for relative links (defaults to process.env.NEXT_PUBLIC_SITE_URL) */
  baseUrl?: string;
}

export function Breadcrumbs({ items, current, baseUrl }: BreadcrumbsProps) {
  const url = baseUrl || process.env.NEXT_PUBLIC_SITE_URL || "https://kanga.ac.ke";

  return (
    <nav aria-label="Breadcrumb navigation" style={{ margin: "1.5rem 0" }}>
      <ol style={{ listStyle: "none", padding: 0, margin: 0 }}>
        {items.map((item, index) => {
          if (item.href) {
            return (
              <li
                key={index}
                style={{
                  display: "inline",
                  marginRight: "0.5rem",
                  fontSize: "var(--text-body)",
                  color: "var(--color-ink-muted)",
                }}
              >
                <a
                  href={`${url}${item.href}`}
                  style={{ color: "var(--color-ink)", textDecoration: "none" }}
                >
                  {item.label}
                </a>
                {index < items.length - 1 ? " / " : ""}
              </li>
            );
          }
          return null;
        })}

        {/* Divider between items */}
        {items.slice(1).map((_, index) => (
          <li
            key={index}
            style={{
              display: "inline",
              marginRight: "0.3rem",
              fontSize: "var(--text-body)",
              color: "var(--color-ink-muted)",
            }}
          >
            /
          </li>
        ))}

        {/* Current page */}
        {current ? (
          <li
            key="current"
            style={{
              display: "inline",
              fontSize: "var(--text-body)",
              color: "var(--color-ink)",
              fontWeight: 500,
            }}
          >
            {current}
          </li>
        ) : null}
      </ol>

      {/* BreadcrumbList JSON-LD */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": items.map((item, index) => ({
            "@type": "ListItem",
            "position": index + 1,
            "name": item.label,
            "item": item.href
              ? `${url}${item.href}`
              : undefined,
          })),
          ...(current
            ? {
                "itemListElement": [
                  ...items.map((item, index) => ({
                    "@type": "ListItem",
                    "position": index + 1,
                    "name": item.label,
                    "item": item.href
                      ? `${url}${item.href}`
                      : undefined,
                  })),
                  {
                    "@type": "ListItem",
                    "position": items.length + 1,
                    "name": current,
                  },
                ],
              }
            : {}),
        })}</script>
    </nav>
  );
}