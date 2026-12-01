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

// { id, type: 'Course' | 'Outreach', title, desc, media?: { type: 'video', url } }
export const teachingOutreach = [];
