import { Plus } from 'lucide-react';
import { useMemo, useState } from 'react';
import CategoryFilters from '../components/CategoryFilters.jsx';
import CTA from '../components/CTA.jsx';
import Hero from '../components/Hero.jsx';
import { LoadingState } from '../components/StateBlocks.jsx';
import { imageSet } from '../data/demoData.js';
import useResource from '../services/useResource.js';

export default function GalleryPage() {
  const [active, setActive] = useState('All');
  const [visibleCount, setVisibleCount] = useState(6);
  const { items, loading } = useResource('gallery');
  const filtered = useMemo(
    () => (active === 'All' ? items : items.filter((item) => item.category === active)),
    [active, items]
  );
  const visibleImages = filtered.slice(0, visibleCount);
  const canLoadMore = visibleCount < filtered.length;

  function handleFilterChange(category) {
    setActive(category);
    setVisibleCount(6);
  }

  return (
    <>
      <Hero
        eyebrow="Gallery"
        title="Visual Stories."
        gold="Timeless Beauty."
        copy="A curated collection of photographs that capture emotions, stories, and the beauty of every moment."
        image={imageSet.galleryHero}
      />
      <CategoryFilters active={active} onChange={handleFilterChange} withSort />
      <section className="container content-section">
        {loading ? (
          <LoadingState />
        ) : (
          <div className="masonry-grid">
            {visibleImages.map((item) => (
              <figure key={item._id} className={`masonry-item ${item.orientation || ''}`}>
                <img src={item.imageUrl} alt={item.title} />
                <figcaption>{item.title}</figcaption>
              </figure>
            ))}
          </div>
        )}
        {!loading && canLoadMore && (
          <div className="center-actions">
            <button
              className="btn btn-outline light-outline"
              type="button"
              onClick={() => setVisibleCount((count) => count + 3)}
            >
              <Plus size={17} /> Load More
            </button>
          </div>
        )}
      </section>
      <CTA title="See Something You Love?" />
    </>
  );
}
