export default function AdminPlaceholderPage({ title }) {
  const label = title
    .split('-')
    .join(' ')
    .replace(/\b\w/g, (letter) => letter.toUpperCase());

  return (
    <div className="admin-page">
      <section className="admin-panel">
        <p className="eyebrow">Admin Module</p>
        <h2>{label}</h2>
        <p>
          This section is included in the admin navigation for assignment completeness. Extend it with
          project-specific fields when this module becomes part of the live workflow.
        </p>
      </section>
    </div>
  );
}
