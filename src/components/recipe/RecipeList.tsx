import type { Recipe } from '../../types';
import RecipeCard from './RecipeCard';
import { RecipeCardSkeleton } from '../common/LoadingSpinner';

interface RecipeListProps {
  recipes: Recipe[];
  isLoading?: boolean;
  onFavoriteToggle?: (recipeId: string) => void;
  favoriteIds?: string[];
  emptyMessage?: string;
}

const RecipeList = ({
  recipes,
  isLoading = false,
  onFavoriteToggle,
  favoriteIds = [],
  emptyMessage = 'No recipes found.',
}: RecipeListProps) => {
  // Show loading skeletons
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <RecipeCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  // Show empty state
  if (recipes.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">🔍</div>
        <h3 className="text-xl font-semibold text-gray-700 mb-2">
          {emptyMessage}
        </h3>
        <p className="text-gray-500">
          Try adjusting your search or filters to find what you're looking for.
        </p>
      </div>
    );
  }

  // Show recipe grid
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {recipes.map((recipe) => (
        <RecipeCard
          key={recipe.id}
          recipe={recipe}
          onFavoriteToggle={onFavoriteToggle}
          isFavorite={favoriteIds.includes(recipe.id)}
        />
      ))}
    </div>
  );
};

export default RecipeList;
