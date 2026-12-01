export default function ImageGrid({ items }) {
  return (
    <div className="gallery">
      {items.map((it) => (
        <figure key={it.id} className="gallery-item">
          <img src={it.img} alt={it.caption} loading="lazy" decoding="async" />
          {it.caption && <figcaption>{it.caption}</figcaption>}
        </figure>
      ))}
    </div>
  );
}
