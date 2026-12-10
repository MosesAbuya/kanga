import Link from "next/link";
import Image from "next/image";
import kcse from "@/../content/kcse.json";
import SiteFrame from "@/components/layout/SiteFrame";
import ScrollLineSegment from "@/components/motion/ScrollLineSegment";
import LocationMap from "@/components/sections/LocationMap";
import FaqList from "@/components/sections/FaqList";
import KangaDayPhotoEssay from "@/components/sections/KangaDayPhotoEssay";

type PageLink = {
  label: string;
  href: string;
  external?: boolean;
};

type PageSection = {
  heading: string;
  body?: string;
  items?: string[];
  links?: PageLink[];
};

type P1Page = {
  title: string;
  description: string;
  eyebrow: string;
  heading: string;
  intro: string;
  image: string;
  data?: string;
  showLocationMap?: boolean;
  showPhotoEssay?: boolean;
  sections: PageSection[];
  cta: PageLink;
};

export default function P1PageView({
  page,
  isHome = false,
}: {
  page: P1Page;
  isHome?: boolean;
}) {
  const imageBase = `/media/${page.image}/${page.image}-1440w`;

  return (
    <SiteFrame>
      <main id="main-content">
        <section
          className={`page-hero${isHome ? " page-hero-home" : " page-hero-inner"}`}
          data-scrollline-section
        >
          <ScrollLineSegment />
          <div className="page-hero-copy">
            <p className="eyebrow">{page.eyebrow}</p>
            <h1 className="display-xl">{page.heading}</h1>
            <p className="page-hero-intro">{page.intro}</p>
            {isHome && (
              <Link className="text-link" href="/admissions/how-to-join">
                How to join <span aria-hidden="true">→</span>
              </Link>
            )}
          </div>
          <Image
            className="page-hero-image"
            src={`${imageBase}.webp`}
            alt=""
            width={1440}
            height={960}
            priority={isHome}
            sizes="(max-width: 760px) 100vw, 55vw"
          />
          <span className="hero-image-caption" aria-hidden="true">Kanga High School</span>
        </section>

        {page.data === "kcse" && (
          <section className="content-section" data-scrollline-section>
            <ScrollLineSegment />
            <div className="content-heading">
              <p className="eyebrow">Results by year</p>
              <h2>Reported KCSE results</h2>
            </div>
            <div className="table-scroll">
              <table className="results-table">
                <thead>
                  <tr>
                    <th scope="col">Year</th>
                    <th scope="col">Candidates</th>
                    <th scope="col">Mean score</th>
                    <th scope="col">Mean grade</th>
                    <th scope="col">University transition</th>
                  </tr>
                </thead>
                <tbody>
                  {kcse.years.map((year) => (
                    <tr key={year.year}>
                      <th scope="row">{year.year}</th>
                      <td>{year.candidates ?? "—"}</td>
                      <td>{year.meanScore}</td>
                      <td>{year.meanGrade}</td>
                      <td>{year.universityTransitionRate}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="content-note">
              Some reported figures are approximate or incomplete. Please confirm
              them with the school before relying on them.
            </p>
          </section>
        )}

        {page.sections.map((section, index) => (
          <section
            id={section.heading.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}
            className={`content-section${index % 2 === 1 ? " content-section-paper" : ""}`}
            data-scrollline-section
            key={section.heading}
          >
            <ScrollLineSegment />
            <div className="content-heading">
              <p className="eyebrow">{String(index + 1).padStart(2, "0")}</p>
              <h2>{section.heading}</h2>
            </div>
            <div className="content-body">
              {section.body && <p>{section.body}</p>}
              {section.items && (
                <ol className={`editorial-list${page.data === "admissions-journey" ? " admissions-journey-list" : ""}`}>
                  {section.items.map((item) => <li key={item}>{item}</li>)}
                </ol>
              )}
              {section.links && (
                <ul className="link-list">
                  {section.links.map((link) => (
                    <li key={link.href}>
                      {link.external ? (
                        <a href={link.href} target="_blank" rel="noopener noreferrer">
                          {link.label} <span aria-hidden="true">↗</span>
                        </a>
                      ) : (
                        <Link href={link.href}>
                          {link.label} <span aria-hidden="true">→</span>
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        ))}

        {page.data === "faqs" && <FaqList />}
        {page.showPhotoEssay && <KangaDayPhotoEssay />}
        {page.showLocationMap && <LocationMap />}

        <section className="cta-section" data-theme="dark" data-scrollline-section>
          <ScrollLineSegment />
          <p className="eyebrow">Take the next step</p>
          <h2>Continue exploring Kanga</h2>
          <Link className="button-link" href={page.cta.href}>
            {page.cta.label} <span aria-hidden="true">→</span>
          </Link>
        </section>
      </main>
    </SiteFrame>
  );
}
