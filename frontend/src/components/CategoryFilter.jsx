import { CATEGORIES } from '../utils/formatters';

export default function CategoryFilter({ selectedCategory, onSelectCategory }) {
  const filterOptions = ['All', ...CATEGORIES];

  return (
    <div className="filter-bar" role="group" aria-label="Filter expenses by category">
      {filterOptions.map((category) => {
        const isActive = selectedCategory === category;
        return (
          <button
            key={category}
            type="button"
            className={`filter-chip ${isActive ? 'is-active' : ''}`}
            aria-pressed={isActive}
            onClick={() => onSelectCategory(category)}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}
