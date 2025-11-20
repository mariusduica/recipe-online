import { useState } from 'react';
import type { Category, Cuisine, Difficulty, RecipeFilters } from '../../types';
import Button from '../common/Button';

interface FilterPanelProps {
  onFilterChange: (filters: RecipeFilters) => void;
  initialFilters?: RecipeFilters;
}

const FilterPanel = ({
  onFilterChange,
  initialFilters = {},
}: FilterPanelProps) => {
  const [filters, setFilters] = useState<RecipeFilters>(initialFilters);
  const [isExpanded, setIsExpanded] = useState(false);

  const categories: Category[] = [
    'Breakfast',
    'Lunch',
    'Dinner',
    'Dessert',
    'Snacks',
    'Beverages',
  ];

  const cuisines: Cuisine[] = [
    'Italian',
    'Mexican',
    'Asian',
    'American',
    'Mediterranean',
    'Indian',
    'French',
    'Other',
  ];

  const difficulties: Difficulty[] = ['Easy', 'Medium', 'Hard'];

  const timeRanges = [
    { label: 'Under 15 min', value: 15 },
    { label: '15-30 min', value: 30 },
    { label: '30-60 min', value: 60 },
    { label: 'Over 1 hour', value: 999 },
  ];

  const handleFilterChange = (key: keyof RecipeFilters, value: any) => {
    const newFilters = {
      ...filters,
      [key]: filters[key] === value ? undefined : value,
    };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const clearAllFilters = () => {
    setFilters({});
    onFilterChange({});
  };

  const activeFilterCount = Object.values(filters).filter(Boolean).length;

  return (
    <div className="bg-white rounded-lg shadow-md p-4">
      {/* Filter Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-800 flex items-center">
          <svg
            className="w-5 h-5 mr-2"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"></path>
          </svg>
          Filters
          {activeFilterCount > 0 && (
            <span className="ml-2 bg-orange-500 text-white text-xs rounded-full px-2 py-0.5">
              {activeFilterCount}
            </span>
          )}
        </h3>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="md:hidden text-gray-600 hover:text-gray-800"
        >
          <svg
            className={`w-5 h-5 transform transition-transform ${
              isExpanded ? 'rotate-180' : ''
            }`}
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M19 9l-7 7-7-7"></path>
          </svg>
        </button>
      </div>

      {/* Filter Content */}
      <div
        className={`space-y-6 ${
          isExpanded ? 'block' : 'hidden'
        } md:block`}
      >
        {/* Category Filter */}
        <div>
          <h4 className="text-sm font-semibold text-gray-700 mb-2">
            Category
          </h4>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => handleFilterChange('category', category)}
                className={`px-3 py-1.5 rounded-full text-sm transition-colors ${
                  filters.category === category
                    ? 'bg-orange-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Cuisine Filter */}
        <div>
          <h4 className="text-sm font-semibold text-gray-700 mb-2">Cuisine</h4>
          <div className="flex flex-wrap gap-2">
            {cuisines.map((cuisine) => (
              <button
                key={cuisine}
                onClick={() => handleFilterChange('cuisine', cuisine)}
                className={`px-3 py-1.5 rounded-full text-sm transition-colors ${
                  filters.cuisine === cuisine
                    ? 'bg-orange-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {cuisine}
              </button>
            ))}
          </div>
        </div>

        {/* Difficulty Filter */}
        <div>
          <h4 className="text-sm font-semibold text-gray-700 mb-2">
            Difficulty
          </h4>
          <div className="flex flex-wrap gap-2">
            {difficulties.map((difficulty) => (
              <button
                key={difficulty}
                onClick={() => handleFilterChange('difficulty', difficulty)}
                className={`px-3 py-1.5 rounded-full text-sm transition-colors ${
                  filters.difficulty === difficulty
                    ? 'bg-orange-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {difficulty}
              </button>
            ))}
          </div>
        </div>

        {/* Cooking Time Filter */}
        <div>
          <h4 className="text-sm font-semibold text-gray-700 mb-2">
            Cooking Time
          </h4>
          <div className="flex flex-wrap gap-2">
            {timeRanges.map((range) => (
              <button
                key={range.value}
                onClick={() => handleFilterChange('maxCookTime', range.value)}
                className={`px-3 py-1.5 rounded-full text-sm transition-colors ${
                  filters.maxCookTime === range.value
                    ? 'bg-orange-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {range.label}
              </button>
            ))}
          </div>
        </div>

        {/* Clear Filters Button */}
        {activeFilterCount > 0 && (
          <div className="pt-4 border-t border-gray-200">
            <Button
              variant="outline"
              size="small"
              fullWidth
              onClick={clearAllFilters}
            >
              Clear All Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default FilterPanel;
