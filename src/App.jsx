import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import PageMeta from "./components/PageMeta.jsx";
import Home from "./pages/Home.jsx";
import Research from "./pages/Research.jsx";
import Aboutme from "./pages/Aboutme.jsx";
import Blog from "./pages/Blog.jsx";
import BlogPost from "./pages/BlogPost.jsx";
import NotFound from "./pages/NotFound.jsx";
import Publications from "./pages/Publications.jsx";
import Fieldwork from "./pages/Fieldwork.jsx";
import ContactCV from "./pages/ContactCV.jsx";
import TeachingOutreach from "./pages/TeachingOutreach.jsx";

// The theme follows the visitor's system setting until they choose one with
// the toggle; the choice is then remembered. index.html applies it before the
// first paint to avoid a flash of the wrong theme.
function initialTheme() {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

export default function App() {
  const [theme, setTheme] = useState(initialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* storage unavailable; the choice lasts for this visit */
    }
  };

  return (
    <div className="app">
      <a className="skip-link" href="#main">Skip to content</a>
      <PageMeta />
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/research" element={<Research />} />
          <Route path="/aboutme" element={<Aboutme />} />
          <Route path="/publications" element={<Publications />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/fieldwork" element={<Fieldwork />} />
          <Route path="/contact-cv" element={<ContactCV />} />
          <Route path="/teaching" element={<TeachingOutreach />} />
          {/* Hidden until real content is added: /resources */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
