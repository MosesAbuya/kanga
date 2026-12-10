import site from "@/../content/site.json";
import ScrollLineSegment from "@/components/motion/ScrollLineSegment";

export default function LocationMap() {
  const mapEmbedUrl = `https://www.google.com/maps?q=${site.location.latitude},${site.location.longitude}&z=17&output=embed`;

  return (
    <section
      className="location-section"
      aria-labelledby="location-heading"
      data-scrollline-section
    >
      <ScrollLineSegment />
      <div className="location-copy">
        <p className="eyebrow">Find Kanga</p>
        <h2 id="location-heading">Plan your visit</h2>
        <p>{site.address}, Migori County.</p>
        <p>
          Kanga is on the Kisii-Migori Highway in South Kamagambo, near Rongo
          Town. From Rongo, follow the highway toward South Kamagambo. For
          turn-by-turn directions from your starting point, open Google Maps.
        </p>
        <a
          className="location-directions-link"
          href={site.location.directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Get directions <span aria-hidden="true">↗</span>
        </a>
      </div>
      <div className="location-map-frame">
        <iframe
          title="Map showing Kanga High School in South Kamagambo"
          src={mapEmbedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
        <a
          className="location-map-link"
          href={site.location.mapUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Open map in Google Maps <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
}
