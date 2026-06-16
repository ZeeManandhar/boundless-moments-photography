export default function Hero({ eyebrow, title, gold, copy, image, align = 'left', compact = false }) {
  return (
    <section
      className={`page-hero ${align === 'center' ? 'page-hero-center' : ''} ${compact ? 'page-hero-compact' : ''}`}
      style={{ '--hero-image': `url("${image}")` }}
    >
      <div className="hero-overlay" />
      <div className="container hero-content">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1>
          {title}
          {gold && (
            <>
              <br />
              <span>{gold}</span>
            </>
          )}
        </h1>
        <div className="gold-rule" />
        {copy && <p>{copy}</p>}
      </div>
    </section>
  );
}
