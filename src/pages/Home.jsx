import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Section from "../components/Section.jsx";
import { profile, highlights } from "../data.js";
import { journalArticles, MY_NAME } from "../data/publications.js";
import { getPosts, formatDate } from "../lib/posts.js";

function ShortAuthors({ list }) {
  // First three authors, then "et al.", with my name in bold.
  const shown = list.filter((a) => a !== "et al.").slice(0, 3);
  const more = list.length > shown.length;
  return (
    <>
      {shown.map((a, i) => (
        <span key={i}>
          {i > 0 && ", "}
          {a === MY_NAME ? <strong>{a}</strong> : a}
        </span>
      ))}
      {more && !shown.includes(MY_NAME) && list.includes(MY_NAME) && <>, …, <strong>{MY_NAME}</strong></>}
      {more && ", et al."}
    </>
  );
}

export default function Home() {
  const selected = journalArticles.filter((p) => p.authors[0] === MY_NAME).concat(
    journalArticles.filter((p) => p.authors[0] !== MY_NAME)
  ).slice(0, 3);
  const posts = getPosts().slice(0, 3);
  const { links } = profile;

  return (
    <>
      <section className="intro">
        <div className="container intro-grid">
          <img className="intro-photo" src={profile.photo} alt={profile.name} width="220" height="198" />
          <div>
            <h1 className="intro-name">{profile.name}</h1>
            <p className="intro-role">{profile.role}</p>
            <p className="intro-cred">{profile.credentials}</p>
            <p className="intro-bio">{profile.bio}</p>
            <ul className="intro-links">
              <li><Link to="/research">Research</Link></li>
              <li><Link to="/publications">Publications</Link></li>
              <li><a href={links.cv} target="_blank" rel="noopener noreferrer">CV (PDF)</a></li>
              <li><a href={links.orcid} target="_blank" rel="noopener noreferrer">ORCID</a></li>
              <li><a href={links.scholar} target="_blank" rel="noopener noreferrer">Google Scholar</a></li>
              <li><a href={links.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
            </ul>
          </div>
        </div>
      </section>

      <Section as="h2" title="Research">
        <div className="prose">
          <p>
            I study how the climate of the Western Himalaya has changed over the past several centuries and what
            that implies for the future. From the annual growth rings of Himalayan conifers, I reconstruct long
            records of precipitation and drought that extend well beyond the instrumental period. These archives
            show how Western Disturbances, ocean–atmosphere modes such as El Niño, and long-term warming shape
            water availability in this mountain region.
          </p>
          <p>
            My recent work shows that the spring of 2022 was the driest in nearly four centuries in the Western
            Himalaya. Alongside fieldwork, I use climate models to test how well they reproduce droughts and
            extremes, linking the past and the future of Himalayan hydroclimate.
          </p>
        </div>
        <div className="figure-grid">
          {highlights.map((h) => (
            <figure key={h.id} className={h.photo ? "figure figure-photo" : "figure"}>
              <img src={h.img} alt={h.title} loading="lazy" decoding="async" />
              <figcaption>
                <span className="figure-title">{h.title}</span>
                <span className="figure-desc">{h.desc}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="more-link"><Link to="/research">Research themes and findings <ArrowRight size={16} aria-hidden="true" /></Link></p>
      </Section>

      <Section as="h2" title="Selected publications">
        <ul className="pub-list-plain">
          {selected.map((p) => (
            <li key={p.doi} className="pub-entry">
              <ShortAuthors list={p.authors} /> ({p.year}). {p.title}. <em>{p.journal}</em>.{" "}
              <a className="pub-doi" href={`https://doi.org/${p.doi}`} target="_blank" rel="noopener noreferrer">DOI</a>
            </li>
          ))}
        </ul>
        <p className="more-link"><Link to="/publications">All publications <ArrowRight size={16} aria-hidden="true" /></Link></p>
      </Section>

      {posts.length > 0 && (
        <Section as="h2" title="From the blog">
          <ul className="post-list">
            {posts.map((p) => (
              <li key={p.slug}>
                <Link to={`/blog/${p.slug}`} className="post-list-title">{p.title}</Link>
                <span className="post-list-date">{formatDate(p.date)}</span>
                <p>{p.summary}</p>
              </li>
            ))}
          </ul>
          <p className="more-link"><Link to="/blog">All posts <ArrowRight size={16} aria-hidden="true" /></Link></p>
        </Section>
      )}
    </>
  );
}
