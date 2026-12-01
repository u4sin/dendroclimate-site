import { useState, useCallback } from "react";
import Section from "../components/Section";
import Dialog from "../components/Dialog";

const researchThemes = [
  {
    title: "Tree-ring reconstructions",
    text: "Developing multi-century chronologies of Cedrus deodara and Pinus wallichiana to reconstruct pre-monsoon precipitation and identify drought extremes.",
    details:
      "Tree-ring reconstructions provide long-term hydroclimate records. I use them to identify historical droughts and pluvial periods and to analyse their effects on Himalayan ecosystems.",
    img: "/img/bcd.webp",
    imgAlt: "Increment borer with an extracted core from a Himalayan conifer",
  },
  {
    title: "Western Disturbances and snow–rain variability",
    text: "Investigating how winter westerlies shape the hydrological cycle, with implications for agriculture, glaciers, and river flows.",
    details:
      "Western Disturbances drive winter precipitation and snowpack formation. Their variability matters for flood risk management and glacier health.",
    img: "/img/wd.webp",
    imgAlt: "Geopotential height anomaly map over South and Central Asia",
  },
  {
    title: "Hydroclimate extremes",
    text: "Detecting multidecadal droughts and pluvial phases, including the finding that the last two decades were the driest period, and 2022 the driest spring, in nearly four centuries of reconstructed spring precipitation in the Western Himalayas.",
    details:
      "Using long-term reconstructions, I identify extreme events that affect agriculture, river flows, and water security, providing insights into potential future risks.",
    img: "/img/fmam.webp",
    imgAlt: "Reconstructed February to May precipitation for Lahaul, 1627 to 2022",
  },
  {
    title: "Teleconnections and nonstationarity",
    text: "Assessing how ENSO, IOD, AMO, and NAO influence Himalayan precipitation and why these relationships vary over time.",
    details:
      "Large-scale teleconnections influence regional rainfall, but their impacts are nonstationary, requiring advanced statistical and modeling approaches for prediction.",
    img: "/img/tele.webp",
    imgAlt: "Sea surface temperature anomaly and regression maps",
  },
  {
    title: "Climate modelling and S2S prediction",
    text: "Assessing how well CMIP5/6 and CORDEX ensembles capture Himalayan hydroclimate and exploring subseasonal-to-seasonal forecasting as a “big data” problem.",
    details:
      "I combine climate model outputs with observational and proxy data to assess model skill and explore subseasonal-to-seasonal forecasts for water resource planning.",
    img: "/img/rcp8-5.webp",
    imgAlt: "Climate model simulations of precipitation anomalies, 1850 to 2100",
  },
];

const recentFindings = [
  {
    title: "Tree-ring evidence",
    text: "Tree-ring evidence identifies 2022 as the driest spring season in nearly four centuries in the Western Himalayas.",
    details:
      "From Cedrus deodara and Pinus wallichiana chronologies, I reconstructed centuries of spring hydroclimate variability. The spring of 2022 stands out as the driest in nearly four centuries in the Western Himalayas.",
    img: "/img/tre.webp",
    imgAlt: "Regional tree-ring chronology with sample size",
  },
  {
    title: "Historical droughts",
    text: "Long-term reconstructions show repeated 18th–19th century droughts, echoing risks still relevant today.",
    details:
      "Extended dry phases in the 1700s and 1800s caused agricultural collapses and societal stress across South Asia. These historical analogues highlight the continued vulnerability of the region to drought risk.",
    img: "/img/fmam.webp",
    imgAlt: "Reconstructed February to May precipitation for Lahaul, 1627 to 2022",
  },
  {
    title: "Western Disturbances",
    text: "Western Disturbances emerge as a dominant driver of pre-monsoon precipitation.",
    details:
      "Winter westerlies supply much of the Himalayan snowpack and spring rainfall. Their variability has direct consequences for agriculture, river flows, and glacier health.",
    img: "/img/gph.webp",
    imgAlt: "Geopotential height anomaly composites for dry and wet years",
  },
  {
    title: "Teleconnections and predictability",
    text: "Nonstationary ENSO–precipitation links complicate predictability, requiring multi-model and proxy integration.",
    details:
      "ENSO, IOD, and NAO influence Himalayan precipitation, but their relationships vary over centuries. This nonstationarity challenges seasonal forecasting and demands integration of multiple proxies and models.",
    img: "/img/sst.webp",
    imgAlt: "Global map of correlations with sea surface temperature",
  },
];

function CardGrid({ items, onOpen }) {
  return (
    <div className="card-grid">
      {items.map((card) => (
        <button key={card.title} type="button" className="topic-card" onClick={() => onOpen(card)}>
          <span className="topic-title">{card.title}</span>
          <span className="topic-text">{card.text}</span>
          <span className="topic-more">More</span>
        </button>
      ))}
    </div>
  );
}

export default function Research() {
  const [active, setActive] = useState(null);
  const close = useCallback(() => setActive(null), []);

  return (
    <Section
      title="Research"
      lead="The Himalayas are among the most climate-sensitive regions of the world, yet instrumental records here are short and sparse. My research integrates dendroclimatology, atmospheric circulation studies, and climate modelling to provide long-term perspectives on hydroclimate variability."
    >
      <h2 className="subheading">Research themes</h2>
      <CardGrid items={researchThemes} onOpen={setActive} />

      <h2 className="subheading">Recent findings</h2>
      <CardGrid items={recentFindings} onOpen={setActive} />

      <p className="prose closing">
        My approach builds on pioneering reconstructions from the region but extends them through new sampling
        networks and advanced statistical methods, including machine learning, Bayesian, and nonlinear
        reconstruction techniques, combined with coupled climate model evaluation. This integrated framework helps
        reveal not only what happened in the past but also what may lie ahead for Himalayan water security.
      </p>

      {active && (
        <Dialog title={active.title} onClose={close}>
          <img className="dialog-img" src={active.img} alt={active.imgAlt} />
          <p>{active.details}</p>
        </Dialog>
      )}
    </Section>
  );
}
