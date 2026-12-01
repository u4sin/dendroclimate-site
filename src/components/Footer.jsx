import { profile } from "../data.js";

export default function Footer() {
  const { links } = profile;
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <ul className="footer-links">
          <li><a href={`mailto:${profile.email}`}>Email</a></li>
          <li><a href={links.orcid} target="_blank" rel="noopener noreferrer">ORCID</a></li>
          <li><a href={links.scholar} target="_blank" rel="noopener noreferrer">Google Scholar</a></li>
          <li><a href={links.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
          <li><a href={links.cv} target="_blank" rel="noopener noreferrer">CV</a></li>
        </ul>
      </div>
    </footer>
  );
}
