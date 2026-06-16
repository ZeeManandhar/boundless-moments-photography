export default function SectionHeader({ eyebrow, title, copy, light = false }) {
  return (
    <div className={`section-header ${light ? 'section-header-light' : ''}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      {title && <h2>{title}</h2>}
      <div className="gold-rule centered" />
      {copy && <p>{copy}</p>}
    </div>
  );
}
