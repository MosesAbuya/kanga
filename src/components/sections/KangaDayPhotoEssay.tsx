import Image from "next/image";
import ScrollLineSegment from "@/components/motion/ScrollLineSegment";

const moments = [
  {
    image: "school-bus",
    label: "Around campus",
    title: "Kanga School bus",
    alt: "The yellow Kanga School bus",
  },
  {
    image: "students-in-computer-lab",
    label: "Learning",
    title: "In the computer lab",
    alt: "Kanga students working in the computer lab",
  },
  {
    image: "kanga-students-in-library",
    label: "Reading",
    title: "In the library",
    alt: "Kanga students reading in the library",
  },
  {
    image: "band-during-assembly",
    label: "Music",
    title: "Band during assembly",
    alt: "Kanga band performing during assembly",
  },
  {
    image: "central-arena",
    label: "Campus",
    title: "The central arena",
    alt: "Kanga High School central arena",
  },
  {
    image: "students-assembled",
    label: "Community",
    title: "Students assembled",
    alt: "Kanga students gathered together",
  },
];

export default function KangaDayPhotoEssay() {
  return (
    <section className="photo-essay-section" id="a-day-at-kanga" data-scrollline-section>
      <ScrollLineSegment />
      <div className="photo-essay-heading">
        <p className="eyebrow">Campus moments</p>
        <h2>A day at Kanga</h2>
        <p>Photographs from learning, music and life around the Kanga campus.</p>
      </div>
      <div className="photo-essay-grid">
        {moments.map((moment) => (
          <figure className="photo-essay-card" key={moment.image}>
            <div className="photo-essay-image">
              <Image
                src={`/media/${moment.image}/${moment.image}-960w.webp`}
                alt={moment.alt}
                fill
                sizes="(max-width: 560px) 100vw, (max-width: 900px) 50vw, 33vw"
              />
            </div>
            <figcaption>
              <p className="eyebrow">{moment.label}</p>
              <h3>{moment.title}</h3>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
