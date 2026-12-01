import { Fragment } from "react";
import Section from "../components/Section";
import {
  MY_NAME,
  journalArticles,
  accepted,
  bookChapters,
  underReview,
} from "../data/publications.js";

// "A, B, C, & D" with my own name in bold. "et al." is appended without "&".
function Authors({ list }) {
  const etAl = list[list.length - 1] === "et al.";
  const names = etAl ? list.slice(0, -1) : list;
  return (
    <span className="pub-authors">
      {names.map((n, i) => {
        let sep = "";
        if (i > 0) sep = !etAl && i === names.length - 1 ? ", & " : ", ";
        return (
          <Fragment key={i}>
            {sep}
            {n === MY_NAME ? <strong>{n}</strong> : n}
          </Fragment>
        );
      })}
      {etAl && ", et al."}
    </span>
  );
}

function Doi({ doi }) {
  if (!doi) return null;
  return (
    <>
      {" "}
      <a className="pub-doi" href={`https://doi.org/${doi}`} target="_blank" rel="noopener noreferrer">
        https://doi.org/{doi}
      </a>
    </>
  );
}

function Article({ p }) {
  return (
    <li className="pub-entry">
      <Authors list={p.authors} /> ({p.year}). {p.title}. <em>{p.journal}</em>
      {p.volume && <>, <em>{p.volume}</em></>}
      {p.article && <>, {p.article}</>}
      {p.note && <> ({p.note.toLowerCase()})</>}.
      <Doi doi={p.doi} />
    </li>
  );
}

function Chapter({ p }) {
  return (
    <li className="pub-entry">
      <Authors list={p.authors} /> ({p.year}). {p.title}. In <em>{p.book}</em> (pp. {p.pages}). {p.publisher}.
      <Doi doi={p.doi} />
    </li>
  );
}

function Manuscript({ p }) {
  return (
    <li className="pub-entry">
      <Authors list={p.authors} />{p.authors[p.authors.length - 1] === "et al." ? " " : ". "}{p.title}. Under review.
    </li>
  );
}

export default function Publications() {
  const years = [...new Set(journalArticles.map((p) => p.year))].sort((a, b) => b - a);

  return (
    <Section title="Publications" lead="Journal articles, book chapters and manuscripts. My name is shown in bold." narrow>
      <h2 className="subheading">Journal articles</h2>
      {years.map((y) => (
        <div key={y} className="pub-year-group">
          <h3 className="pub-year">{y}</h3>
          <ul className="pub-list-plain">
            {journalArticles.filter((p) => p.year === y).map((p) => (
              <Article key={p.doi} p={p} />
            ))}
          </ul>
        </div>
      ))}

      <h2 className="subheading">Accepted</h2>
      <ul className="pub-list-plain">
        {accepted.map((p) => <Article key={p.title} p={p} />)}
      </ul>

      <h2 className="subheading">Book chapters</h2>
      <ul className="pub-list-plain">
        {bookChapters.map((p) => <Chapter key={p.doi} p={p} />)}
      </ul>

      <h2 className="subheading">Under review</h2>
      <ul className="pub-list-plain">
        {underReview.map((p) => <Manuscript key={p.title} p={p} />)}
      </ul>
    </Section>
  );
}
