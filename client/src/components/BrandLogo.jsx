export default function BrandLogo({ dark = false }) {
  return (
    <div className={`brand-logo ${dark ? 'brand-logo-dark' : ''}`}>
      <span className="brand-script">Boundless Moments</span>
      <span className="brand-subtitle">Photography</span>
    </div>
  );
}
