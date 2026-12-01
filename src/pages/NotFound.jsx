import { Link } from "react-router-dom";
import Section from "../components/Section.jsx";

export default function NotFound() {
  return (
    <Section title="Page not found" lead="The page you are looking for does not exist or has moved." narrow>
      <p><Link to="/">Return to the home page</Link></p>
    </Section>
  );
}
