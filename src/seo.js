// Page titles, descriptions and share images, used both by the app
// (browser tab titles) and by scripts/prerender.mjs (static HTML for
// search engines and link previews). Blog posts take theirs from the
// front matter of each Markdown file.

export const SITE = {
  url: "https://www.dendroclimate-pushpendra.in",
  name: "Pushpendra Pandey",
  defaultImage: "/og/default.jpg",
  defaultImageAlt: "Forested valley in the Western Himalaya",
};

export const PAGES = {
  "/": {
    title: "Pushpendra Pandey | Dendroclimatology and Himalayan Hydroclimate",
    description:
      "Pushpendra Pandey, PhD (AcSIR, 2026), BSIP Lucknow. Tree-ring reconstructions of Western Himalayan hydroclimate, Western Disturbances and climate model evaluation.",
  },
  "/research": {
    title: "Research | Pushpendra Pandey",
    description:
      "Tree-ring reconstructions, Western Disturbances, hydroclimate extremes, teleconnections and climate model evaluation for the Western Himalaya.",
  },
  "/aboutme": {
    title: "About | Pushpendra Pandey",
    description:
      "About Pushpendra Pandey, dendroclimatologist at the Birbal Sahni Institute of Palaeosciences, Lucknow, and his collaborators.",
  },
  "/publications": {
    title: "Publications | Pushpendra Pandey",
    description:
      "Peer-reviewed articles, book chapters and manuscripts on Himalayan tree rings, drought and climate dynamics, with DOIs.",
  },
  "/blog": {
    title: "Blog | Pushpendra Pandey",
    description:
      "Essays on Himalayan climate, tree rings and Western Disturbances, written for readers within and beyond the research community.",
  },
  "/fieldwork": {
    title: "Fieldwork | Pushpendra Pandey",
    description:
      "Tree-ring sampling campaigns in Lahaul–Spiti, Kashmir and Tungnath in the Western Himalaya.",
  },
  "/teaching": {
    title: "Teaching and Outreach | Pushpendra Pandey",
    description:
      "Teaching assistantships, student mentoring, conference presentations and media coverage of Pushpendra Pandey's research.",
  },
  "/contact-cv": {
    title: "Contact and CV | Pushpendra Pandey",
    description:
      "Contact details, curriculum vitae and research profiles of Pushpendra Pandey.",
  },
};

export function postMeta(post) {
  return {
    title: `${post.title} | Pushpendra Pandey`,
    description: post.summary,
    image: post.ogImage || SITE.defaultImage,
    imageAlt: post.imageAlt || SITE.defaultImageAlt,
    type: "article",
  };
}
