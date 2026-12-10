/**
 * content.ts - Content loaders and typed data access for Kanga High School site.
 *
 * All data originates from the school information document provided by the owner.
 * Uncertain values are flagged with `verify: true` and listed in docs/VERIFY-LIST.md.
 * Run `npm run content:verify` after changing those values to refresh the list.
 * This module is designed so a headless CMS (Sanity, Payload, Strapi) can be swapped
 * in later without touching page components — just replace the loader functions.
 */
import schoolData from "../../content/site.json";
import timelineData from "../../content/timeline.json";
import kcseData from "../../content/kcse.json";
import departmentsData from "../../content/departments.json";
import faqsData from "../../content/faqs.json";

// ---------------------------------------------------------------------------
// Core site facts (from site.json + school info document)
// ---------------------------------------------------------------------------

export interface SchoolIdentifiers {
  knecCode: string; // e.g. 44700006
  uic: string; // Unique Institutional Code
  founded: number; // e.g. 1985
  nationalStatusYear: number; // e.g. 2012
  cbeTransition: number; // e.g. 2026
}

export interface SchoolInfo {
  name: string; // "Kanga High School"
  shortName: string; // "Kanga"
  officialName: string; // "Kanga Senior School"; Cluster 1 is its classification
  motto: string; // "Excellence and Faithful Service"
  vision: string; // "To be an icon of excellence"
  mission: string;
  values: string[];
  address: string; // "Kisii-Migori Highway, South Kamagambo, Rongo"
  poBox: string; // "P.O. Box 4 – 40404, Rongo, Kenya"
  phones: string[]; // ["0713 433 891", "059-44032", "059-42055"]
  email: string; // "kanganationalschool@gmail.com"
  officeHours: string; // Listed with a 4:30 PM / 5:00 PM closing-time discrepancy
  socials: { label: string; href: string }[];
  koba: {
    url: string; // "https://koba.co.ke/"
    email: string; // "info@koba.co.ke" (configurable)
    tagline: string; // "One Brotherhood. One Legacy. Lifelong Impact."
  };
  identifiers: SchoolIdentifiers;
  verify: {
    annualFee: boolean;
    principal: boolean;
    kcse2024: boolean;
    enrolment: boolean;
    nameUsage: boolean;
    contactDetails: boolean;
    officeHoursExact: boolean;
    choirPublic: boolean;
  };
}

// Defaults when school info document not yet loaded
export const defaultSchoolInfo: SchoolInfo = {
  name: "Kanga High School",
  shortName: "Kanga",
  officialName: "Kanga Senior School",
  motto: "Excellence and Faithful Service",
  vision: "To be an icon of excellence",
  mission:
    "To provide holistic, high-discipline secondary education that nurtures intellectual distinction, moral integrity, leadership, and lifelong service to society.",
  values: [],
  address: "Kisii-Migori Highway, South Kamagambo, Rongo",
  poBox: "P.O. Box 4 – 40404, Rongo, Kenya",
  phones: ["0713 433 891", "059-44032", "059-42055"],
  email: "kanganationalschool@gmail.com",
  officeHours: "Monday to Friday, 8:00 AM to 4:30 PM / 5:00 PM (confirm exact closing time)",
  socials: [
    { label: "KOBA Website", href: "https://koba.co.ke/" },
  ],
  koba: {
    url: "https://koba.co.ke/",
    email: "info@koba.co.ke",
    tagline: "One Brotherhood. One Legacy. Lifelong Impact.",
  },
  identifiers: {
    knecCode: "44700006",
    uic: "9KQC",
    founded: 1985,
    nationalStatusYear: 2012,
    cbeTransition: 2026,
  },
  verify: {
    annualFee: true,
    principal: true,
    kcse2024: true,
    enrolment: true,
    nameUsage: true,
    contactDetails: true,
    officeHoursExact: true,
    choirPublic: true,
  },
};

// ---------------------------------------------------------------------------
// Timeline collection
// ---------------------------------------------------------------------------

export interface TimelineEntry {
  year: string | number;
  title: string;
  body: string;
  image?: string; // slug of associated media
  verify?: boolean;
}

export interface TimelineCollection {
  entries: TimelineEntry[];
}

// ---------------------------------------------------------------------------
// KCSE results collection
// ---------------------------------------------------------------------------

export interface KcseYearResult {
  year: number;
  candidates: number | null;
  meanScore: string; // e.g. "9.40 to 9.43" — may have verify:true flag
  meanGrade: string;
  universityTransitionRate: string; // e.g. "96.6% to 98% (480/497 direct entry)"
  highlights: string | string[];
  verify: boolean; // true when value came from approximation/range in document
}

export interface KcseCollection {
  years: KcseYearResult[];
}

// ---------------------------------------------------------------------------
// Departments collection
// ---------------------------------------------------------------------------

export interface Department {
  slug: string;
  name: string;
  summary: string;
  subjects: string[];
  head?: string;
  image?: string; // media slug
}

export interface DepartmentsCollection {
  departments: Department[];
}

// ---------------------------------------------------------------------------
// FAQs collection
// ---------------------------------------------------------------------------

export interface Faq {
  question: string;
  answer: string;
  group?: string; // e.g. "admissions", "boarding", "fees"
}

export interface FaqsCollection {
  faqs: Faq[];
}

// ---------------------------------------------------------------------------
// Galleries collection
// ---------------------------------------------------------------------------

export interface GalleryAlbum {
  album: string;
  images: {
    file: string; // original filename
    alt: string;
    caption?: string;
  }[];
  videos?: {
    provider: "youtube" | "vimeo" | "local";
    id: string;
    title: string;
    poster?: string;
  }[];
}

