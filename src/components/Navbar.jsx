import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Menu, X, Sun, Moon } from "lucide-react";

const links = [
  { to: "/research", label: "Research" },
  { to: "/publications", label: "Publications" },
  { to: "/fieldwork", label: "Fieldwork" },
  { to: "/teaching", label: "Teaching" },
  { to: "/blog", label: "Blog" },
  { to: "/aboutme", label: "About" },
  { to: "/contact-cv", label: "Contact" },
];

export default function Navbar({ theme, toggleTheme }) {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.classList.toggle("no-scroll", open);
    if (!open) return undefined;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.classList.remove("no-scroll");
    };
  }, [open]);

  const nextTheme = theme === "light" ? "dark" : "light";

  return (
    <header className="site-header">
      <nav className="container nav" aria-label="Main">
        <NavLink to="/" className="brand">
          <img src="/logo-dendroclimate.png" alt="" className="brand-logo" width="28" height="28" />
          <span className="brand-name">Pushpendra Pandey</span>
        </NavLink>

        <div id="nav-menu" className={`nav-links${open ? " open" : ""}`}>
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} className="nav-link">
              {l.label}
            </NavLink>
          ))}
        </div>

        <div className="nav-actions">
          <button
            type="button"
            className="icon-btn"
            onClick={toggleTheme}
            aria-label={`Switch to ${nextTheme} theme`}
            title={`Switch to ${nextTheme} theme`}
          >
            {theme === "light" ? <Moon size={18} aria-hidden="true" /> : <Sun size={18} aria-hidden="true" />}
          </button>
          <button
            type="button"
            className="icon-btn nav-toggle"
            aria-expanded={open}
            aria-controls="nav-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </nav>
      {open && <div className="nav-overlay" aria-hidden="true" onClick={() => setOpen(false)} />}
    </header>
  );
}
