import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import Section from "../components/Section";
import NotFound from "./NotFound";
import { getPost, formatDate } from "../lib/posts";
import { setMeta } from "../components/PageMeta";
import { postMeta } from "../seo";

export default function BlogPost() {
  const { slug } = useParams();
  const post = getPost(slug);
  useEffect(() => {
    if (post) {
      const m = postMeta(post);
      setMeta(m.title, m.description);
    }
  }, [post]);
  if (!post) return <NotFound />;

  return (
    <Section narrow>
      <article className="post">
        <p className="post-back"><Link to="/blog">All posts</Link></p>
        {post.status === "draft" && <p className="draft-badge">Draft: not published on the live site</p>}
        <h1 className="post-title">{post.title}</h1>
        <p className="post-meta">Pushpendra Pandey · {formatDate(post.date)}</p>
        {post.image && (
          <img className="post-image" src={post.image} alt={post.imageAlt || ""} />
        )}
        {/* Post bodies are my own Markdown files in src/posts, rendered at build time. */}
        <div className="post-body" dangerouslySetInnerHTML={{ __html: post.html }} />
      </article>
    </Section>
  );
}
