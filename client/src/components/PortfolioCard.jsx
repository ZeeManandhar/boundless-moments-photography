import { Eye } from 'lucide-react';

export default function PortfolioCard({ item }) {
  return (
    <article className="portfolio-card">
      <img src={item.imageUrl} alt={item.title} />
      <div className="portfolio-card-body">
        <div>
          <h3>{item.title}</h3>
          <p>{item.category}</p>
        </div>
        <button className="plain-icon" type="button" aria-label={`View ${item.title}`}>
          <Eye size={18} />
        </button>
      </div>
    </article>
  );
}
