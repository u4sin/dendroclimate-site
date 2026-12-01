import Section from "../components/Section.jsx";
import { profile, collaborators } from "../data.js";

export default function Aboutme() {
  return (
    <Section title="About" narrow>
      <div className="about-header">
        <img src={profile.photo} alt={profile.name} className="about-photo" width="160" height="144" />
        <div>
          <p className="about-name">{profile.name}</p>
          <p className="intro-cred">{profile.credentials}</p>
        </div>
      </div>
      <div className="prose">
        <p>
          My research integrates dendroclimatology, climate modelling, and atmospheric circulation studies to
          understand hydroclimate variability in the Western Himalayas. I combine tree-ring data with observational
          records and climate simulations to reconstruct long-term precipitation histories and investigate the
          dynamics of Western Disturbances. This work helps me assess how large-scale teleconnections and future
          warming will affect regional water security.
        </p>
      </div>

      <h2 className="subheading">Collaborators</h2>
      <ul className="people-list">
        {collaborators.map((p) => (
          <li key={p.name}>
            <a href={p.href} target="_blank" rel="noopener noreferrer">{p.name}</a>
            {p.note && <span className="people-note"> ({p.note})</span>}
            <span className="people-role">{p.role}</span>
          </li>
        ))}
      </ul>
    </Section>
  );
}
