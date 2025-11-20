import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import RecipeList from '../components/recipe/RecipeList';
import { LoadingSpinner, Button } from '../components/common';
import type { Recipe } from '../types';
import { getFavorites, removeFavorite } from '../services/favoriteService';
import { useAuth } from '../context/AuthContext';

const Favorites = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    loadFavorites();
  }, [user, navigate]);

  const loadFavorites = async () => {
    if (!user) return;

    try {
      setLoading(true);
      const data = await getFavorites(user.id);
      // Extract recipes from favorites
      const recipesData = data
        .filter((fav) => fav.recipe)
        .map((fav) => fav.recipe!);
      setRecipes(recipesData);
      setFavoriteIds(recipesData.map((recipe) => recipe.id));
      setError('');
    } catch (err: any) {
      setError(err.message || 'Failed to load favorites');
      console.error('Error loading favorites:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleFavoriteToggle = async (recipeId: string) => {
    try {
      await removeFavorite(recipeId);
      setRecipes((prev) => prev.filter((recipe) => recipe.id !== recipeId));
      setFavoriteIds((prev) => prev.filter((id) => id !== recipeId));
    } catch (err: any) {
      console.error('Error removing favorite:', err);
      alert(err.message || 'Failed to remove favorite');
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <LoadingSpinner />
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="bg-red-50 border border-red-200 rounded p-6 text-center">
          <p className="text-red-600 text-lg font-semibold mb-2">Error Loading Favorites</p>
          <p className="text-red-500 mb-4">{error}</p>
          <button
            onClick={loadFavorites}
            className="bg-orange-500 text-white px-6 py-2 rounded-lg hover:bg-orange-600 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">My Favorite Recipes</h1>
        <p className="text-gray-600">
          Your collection of saved recipes. Remove favorites by clicking the heart icon.
        </p>
      </div>

      {/* Stats */}
      {recipes.length > 0 && (
        <div className="mb-6 flex items-center justify-between">
          <p className="text-sm text-gray-600">
            You have <strong>{recipes.length}</strong> favorite recipe{recipes.length !== 1 ? 's' : ''}
          </p>
        </div>
      )}

      {/* Recipe List */}
      {recipes.length === 0 ? (
        <div className="text-center py-16">
          <div className="text-6xl mb-4">❤️</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            No Favorite Recipes Yet
          </h2>
          <p className="text-gray-600 mb-8 max-w-md mx-auto">
            Start exploring recipes and click the heart icon to save your favorites here!
          </p>
          <Button onClick={() => navigate('/recipes')}>
            Browse Recipes
          </Button>
        </div>
      ) : (
        <RecipeList
          recipes={recipes}
          onFavoriteToggle={handleFavoriteToggle}
          favoriteIds={favoriteIds}
          emptyMessage="No favorite recipes found."
        />
      )}
    </div>
  );
};

export default Favorites;
