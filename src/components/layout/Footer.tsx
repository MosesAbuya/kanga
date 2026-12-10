"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import site from "@/../content/site.json";
import { Logo } from "@/components/layout/Logo";
import ScrollLineSegment from "@/components/motion/ScrollLineSegment";

const subscribeToYear = () => () => {};
const getYearSnapshot = () => new Date().getFullYear();
const getServerYearSnapshot = () => 2026;

const links = [
  { label: "About", href: "/about" },
  { label: "Academics", href: "/academics" },
  { label: "Admissions", href: "/admissions" },
  { label: "Student Life", href: "/student-life" },
  { label: "Campus", href: "/campus" },
  { label: "Alumni", href: "/alumni" },
  { label: "Contact", href: "/contact" },
  { label: "FAQs", href: "/admissions/faqs" },
  { label: "Search", href: "/search" },
];

export default function Footer() {
  const year = useSyncExternalStore(
    subscribeToYear,
    getYearSnapshot,
    getServerYearSnapshot,
  );

  return (
    <footer className="site-footer" data-scrollline-section>
      <ScrollLineSegment />
      <div className="footer-feature">
        <div className="footer-feature-top">
          <Logo className="footer-brand" />
          <p className="eyebrow">South Kamagambo · Rongo</p>
        </div>
        <p className="footer-motto">{site.motto}</p>
        <p className="footer-feature-line">
          Rooted in Rongo.
          <br />
          Ready for what comes next.
        </p>
        <Link className="footer-cta" href="/admissions">
          Explore Kanga <span aria-hidden="true">↗</span>
        </Link>
      </div>

      <div className="footer-information">
        <address className="footer-contact">
          <p className="eyebrow">Visit or contact</p>
          <p>{site.address}</p>
          <a
            href={site.location.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Get directions <span aria-hidden="true">↗</span>
          </a>
          <p>{site.poBox}</p>
          <p className="footer-phone-list">
            {site.phones.map((phone) => (
              <a href={`tel:${phone.replace(/[^+\d]/g, "")}`} key={phone}>
                {phone}
              </a>
            ))}
          </p>
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </address>
        <nav className="footer-nav" aria-label="Explore Kanga">
          <p className="eyebrow">Explore</p>
          {links.map((link) => (
            <Link href={link.href} key={link.href}>{link.label}</Link>
          ))}
          <a href={site.koba.url} target="_blank" rel="noopener noreferrer">
            Kanga Old Boys Association <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </div>

      <div className="footer-bottom">
        <p>© {year} Kanga Senior School (historically Kanga High School)</p>
        <p>{site.motto}</p>
        <a href="#top">Back to top <span aria-hidden="true">↑</span></a>
      </div>
    </footer>
  );
}
