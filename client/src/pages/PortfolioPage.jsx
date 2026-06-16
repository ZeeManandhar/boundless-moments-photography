import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useMemo, useState } from 'react';
import CategoryFilters from '../components/CategoryFilters.jsx';
import CTA from '../components/CTA.jsx';
import Hero from '../components/Hero.jsx';
import PortfolioCard from '../components/PortfolioCard.jsx';
import { LoadingState } from '../components/StateBlocks.jsx';
import { imageSet } from '../data/demoData.js';
import useResource from '../services/useResource.js';

export default function PortfolioPage() {
  const [active, setActive] = useState('All');
  const { items, loading } = useResource('portfolio');
  const filtered = useMemo(
    () => (active === 'All' ? items : items.filter((item) => item.category === active)),
    [active, items]
  );

  return (
    <>
      <Hero
        eyebrow="Portfolio"
        title="Our Work."
        gold="Your Story."
        copy="A collection of moments we've captured for amazing people and unforgettable stories."
        image={imageSet.heroMountain}
      />
      <CategoryFilters active={active} onChange={setActive} withSort />
      <section className="container content-section">
        {loading ? (
          <LoadingState />
        ) : (
          <div className="portfolio-grid">
            {filtered.map((item) => (
              <PortfolioCard key={item._id} item={item} />
            ))}
          </div>
        )}
        <div className="pagination">
          <button type="button" aria-label="Previous page">
            <ChevronLeft size={18} />
          </button>
          <button type="button" className="active">
            1
          </button>
          <button type="button">2</button>
          <button type="button">3</button>
          <button type="button" aria-label="Next page">
            <ChevronRight size={18} />
          </button>
        </div>
      </section>
      <CTA />
    </>
  );
}
