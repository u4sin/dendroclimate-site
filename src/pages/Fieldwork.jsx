import Section from "../components/Section";

const fieldworkData = [
  {
    title: "Lahaul & Spiti, Himachal Pradesh (2023)",
    description:
      "In one of the driest high-altitude regions of the Himalaya, I sampled transects spanning 2700–3900 m on north, east, and southeast aspects, collecting 116 cores from Cedrus deodara and Pinus wallichiana. These samples underpin multi-century records of pre-monsoon precipitation and help establish the sensitivity of Himalayan conifers to hydroclimatic extremes.",
    img: "./images/LS.JPG",
  },
  {
    title: "Kashmir Valley (2024)",
    description:
      "I developed chronologies across treeline and sub-alpine ecotones in Kashmir and screened them for moisture sensitivity. The species sampled include Cedrus deodara, Pinus wallichiana, Abies pindrow, and Betula utilis. This network strengthens regional chronology coverage and supports my work on how Western Disturbances shape tree growth and drought resilience.",
    img: "./images/MRGN1.JPG",
  },
  {
    title: "Tungnath, Uttarakhand (2024)",
    description:
      "At Tungnath, I studied treeline shift dynamics across sub-alpine ecotones, sampling Cedrus deodara and Betula utilis. Treeline sites respond strongly to shifts in temperature and moisture, which makes them sensitive indicators of climate change.",
    img: "./images/Chopta.JPG",
  },
];

export default function Fieldwork() {
  return (
    <Section
      title="Fieldwork"
      lead="Fieldwork lies at the heart of my research. The Western Himalayas, with their steep valleys, fragile ecosystems, and limited accessibility, demand patience and persistence. Each campaign involves trekking at high altitude across rugged terrain to sample centuries-old trees that record past climate variability. Fieldwork provides the data on which my reconstructions rest and a firsthand view of how climate change is reshaping mountain landscapes."
    >
      <div className="fieldwork-grid">
        {fieldworkData.map((fw, i) => (
          <div key={i} className="fieldwork-card">
            <img src={fw.img} alt={fw.title} className="fieldwork-img" />
            <h4 className="fieldwork-title">{fw.title}</h4>
            <p className="fieldwork-desc">{fw.description}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
