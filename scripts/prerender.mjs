// Runs after `vite build`. For every page and published blog post it writes
// a copy of dist/index.html whose <head> already carries the right title,
// description, canonical URL and Open Graph / Twitter tags. Link-preview
// services (LinkedIn, WhatsApp, X) do not run JavaScript, so they rely on
// these static tags. Also writes sitemap.xml.
//
// Cloudflare Pages serves dist/research.html at /research and
// dist/blog/<slug>.html at /blog/<slug>; any other path falls back to
// dist/index.html, where the app shows its own 404 page.
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { SITE, PAGES, postMeta } from "../src/seo.js";
import { parse } from "../src/lib/frontmatter.js";

const DIST = "dist";
const template = readFileSync(join(DIST, "index.html"), "utf8");

const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function head({ path, title, description, image, imageAlt, type = "website" }) {
  const url = SITE.url + (path === "/" ? "/" : path);
  const img = SITE.url + (image || SITE.defaultImage);
  return [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="${type}" />`,
    `<meta property="og:site_name" content="${esc(SITE.name)}" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${img}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(imageAlt || SITE.defaultImageAlt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(title)}" />`,
    `<meta name="twitter:description" content="${esc(description)}" />`,
    `<meta name="twitter:image" content="${img}" />`,
  ].join("\n    ");
}

function render(meta) {
  const html = template
    .replace(/<title>[\s\S]*?<\/title>/, "")
    .replace(/<meta name="description"[^>]*>/, "")
    .replace("</head>", `    ${head(meta)}\n</head>`);
  if (!html.includes('property="og:title"')) throw new Error(`Head injection failed for ${meta.path}`);
  return html;
}

function write(file, html) {
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
}

const urls = [];

for (const [path, page] of Object.entries(PAGES)) {
  const file = path === "/" ? join(DIST, "index.html") : join(DIST, `${path.slice(1)}.html`);
  write(file, render({ path, ...page }));
  urls.push({ loc: SITE.url + (path === "/" ? "/" : path) });
}

const postsDir = "src/posts";
for (const f of readdirSync(postsDir).filter((f) => f.endsWith(".md"))) {
  const post = parse(readFileSync(join(postsDir, f), "utf8"));
  if (!post || !post.slug) continue;
  const path = `/blog/${post.slug}`;
  write(join(DIST, "blog", `${post.slug}.html`), render({ path, ...postMeta(post) }));
  urls.push({ loc: SITE.url + path, lastmod: post.date });
}

const sitemap =
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  urls.map((u) => `  <url><loc>${u.loc}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ""}</url>`).join("\n") +
  `\n</urlset>\n`;
writeFileSync(join(DIST, "sitemap.xml"), sitemap);

console.log(`prerender: wrote ${urls.length} pages and sitemap.xml`);
