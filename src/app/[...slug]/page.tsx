import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import pages from "@/../content/p1-pages.json";
import P1PageView from "@/components/layout/P1PageView";
import SiteFrame from "@/components/layout/SiteFrame";

type RouteParams = { slug: string[] };

function getPage(slug: string[]) {
  return pages[`/${slug.join("/")}` as keyof typeof pages];
}

export function generateStaticParams(): RouteParams[] {
  return Object.keys(pages)
    .filter((route) => route !== "/")
    .map((route) => ({ slug: route.slice(1).split("/") }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<RouteParams>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = getPage(slug);
  if (!page) return {};

  return {
    title: page.title,
    description: page.description,
    openGraph: {
      title: page.title,
      description: page.description,
      type: "website",
    },
  };
}

async function P1PageContent({
  params,
}: {
  params: Promise<RouteParams>;
}) {
  const { slug } = await params;
  const page = getPage(slug);
  if (!page) notFound();

  return <P1PageView page={page} />;
}

function P1PageFallback() {
  return (
    <SiteFrame>
      <main id="main-content" aria-busy="true">
        <section className="page-hero page-hero-inner" aria-label="Loading page">
          <div className="page-hero-copy">
            <p className="eyebrow">Kanga Senior School</p>
            <h1 className="display-xl">Loading page</h1>
          </div>
        </section>
      </main>
    </SiteFrame>
  );
}

export default function P1Route({
  params,
}: {
  params: Promise<RouteParams>;
}) {
  return (
    <Suspense fallback={<P1PageFallback />}>
      <P1PageContent params={params} />
    </Suspense>
  );
}
