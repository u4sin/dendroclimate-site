import Section from "../components/Section.jsx";
import { teaching, mentoring, talks, media } from "../data.js";

export default function TeachingOutreach() {
  return (
    <Section
      title="Teaching and outreach"
      lead="Teaching, mentoring students in tree-ring and climate research, and sharing that research beyond academia."
      narrow
    >
      <h2 className="subheading">Teaching</h2>
      <ul className="entry-list">
        {teaching.map((t) => (
          <li key={t.when + t.course}>
            <span className="entry-when">{t.when}</span>
            <div>
              <span className="entry-title">{t.role}, {t.course}</span>
              <span className="entry-meta">{t.place}{t.note ? `; ${t.note}` : ""}</span>
            </div>
          </li>
        ))}
      </ul>

      <h2 className="subheading">Mentoring</h2>
      <ul className="entry-list">
        {mentoring.map((m) => (
          <li key={m.who}>
            <span className="entry-when">{m.when}</span>
            <div>
              <span className="entry-title">{m.who}</span>
              <span className="entry-meta">{m.role}</span>
              <span className="entry-text">{m.topic}</span>
            </div>
          </li>
        ))}
      </ul>

      <h2 className="subheading">Conference presentations</h2>
      <ul className="entry-list">
        {talks.map((t) => (
          <li key={t.title}>
            <span className="entry-when">{t.when}</span>
            <div>
              <span className="entry-title">{t.title}</span>
              <span className="entry-meta">{t.kind} · {t.event}</span>
            </div>
          </li>
        ))}
      </ul>

      <h2 className="subheading">In the media</h2>
      <ul className="entry-list">
        {media.map((m) => (
          <li key={m.href}>
            <span className="entry-when">{m.when}</span>
            <div>
              <a className="entry-title" href={m.href} target="_blank" rel="noopener noreferrer">{m.title}</a>
              <span className="entry-meta">{m.outlet}</span>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