export interface GalleriesCollection {
  albums: GalleryAlbum[];
}

// ---------------------------------------------------------------------------
// People collection
// ---------------------------------------------------------------------------

export interface Person {
  name: string;
  role: string;
  group: "leadership" | "bom" | "staff";
  photo?: string; // media slug
  bio: string;
}

export interface PeopleCollection {
  people: Person[];
}

// ---------------------------------------------------------------------------
// Alumni collection
// ---------------------------------------------------------------------------

export interface AlumniEntry {
  name: string;
  classYear: string;
  profession: string;
  photo?: string; // media slug
  summary: string;
  permissionConfirmed: boolean; // whether owner confirmed public feature
}

export interface AlumniCollection {
  alumni: AlumniEntry[];
}

// ---------------------------------------------------------------------------
// News collection
// ---------------------------------------------------------------------------

export interface NewsArticle {
  slug: string;
  title: string;
  date: string; // "8 December 2026" format (Africa/Nairobi)
  category: string;
  excerpt: string;
  coverImage?: string; // media slug
  body: string;
  featured: boolean;
}

export interface NewsCollection {
  articles: NewsArticle[];
}

// ---------------------------------------------------------------------------
// Events collection
// ---------------------------------------------------------------------------

export interface Event {
  slug: string;
  title: string;
  startDate: string; // "8 December 2026" format
  endDate?: string;
  venue: string;
  category:
    | "open-day"
    | "academic"
    | "alumni"
    | "sports"
    | "culture";
  summary: string;
  body: string;
  registrationLink?: string;
  coverImage?: string; // media slug
}

export interface EventsCollection {
  events: Event[];
}

// ---------------------------------------------------------------------------
// Tenders collection
// ---------------------------------------------------------------------------

export interface TenderDocument {
  label: string;
  file: string; // original filename or slug
  size: string; // e.g. "1.2 MB"
}

export interface Tender {
  slug: string;
  reference: string;
  title: string;
  category: "goods" | "works" | "services";
  publishDate: string;
  closingDate: string;
  status: "open" | "closed" | "awarded";
  summary: string;
  documents: TenderDocument[];
  contact: string;
}

export interface TendersCollection {
  tenders: Tender[];
}

// ---------------------------------------------------------------------------
// Vacancies collection
// ---------------------------------------------------------------------------

export interface Vacancy {
  slug: string;
  title: string;
  department: string;
  type: "full-time" | "part-time" | "contract";
  closingDate: string;
  description: string;
  requirements: string[];
}

export interface VacanciesCollection {
  vacancies: Vacancy[];
}

// ---------------------------------------------------------------------------
// Loaders — read from content files (or CMS later)
// ---------------------------------------------------------------------------

/**
 * Returns school facts from the supplied school information document.
 */
export function loadSchoolInfo(): SchoolInfo {
  return schoolData;
}

/**
 * Reads timeline data.
 */
export function loadTimeline(): TimelineCollection {
  return timelineData;
}

/**
 * Reads KCSE results data.
 */
export function loadKcseResults(): KcseCollection {
  return kcseData;
}

/**
 * Reads departments data.
 */
export function loadDepartments(): DepartmentsCollection {
  return departmentsData;
}

/**
 * Reads FAQs data.
 */
export function loadFaqs(): FaqsCollection {
  return faqsData;
}

/**
 * No gallery collection has been supplied yet.
 */
export function loadGalleries(): GalleriesCollection {
  return { albums: [] };
}

/**
 * No people collection has been supplied yet.
 */
export function loadPeople(): PeopleCollection {
  return { people: [] };
}

/**
 * No alumni detail collection has been supplied yet.
 */
export function loadAlumni(): AlumniCollection {
  return { alumni: [] };
}

/**
 * No news collection has been supplied yet.
 */
export function loadNews(): NewsCollection {
  return { articles: [] };
}

/**
 * No events collection has been supplied yet.
 */
export function loadEvents(): EventsCollection {
  return { events: [] };
}

/**
 * No tenders collection has been supplied yet.
 */
export function loadTenders(): TendersCollection {
  return { tenders: [] };
}

/**
 * No vacancies collection has been supplied yet.
 */
export function loadVacancies(): VacanciesCollection {
  return { vacancies: [] };
}

// ---------------------------------------------------------------------------
// Tone of voice helper
// ---------------------------------------------------------------------------

/**
 * Formats a date in Africa/Nairobi timezone as "8 December 2026".
 * Used for event dates and similar publications.
 */
export function formatNairobiDate(date: Date | string | number): string {
  const d = typeof date === "string" || typeof date === "number" ? new Date(date) : date;
  const options: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "Africa/Nairobi",
  };
  return d.toLocaleDateString("en-GB", options);
}

/**
 * Formats a KSh (Kenyan Shilling) amount.
 * Use: `formatKsh(75798)` → "Ksh 75,798"
 */
export function formatKsh(amount: number): string {
  return `Ksh ${amount.toLocaleString("en-US")}`;
}

/**
 * British/Kenyan English spelling guard.
 * Replace US spellings with Kenyan equivalents where applicable.
 */
export function kenyanSpelling(text: string): string {
  return text
    .replace(/color/g, "colour")
    .replace(/program/g, "programme")
    .replace(/organization/g, "organisation")
    .replace(/favor/g, "favour")
    .replace(/defense/g, "defence")
    .replace(/gray/g, "grey")
    .replace(/behavior/g, "behaviour")
    .replace(/jewelry/g, "jewellery");
}
