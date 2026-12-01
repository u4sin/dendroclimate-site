import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { PAGES } from "../seo";

// Keeps the browser tab title and meta description in step with the page
// during client-side navigation. Static copies for crawlers are written
// at build time by scripts/prerender.mjs.
export function setMeta(title, description) {
  if (title) document.title = title;
  if (description) {
    const el = document.querySelector('meta[name="description"]');
    if (el) el.setAttribute("content", description);
  }
}

export default function PageMeta() {
  const { pathname } = useLocation();
  useEffect(() => {
    const path = pathname.length > 1 ? pathname.replace(/\/$/, "") : pathname;
    const page = PAGES[path];
    if (page) setMeta(page.title, page.description);
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}
