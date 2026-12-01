import { Link } from "react-router-dom";
import Section from "../components/Section";
import { getPosts, formatDate } from "../lib/posts";

export default function Blog() {
  const posts = getPosts();

  return (
    <Section
      title="Blog"
      lead="I write here about Himalayan climate, tree rings and the atmosphere, for readers within and beyond the research community."
    >
      {posts.length === 0 ? (
        <p className="blog-empty">The first posts are in preparation.</p>
      ) : (
        <div className="blog-grid">
          {posts.map((post) => (
            <Link key={post.slug} to={`/blog/${post.slug}`} className="blog-card blog-card-link">
              {post.status === "draft" && <span className="draft-badge">Draft: local preview only</span>}
              <h3 className="blog-title">{post.title}</h3>
              <p className="blog-meta">{formatDate(post.date)}</p>
              <p className="blog-subtitle">{post.summary}</p>
              <span className="read-more-btn" aria-hidden="true">Read post</span>
            </Link>
          ))}
        </div>
      )}
    </Section>
  );
}
