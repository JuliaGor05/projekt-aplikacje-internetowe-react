export default function Hero({ title, description, ctaText }) {
  return (
    <section id="hero" className="hero-section">
      <div className="container hero-content">
        <h1>{title}</h1>
        <p>{description}</p>
        <a href="#games" className="btn btn-primary">
          {ctaText}
        </a>
      </div>
    </section>
  );
}