import { useState } from "react";
import Section from "../components/Section";
import { Mail, FileText, Globe, Copy } from "lucide-react";

const emails = [
  "pushpendra.pec@gmail.com",
  "pushpendra.pandey@bsip.res.in",
];

const profiles = [
  { label: "ORCID", href: "https://orcid.org/0009-0004-1844-8871", detail: "0009-0004-1844-8871" },
  { label: "Google Scholar", href: "https://scholar.google.com/citations?user=9ktmvE4AAAAJ" },
  { label: "ResearchGate", href: "https://www.researchgate.net/profile/Pushpendra_Pandey3" },
  { label: "GitHub", href: "https://github.com/u4sin", detail: "u4sin" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/pushpendra-pandey-9ba8061a/" },
];

export default function ContactCV() {
  const [copiedEmail, setCopiedEmail] = useState(null);

  const handleCopy = async (email) => {
    try {
      await navigator.clipboard.writeText(email);
      setCopiedEmail(email);
      setTimeout(() => setCopiedEmail(null), 2000);
    } catch {
      /* clipboard unavailable; the mailto link still works */
    }
  };

  return (
    <Section
      title="Contact and CV"
      lead="I welcome enquiries about collaboration, my research, or access to data. Email is the best way to reach me."
    >
      <div className="contact-grid">
        <div className="contact-card">
          <div className="card-icon"><Mail size={28} aria-hidden="true" /></div>
          <div className="card-content">
            <h4>Email</h4>
            {emails.map((email) => (
              <div key={email} className="email-row">
                <a href={`mailto:${email}`}>{email}</a>
                <button
                  type="button"
                  className="copy-btn"
                  onClick={() => handleCopy(email)}
                  aria-label={`Copy ${email}`}
                  title="Copy email address"
                >
                  <Copy size={16} aria-hidden="true" />
                </button>
                {copiedEmail === email && <span className="copied-tooltip" role="status">Copied</span>}
              </div>
            ))}
          </div>
        </div>

        <div className="contact-card">
          <div className="card-icon"><FileText size={28} aria-hidden="true" /></div>
          <div className="card-content">
            <h4>Curriculum vitae</h4>
            <p>
              <a href="/docs/cv.pdf" target="_blank" rel="noopener noreferrer">
                Download CV (PDF)
              </a>
            </p>
          </div>
        </div>

        <div className="contact-card">
          <div className="card-icon"><Globe size={28} aria-hidden="true" /></div>
          <div className="card-content">
            <h4>Research profiles</h4>
            <ul className="profile-list">
              {profiles.map((p) => (
                <li key={p.label}>
                  <a href={p.href} target="_blank" rel="noopener noreferrer">{p.label}</a>
                  {p.detail && <span className="profile-detail"> {p.detail}</span>}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
}
