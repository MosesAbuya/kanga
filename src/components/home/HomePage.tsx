import Image from "next/image";
import Link from "next/link";
import MotionCard from "@/components/home/MotionCard";
import ScrollHero from "@/components/home/ScrollHero";
import SiteFrame from "@/components/layout/SiteFrame";
import ScrollLineSegment from "@/components/motion/ScrollLineSegment";
import site from "@/../content/site.json";

const pathways = [
  {
    number: "01",
    title: "STEM",
    detail: "Science, technology, engineering and mathematics.",
    image: "students-in-computer-lab",
    href: "/academics/senior-school-pathways#stem",
  },
  {
    number: "02",
    title: "Social Sciences",
    detail: "Humanities, languages, citizenship, business studies and economics.",
    image: "kanga-students-in-library",
    href: "/academics/senior-school-pathways#social-sciences",
  },
  {
    number: "03",
    title: "Arts and Sports Science",
    detail: "Music, drama, film and theatre, visual arts and competitive sports science.",
    image: "kanga-band",
    href: "/academics/senior-school-pathways#arts-and-sports-science",
  },
];

const campusStories = [
  {
    title: "Student life",
    detail: "Discover learning, sport, music and life in the Kanga community.",
    image: "band-during-assembly",
    href: "/student-life",
    direction: "left" as const,
  },
  {
    title: "Our campus",
    detail: "Explore the school grounds in South Kamagambo, Rongo.",
    image: "central-arena",
    href: "/campus",
    direction: "up" as const,
  },
  {
    title: "Our story",
    detail: "Trace Kanga’s journey from its founding in 1985.",
    image: "admin-block-perspective",
    href: "/about/our-story",
    direction: "right" as const,
  },
];

