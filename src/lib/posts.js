// Loads blog posts at build time.
//   src/posts/*.md         published posts (on the live site)
//   src/posts/drafts/*.md  drafts (local preview only; not included in the
//                          production build at all)
// To publish a draft, move its file from drafts/ up into src/posts/.
// Each file starts with a front-matter block:
//   ---
//   title: ...
//   slug: ...            (the URL: /blog/<slug>)
//   date: YYYY-MM-DD
//   summary: ...
//   image: /images/...   (optional)
//   imageAlt: ...        (optional)
//   ---
import { marked } from "marked";

const published = import.meta.glob("../posts/*.md", { query: "?raw", import: "default", eager: true });
const drafts = import.meta.env.DEV
  ? import.meta.glob("../posts/drafts/*.md", { query: "?raw", import: "default", eager: true })
  : {};

function parse(raw) {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!m) return null;
  const meta = {};
  for (const line of m[1].split(/\r?\n/)) {
    const i = line.indexOf(":");
    if (i < 0) continue;
    let v = line.slice(i + 1).trim();
    if (/^".*"$/.test(v)) v = v.slice(1, -1);
    meta[line.slice(0, i).trim()] = v;
  }
  return { ...meta, body: m[2] };
}

const all = [
  ...Object.values(published).map((raw) => ({ ...parse(raw), status: "published" })),
  ...Object.values(drafts).map((raw) => ({ ...parse(raw), status: "draft" })),
]
  .filter((p) => p.slug)
  .sort((a, b) => (a.date < b.date ? 1 : -1));

export function getPosts() {
  return all;
}

export function getPost(slug) {
  const p = all.find((x) => x.slug === slug);
  return p ? { ...p, html: marked.parse(p.body) } : null;
}

export function formatDate(iso) {
  return new Date(`${iso}T00:00:00`).toLocaleDateString("en-GB", {
    day: "numeric", month: "long", year: "numeric",
  });
}
