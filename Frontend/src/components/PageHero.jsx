export default function PageHero({ badge, title, subtitle }) {
  return (
    <section className="page-hero">
      <div className="container">
        {badge && <span className="badge">{badge}</span>}
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
    </section>
  );
}