import { lazy, Suspense } from "react";
import Section from "../components/Section";
import ImageGrid from "../components/ImageGrid";
import { gallery, fieldSites } from "../data.js";

// The map library is loaded only when this page is opened.
const WorldMap = lazy(() => import("../components/WorldMap"));

const fieldworkData = [
  {
    title: "Lahaul–Spiti, Himachal Pradesh (2023)",
    description:
      "In one of the driest high-altitude regions of the Himalaya, I sampled transects spanning 2700–3900 m on north, east, and southeast aspects, collecting 116 cores from Cedrus deodara and Pinus wallichiana. These samples underpin multi-century records of pre-monsoon precipitation and help establish the sensitivity of Himalayan conifers to hydroclimatic extremes.",
    img: "/img/ss1.webp",
    imgAlt: "Trilokinath valley in Lahaul",
  },
  {
    title: "Kashmir Valley (2024)",
    description:
      "I developed chronologies across treeline and sub-alpine ecotones in Kashmir and screened them for moisture sensitivity. The species sampled include Cedrus deodara, Pinus wallichiana, Abies pindrow, and Betula utilis. This network strengthens regional chronology coverage and supports my work on how Western Disturbances shape tree growth and drought resilience.",
    img: "/img/mrgn1.webp",
    imgAlt: "Valley below Margan Top, Kashmir",
  },
  {
    title: "Tungnath, Uttarakhand (2024)",
    description:
      "At Tungnath, I studied treeline shift dynamics across sub-alpine ecotones, sampling Cedrus deodara and Betula utilis. Treeline sites respond strongly to shifts in temperature and moisture, which makes them sensitive indicators of climate change.",
    img: "/img/chopta.webp",
    imgAlt: "Snow-covered meadow near Tungnath",
  },
];

export default function Fieldwork() {
  return (
    <>
      <Section
        title="Fieldwork"
        lead="Fieldwork lies at the heart of my research. The Western Himalayas, with their steep valleys, fragile ecosystems, and limited accessibility, demand patience and persistence. Each campaign involves trekking at high altitude across rugged terrain to sample centuries-old trees that record past climate variability. Fieldwork provides the data on which my reconstructions rest and a firsthand view of how climate change is reshaping mountain landscapes."
      >
        <div className="field-list">
          {fieldworkData.map((fw) => (
            <article key={fw.title} className="field-item">
              <img src={fw.img} alt={fw.imgAlt} loading="lazy" decoding="async" />
              <div>
                <h2 className="field-title">{fw.title}</h2>
                <p>{fw.description}</p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section as="h2" title="Field sites">
        <Suspense fallback={<div className="map-wrap map-loading">Loading map…</div>}>
          <WorldMap points={fieldSites} />
        </Suspense>
      </Section>

      <Section as="h2" title="The Himalayan water cycle">
        <figure className="video-figure">
          <video
            src="/videos/himalayan-water-cycle.mp4"
            controls
            preload="none"
            playsInline
            poster="/img/water-cycle-poster.webp"
            aria-describedby="water-cycle-caption"
          >
            Illustration of the water cycle in a Western Himalayan valley.
          </video>
          <figcaption id="water-cycle-caption">
            Clouds form as moist air rises over the forested slopes of a Western Himalayan valley, and snowmelt
            feeds the mountain streams below. Illustration generated with Google Veo; not observational footage.
          </figcaption>
        </figure>
        <ImageGrid items={gallery} />
      </Section>
    </>
  );
}
