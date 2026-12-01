import { Link } from "react-router-dom";
import Section from "../components/Section";
import { getPosts, formatDate } from "../lib/posts";

export default function Blog() {
  const posts = getPosts();

  return (
    <Section
      title="Blog"
      lead="I write here about Himalayan climate, tree rings and the atmosphere, for readers within and beyond the research community."
      narrow
    >
      {posts.length === 0 ? (
        <p className="muted">The first posts are in preparation.</p>
      ) : (
        <ul className="post-list post-list-full">
          {posts.map((post) => (
            <li key={post.slug}>
              {post.image && (
                <Link to={`/blog/${post.slug}`} className="post-list-thumb" tabIndex={-1} aria-hidden="true">
                  <img src={post.image} alt="" loading="lazy" decoding="async" />
                </Link>
              )}
              <div>
                {post.status === "draft" && <span className="draft-badge">Draft: local preview only</span>}
                <Link to={`/blog/${post.slug}`} className="post-list-title">{post.title}</Link>
                <span className="post-list-date">{formatDate(post.date)}</span>
                <p>{post.summary}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </Section>
  );
}