export default function HomePage() {
  return (
    <SiteFrame>
      <main id="main-content" className="home-page">
        <ScrollHero />

        <section className="home-manifesto" data-scrollline-section>
          <ScrollLineSegment />
          <div className="home-manifesto-grid">
            <div className="home-manifesto-copy">
              <p className="eyebrow">A school with purpose</p>
              <h2 className="display-lg">
                Learning that leads to a life of service.
              </h2>
              <p>
                Kanga Senior School, historically and widely known as Kanga
                High School, is a public boys’ boarding Senior School in South
                Kamagambo, Rongo. Our motto, Excellence and Faithful Service,
                guides the way we learn and grow together.
              </p>
              <Link className="editorial-link" href="/about/our-story">
                Discover our story <span aria-hidden="true">→</span>
              </Link>
            </div>
            <MotionCard className="vision-card" direction="right">
              <span className="vision-mark" aria-hidden="true">“</span>
              <p className="vision-quote">{site.vision}</p>
              <p className="vision-label">The vision of Kanga High School</p>
            </MotionCard>
          </div>
        </section>

        <section className="home-stats" data-theme="dark" data-scrollline-section>
          <ScrollLineSegment />
          <div className="home-section-heading home-section-heading-light">
            <p className="eyebrow">Our foundations</p>
            <h2>Built over generations.</h2>
          </div>
          <div className="home-stats-grid">
            <MotionCard className="stat-card" direction="left">
              <span className="stat-number">1985</span>
              <span className="stat-label">Kanga was founded</span>
            </MotionCard>
            <MotionCard className="stat-card" direction="up">
              <span className="stat-number">2012</span>
              <span className="stat-label">National School status</span>
            </MotionCard>
            <MotionCard className="stat-card" direction="right">
              <span className="stat-number">03</span>
              <span className="stat-label">Senior School pathways</span>
            </MotionCard>
          </div>
        </section>

        <section className="home-pathways" data-theme="paper" data-scrollline-section>
          <ScrollLineSegment />
          <div className="home-section-heading">
            <p className="eyebrow">The next chapter</p>
            <h2>Find a path that moves you.</h2>
            <p>
              Explore the three pathways in the Senior School framework.
            </p>
          </div>
          <div className="pathway-card-grid">
            {pathways.map((pathway, index) => (
              <MotionCard
                className="pathway-card"
                direction={index === 0 ? "left" : index === 1 ? "up" : "right"}
                key={pathway.title}
              >
                <Link href={pathway.href} className="image-card-link">
                  <div className="pathway-card-image">
                    <Image
                      src={`/media/${pathway.image}/${pathway.image}-960w.webp`}
                      alt=""
                      fill
                      sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 33vw"
                    />
                  </div>
                  <div className="pathway-card-copy">
                    <span className="card-index">{pathway.number}</span>
                    <h3>{pathway.title}</h3>
                    <p>{pathway.detail}</p>
                    <span className="card-arrow" aria-hidden="true">↗</span>
                  </div>
                </Link>
              </MotionCard>
            ))}
          </div>
          <Link className="editorial-link" href="/academics/senior-school-pathways">
            Explore all pathways <span aria-hidden="true">→</span>
          </Link>
        </section>

        <section className="home-record" data-scrollline-section>
          <ScrollLineSegment />
          <div className="home-record-copy">
            <p className="eyebrow">Academic record</p>
            <h2 className="display-lg">A tradition of striving for excellence.</h2>
            <p>
              Read the reported KCSE results, including the notes that identify
              figures requiring confirmation.
            </p>
            <Link className="editorial-link" href="/academics/kcse-results">
              View KCSE results <span aria-hidden="true">→</span>
            </Link>
          </div>
          <MotionCard className="record-card" direction="right">
            <Link href="/academics/kcse-results" className="record-card-link">
              <div className="record-card-image">
                <Image
                  src="/media/kanga-trophy/kanga-trophy-640w.webp"
                  alt="A Kanga High School trophy"
                  fill
                  sizes="(max-width: 760px) 100vw, 40vw"
                />
              </div>
              <span className="record-card-label">KCSE · Results by year</span>
            </Link>
          </MotionCard>
        </section>

        <section className="home-life" data-scrollline-section>
          <ScrollLineSegment />
          <div className="home-section-heading">
            <p className="eyebrow">Beyond the classroom</p>
            <h2>Life at Kanga.</h2>
          </div>
          <div className="life-card-grid">
            {campusStories.map((story) => (
              <MotionCard
                className="life-card"
                direction={story.direction}
                key={story.title}
              >
                <Link href={story.href} className="image-card-link">
                  <div className="life-card-image">
                    <Image
                      src={`/media/${story.image}/${story.image}-960w.webp`}
                      alt=""
                      fill
                      sizes="(max-width: 760px) 100vw, 33vw"
                    />
                  </div>
                  <div className="life-card-copy">
                    <p className="eyebrow">{story.title}</p>
                    <p>{story.detail}</p>
                    <span className="card-arrow" aria-hidden="true">↗</span>
                  </div>
                </Link>
              </MotionCard>
            ))}
          </div>
        </section>

        <section className="home-koba" data-theme="maroon-deep" data-scrollline-section>
          <ScrollLineSegment />
          <div>
            <p className="eyebrow">The Kanga brotherhood</p>
            <h2 className="display-lg">{site.koba.tagline}</h2>
            <p>
              The Kanga Old Boys Association connects alumni and supports
              student access, academic recognition, career networking and
              mentorship.
            </p>
            <a className="hero-action hero-action-light" href={site.koba.url} target="_blank" rel="noopener noreferrer">
              Connect with KOBA <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="koba-monogram" aria-hidden="true">K</div>
        </section>

        <section className="home-next-step" data-scrollline-section>
          <ScrollLineSegment />
          <div className="home-section-heading">
            <p className="eyebrow">
              Your next step <span className="script-accent">starts here</span>
            </p>
            <h2>Make your connection to Kanga.</h2>
          </div>
          <div className="next-step-grid">
            <MotionCard className="next-step-card next-step-card-maroon" direction="left">
              <Link href="/admissions">
                <span className="next-step-card-image" aria-hidden="true">
                  <Image
                    src="/media/students-assembled/students-assembled-960w.webp"
                    alt=""
                    fill
                    sizes="(max-width: 760px) 100vw, 50vw"
                  />
                </span>
                <span className="next-step-card-copy">
                  <span className="eyebrow">For prospective learners</span>
                  <span className="next-step-card-title">Explore admissions</span>
                  <span className="card-arrow" aria-hidden="true">↗</span>
                </span>
              </Link>
            </MotionCard>
            <MotionCard className="next-step-card next-step-card-paper" direction="right">
              <Link href="/contact">
                <span className="next-step-card-image" aria-hidden="true">
                  <Image
                    src="/media/the-school-gate/the-school-gate-960w.webp"
                    alt=""
                    fill
                    sizes="(max-width: 760px) 100vw, 50vw"
                  />
                </span>
                <span className="next-step-card-copy">
                  <span className="eyebrow">For families and community</span>
                  <span className="next-step-card-title">Get in touch</span>
                  <span className="card-arrow" aria-hidden="true">↗</span>
                </span>
              </Link>
            </MotionCard>
          </div>
        </section>
      </main>
    </SiteFrame>
  );
}
