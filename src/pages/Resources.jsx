import Section from "../components/Section.jsx";
import { resources } from "../data.js";

// Hidden page (no route in App.jsx). Add entries to `resources` in data.js,
// then re-enable the route.
export default function Resources() {
  return (
    <Section title="Resources" lead="Data, code, and tools from my research.">
      <ul className="people-list">
        {resources.map((r) => (
          <li key={r.id}>
            <a href={r.href} target="_blank" rel="noopener noreferrer">{r.title}</a>
            <span className="people-role">{r.desc}</span>
          </li>
        ))}
      </ul>
    </Section>
  );
}
