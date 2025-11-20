import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import type { Recipe } from '../../types';
import Card from '../common/Card';
import { StarRating } from '../common';
import { getRatingStats } from '../../services/reviewService';

interface RecipeCardProps {
  recipe: Recipe;
  onFavoriteToggle?: (recipeId: string) => void;
  isFavorite?: boolean;
}

const RecipeCard = ({
  recipe,
  onFavoriteToggle,
  isFavorite = false,
}: RecipeCardProps) => {
  const [averageRating, setAverageRating] = useState(0);
  const [reviewCount, setReviewCount] = useState(0);
  const totalTime = recipe.prep_time + recipe.cook_time;

  const difficultyColors = {
    Easy: 'bg-green-100 text-green-800',
    Medium: 'bg-yellow-100 text-yellow-800',
    Hard: 'bg-red-100 text-red-800',
  };

  useEffect(() => {
    loadRating();
  }, [recipe.id]);

  const loadRating = async () => {
    try {
      const stats = await getRatingStats(recipe.id);
      setAverageRating(stats.average);
      setReviewCount(stats.count);
    } catch (err) {
      console.error('Error loading rating:', err);
    }
  };

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (onFavoriteToggle) {
      onFavoriteToggle(recipe.id);
    }
  };

  return (
    <Link to={`/recipe/${recipe.id}`}>
      <Card hoverable>
        {/* Recipe Image */}
        <div className="relative h-48 bg-gray-200 overflow-hidden">
          {recipe.image_url ? (
            <img
              src={recipe.image_url}
              alt={recipe.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-orange-400 to-red-500">
              <span className="text-6xl">🍳</span>
            </div>
          )}

          {/* Favorite Button */}
          {onFavoriteToggle && (
            <button
              onClick={handleFavoriteClick}
              className="absolute top-3 right-3 bg-white rounded-full p-2 shadow-md hover:scale-110 transition-transform"
              aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
            >
              <svg
                className={`w-5 h-5 ${
                  isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-400'
                }`}
                fill={isFavorite ? 'currentColor' : 'none'}
                strokeWidth="2"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                />
              </svg>
            </button>
          )}

          {/* Difficulty Badge */}
          <div className="absolute top-3 left-3">
            <span
              className={`px-2 py-1 rounded-full text-xs font-semibold ${
                difficultyColors[recipe.difficulty]
              }`}
            >
              {recipe.difficulty}
            </span>
          </div>
        </div>

        {/* Recipe Info */}
        <Card.Content>
          <div className="mb-2">
            <Card.Title className="text-lg line-clamp-1">
              {recipe.title}
            </Card.Title>
          </div>

          <Card.Description className="line-clamp-2 mb-3 min-h-[40px]">
            {recipe.description}
          </Card.Description>

          {/* Rating */}
          {averageRating > 0 && (
            <div className="mb-3">
              <StarRating
                rating={averageRating}
                size="sm"
                readonly
                showCount={reviewCount > 0}
                count={reviewCount}
              />
            </div>
          )}

          {/* Recipe Meta Info */}
          <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
            <div className="flex items-center space-x-1">
              <span>⏱️</span>
              <span>{totalTime} min</span>
            </div>
            <div className="flex items-center space-x-1">
              <span>🍽️</span>
              <span>{recipe.servings} servings</span>
            </div>
          </div>

          {/* Cuisine & Category */}
          <div className="flex items-center space-x-2">
            <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs">
              {recipe.cuisine}
            </span>
            {recipe.category && (
              <span className="px-2 py-1 bg-orange-100 text-orange-700 rounded text-xs">
                {recipe.category}
              </span>
            )}
          </div>

          {/* Author Info (if available) */}
          {recipe.author && (
            <div className="mt-3 pt-3 border-t border-gray-200 flex items-center text-sm text-gray-600">
              <span className="mr-1">👤</span>
              <span>{recipe.author.username}</span>
            </div>
          )}
        </Card.Content>
      </Card>
    </Link>
  );
};

export default RecipeCard;
