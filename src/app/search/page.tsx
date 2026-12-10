import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import pages from "@/../content/p1-pages.json";
import faqs from "@/../content/faqs.json";
import SiteFrame from "@/components/layout/SiteFrame";
import ScrollLineSegment from "@/components/motion/ScrollLineSegment";

export const metadata: Metadata = {
  title: "Search",
  description: "Search Kanga Senior School pages and frequently asked questions.",
};

function getPageSearchText(page: (typeof pages)[keyof typeof pages]) {
  const sectionText = page.sections.map((section) => {
    const parts = [section.heading];
    if ("body" in section) parts.push(section.body ?? "");
    if ("items" in section) parts.push(...(section.items ?? []));
    if ("links" in section) {
      parts.push(...(section.links ?? []).map((link) => link.label));
    }
    return parts.join(" ");
  });

  return [
    page.title,
    page.description,
    page.eyebrow,
    page.heading,
    page.intro,
    ...sectionText,
  ].join(" ");
}

type SearchParams = { q?: string | string[] };

type SearchResult = {
  type: "Page" | "FAQ";
  title: string;
  href: string;
  description: string;
  searchableText: string;
};

function SearchContentView({
  query,
  results,
}: {
  query: string;
  results: SearchResult[];
}) {
  const normalizedQuery = query.trim().toLocaleLowerCase();

  return (
    <section className="search-page" data-scrollline-section>
      <ScrollLineSegment />
      <div className="search-page-heading">
        <p className="eyebrow">Explore Kanga</p>
        <h1>Search the site</h1>
        <p>Find information across school pages and frequently asked questions.</p>
      </div>
      <form className="site-search-form" action="/search" method="get" role="search">
        <label htmlFor="site-search-query">Search Kanga</label>
        <div className="site-search-controls">
          <input
            id="site-search-query"
            name="q"
            type="search"
            defaultValue={query}
            placeholder="Try admissions, fees or campus"
          />
          <button type="submit">Search</button>
        </div>
      </form>
      {normalizedQuery ? (
        <div className="search-results">
          <p className="eyebrow" aria-live="polite">
            {results.length} {results.length === 1 ? "result" : "results"} for “{query.trim()}”
          </p>
          {results.length ? (
            <ul>
              {results.map((result) => (
                <li key={`${result.type}-${result.href}`}>
                  <Link href={result.href}>
                    <span className="search-result-type">{result.type}</span>
                    <strong>{result.title}</strong>
                    <span>{result.description}</span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p>No matching pages or FAQs. Try another search term or browse the <Link href="/admissions/faqs">FAQs</Link>.</p>
          )}
        </div>
      ) : (
        <div className="search-suggestions">
          <p className="eyebrow">Popular destinations</p>
          <Link href="/admissions">Admissions</Link>
          <Link href="/admissions/fees-requirements">Fees and requirements</Link>
          <Link href="/campus">Campus and directions</Link>
          <Link href="/admissions/faqs">FAQs</Link>
        </div>
      )}
    </section>
  );
}

async function SearchContent({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const query = (Array.isArray(params.q) ? params.q[0] : params.q) ?? "";
  const normalizedQuery = query.trim().toLocaleLowerCase();
  const pageResults: SearchResult[] = Object.entries(pages)
    .filter(([href]) => href !== "/")
    .map(([href, page]) => ({
      type: "Page",
      title: page.title,
      href,
      description: page.description,
      searchableText: getPageSearchText(page),
    }));
  const faqResults: SearchResult[] = faqs.faqs.map((faq, index) => ({
    type: "FAQ",
    title: faq.question,
    href: `/admissions/faqs#faq-${index + 1}`,
    description: faq.answer,
    searchableText: `${faq.category} ${faq.question} ${faq.answer}`,
  }));
  const results = normalizedQuery
    ? [...pageResults, ...faqResults]
        .filter((result) => result.searchableText.toLocaleLowerCase().includes(normalizedQuery))
        .sort((a, b) => {
          const aTitleMatch = a.title.toLocaleLowerCase().includes(normalizedQuery);
          const bTitleMatch = b.title.toLocaleLowerCase().includes(normalizedQuery);
          return Number(bTitleMatch) - Number(aTitleMatch);
        })
        .slice(0, 20)
    : [];

  return (
    <SearchContentView query={query} results={results} />
  );
}

export default function SearchPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  return (
    <SiteFrame>
      <main id="main-content">
        <Suspense fallback={<SearchContentView query="" results={[]} />}>
          <SearchContent searchParams={searchParams} />
        </Suspense>
      </main>
    </SiteFrame>
  );
}
