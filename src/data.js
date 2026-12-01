// Site content that is not a publication or a blog post.

export const profile = {
  name: "Pushpendra Pandey",
  role: "Dendroclimatologist",
  credentials: "PhD (AcSIR, 2026) · Birbal Sahni Institute of Palaeosciences, Lucknow",
  bio:
    "I study Himalayan hydroclimate through tree rings and climate models. My work reconstructs past precipitation, examines Western Disturbances and the circulation that governs them, and evaluates how well climate models represent hydroclimate over the Hindu Kush–Karakoram–Himalaya.",
  photo: "/img/profile.webp",
  email: "pushpendra.pec@gmail.com",
  links: {
    orcid: "https://orcid.org/0009-0004-1844-8871",
    scholar: "https://scholar.google.com/citations?user=9ktmvE4AAAAJ",
    github: "https://github.com/u4sin",
    cv: "/docs/cv.pdf",
  },
};

export const highlights = [
  {
    id: "fmam",
    title: "Spring precipitation reconstruction, 1627–2022",
    desc: "February to May precipitation for Lahaul from a regional tree-ring composite.",
    img: "/img/fmam.webp",
  },
  {
    id: "gph",
    title: "Western Disturbances and the subtropical westerly jet",
    desc: "Geopotential height anomaly composites for dry and wet years.",
    img: "/img/gph.webp",
  },
  {
    id: "mpi",
    title: "Mid-Holocene monsoon climatology",
    desc: "Seasonal march of the South Asian summer monsoon and Himalayan circulation.",
    img: "/img/mpi.webp",
  },
  {
    id: "field",
    title: "Field campaigns",
    desc: "Tree-ring sampling across the Western Himalaya.",
    img: "/img/margan.webp",
    photo: true,
  },
];

export const gallery = [
  { id: "g1", img: "/img/ss1.webp", caption: "Trilokinath valley, Lahaul" },
  { id: "g2", img: "/img/chopta.webp", caption: "Tungnath, Uttarakhand" },
  { id: "g3", img: "/img/mrgn.webp", caption: "Margan Top, Kashmir" },
  { id: "g4", img: "/img/lollab.webp", caption: "Lolab Valley, Kashmir" },
];

export const fieldSites = [
  { id: "p1", lat: 32.75, lng: 76.75, label: "Lahaul–Spiti field sites (2023)" },
  { id: "p2", lat: 34.2, lng: 74.35, label: "Kashmir field sites (2024)" },
  { id: "p4", lat: 30.49, lng: 79.22, label: "Tungnath field sites (2024)" },
];

export const collaborators = [
  { name: "Dr. Parminder Singh Ranhotra", note: "PhD supervisor", role: "BSIP, Lucknow", href: "https://scholar.google.com/citations?user=y4pYVR0AAAAJ" },
  { name: "Dr. Mayank Shekhar", note: "PhD supervisor", role: "BSIP, Lucknow", href: "https://orcid.org/0000-0002-4245-8605" },
  { name: "Dr. Moetasim Ashfaq", role: "Oak Ridge National Laboratory, USA", href: "https://www.ornl.gov/staff-profile/moetasim-ashfaq" },
  { name: "Dr. Bhupendra Bahadur Singh", role: "IITM, Pune", href: "https://www.tropmet.res.in/127-Bhupendra%20Bahadur%20Singh-scientist_detail" },
  { name: "Dr. Pritam Chand", role: "Central University of Punjab, Bathinda", href: "https://sites.google.com/cup.edu.in/pritamcsharma/home" },
];

// Placeholders for pages that are hidden for now (see App.jsx).
// Add entries here when the content is ready, then re-enable the route.

// { id, title, desc, href }
export const resources = [];

// Teaching, mentoring, talks and media (source: CV, September 2026).
export const teaching = [
  { when: "Spring 2022", role: "Teaching Assistant", course: "Solid Earth", place: "IISER Pune" },
  { when: "Fall 2021", role: "Teaching Assistant", course: "Climate Science", place: "IISER Pune" },
  { when: "Fall 2019", role: "Teaching Assistant", course: "Climatology and Geomorphology", place: "University of Lucknow", note: "B.A. and M.A. cohorts" },
];

export const mentoring = [
  {
    when: "Jun–Jul 2025",
    who: "Archit Dwivedi",
    role: "B.Tech. summer intern (NIET Noida), hosted at BSIP",
    topic: "Inferring Early Holocene climatology over South Asia by linear interpolation of PMIP4 Last Glacial Maximum and Mid-Holocene simulations.",
  },
  {
    when: "Apr–Jun 2025",
    who: "Muskan Yadav",
    role: "Master’s dissertation trainee, BSIP",
    topic: "Dendrochronology: assessing the growth response of Cedrus deodara and climate reconstruction from Kashmir.",
  },
];

export const talks = [
  { kind: "Poster", title: "The year 2022 marked an extreme hot drought in the Western Himalayas in over four centuries: tree-ring insights into compound climate extremes and vegetation responses", event: "AGU Fall Meeting, New Orleans", when: "December 2025" },
  { kind: "Oral", title: "Four centuries of spring drought in the Western Himalayas: tree-ring evidence, atmospheric drivers, and future risks", event: "INTROMET-2025, 30th International Symposium on Tropical Meteorology, IITM Pune", when: "November 2025" },
  { kind: "Poster", title: "Impacts of Indian Ocean Dipole variability on South Asian summer monsoon rainfall and future projections", event: "AGU Fall Meeting, Washington, D.C.", when: "December 2024" },
  { kind: "Poster", title: "Dynamics of tree growth vis-à-vis climate change in the Western Himalayas: a dendrochronological approach", event: "ICTS-TIFR, Bengaluru", when: "July 2024" },
  { kind: "Poster", title: "An erratic shift in the Indian Ocean Dipole and Indian summer monsoon rainfall relationship and periodicity during the last 200 years", event: "AGU Fall Meeting, Chicago", when: "December 2022" },
];

export const media = [
  { outlet: "The Times of India", title: "Long, dry spring season puts Himalayan rivers under stress", when: "2 March 2026", href: "https://timesofindia.indiatimes.com/science/long-dry-spring-season-puts-himalayan-rivers-under-stress/articleshow/128935852.cms" },
  { outlet: "Mongabay India", title: "The driest spring in four centuries in the Western Himalayas", when: "16 March 2026", href: "https://india.mongabay.com/2026/03/the-driest-spring-in-four-centuries-in-the-western-himalayas/" },
  { outlet: "Daily Excelsior", title: "A spring without rain: Western Himalayas’ driest in four centuries", when: "20 March 2026", href: "https://www.dailyexcelsior.com/a-spring-without-rain-western-himalayas-driest-in-four-centuries/" },
];
