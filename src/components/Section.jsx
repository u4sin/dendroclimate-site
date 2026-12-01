export default function Section({ id, title, lead, children, narrow = false, as: Heading = "h1" }) {
  return (
    <section id={id} className="section">
      <div className={narrow ? "container container-narrow" : "container"}>
        {title && <Heading className="section-title">{title}</Heading>}
        {lead && <p className="lead">{lead}</p>}
        {children}
      </div>
    </section>
  );
}
