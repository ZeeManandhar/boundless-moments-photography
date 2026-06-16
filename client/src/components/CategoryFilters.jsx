import { categories } from '../data/demoData.js';

export default function CategoryFilters({ active, onChange, withSort = false }) {
  return (
    <div className="filter-bar container">
      <div className="filter-list">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className={active === category ? 'active' : ''}
            onClick={() => onChange(category)}
          >
            {category}
          </button>
        ))}
      </div>
      {withSort && (
        <select aria-label="Sort images">
          <option>Sort by latest</option>
          <option>Sort by title</option>
          <option>Sort by category</option>
        </select>
      )}
    </div>
  );
}
