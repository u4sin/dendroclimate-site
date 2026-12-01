// Lightweight YouTube embed without third-party player libraries.
function toEmbedUrl(url) {
  try {
    const u = new URL(url);
    if (u.hostname === "youtu.be") return `https://www.youtube-nocookie.com/embed${u.pathname}`;
    const id = u.searchParams.get("v");
    if (id) return `https://www.youtube-nocookie.com/embed/${id}`;
  } catch {
    /* fall through */
  }
  return url;
}

export default function VideoEmbed({ url, title = "Video" }) {
  return (
    <div className="card" style={{ overflow: "hidden" }}>
      <div style={{ position: "relative", paddingTop: "56.25%" }}>
        <iframe
          src={toEmbedUrl(url)}
          title={title}
          loading="lazy"
          allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: 0 }}
        />
      </div>
    </div>
  );
}
