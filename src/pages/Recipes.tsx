import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import RecipeList from '../components/recipe/RecipeList';
import SearchBar from '../components/search/SearchBar';
import FilterPanel from '../components/search/FilterPanel';
import { LoadingSpinner, Button } from '../components/common';
import type { RecipeFilters, Recipe } from '../types';
import { getRecipes } from '../services/recipeService';
import { getFavoriteIds, addFavorite, removeFavorite } from '../services/favoriteService';
import { useAuth } from '../context/AuthContext';

const Recipes = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<RecipeFilters>({});
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);

  // Load recipes and favorites on mount
  useEffect(() => {
    loadRecipes();
    if (user) {
      loadFavorites();
    }
  }, [user]);

  const loadRecipes = async () => {
    try {
      setLoading(true);
      const data = await getRecipes(filters);
      setRecipes(data);
      setError('');
    } catch (err: any) {
      setError(err.message || 'Failed to load recipes');
      console.error('Error loading recipes:', err);
    } finally {
      setLoading(false);
    }
  };

  const loadFavorites = async () => {
    try {
      const ids = await getFavoriteIds();
      setFavoriteIds(ids);
    } catch (err) {
      console.error('Error loading favorites:', err);
    }
  };

  // Reload recipes when filters change
  useEffect(() => {
    loadRecipes();
  }, [filters]);

  // Client-side search filtering (for better UX without hitting DB on every keystroke)
  const filteredRecipes = recipes.filter((recipe) => {
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      const matchesTitle = recipe.title.toLowerCase().includes(query);
      const matchesDescription = recipe.description.toLowerCase().includes(query);
      const matchesIngredients = recipe.ingredients.some((ing: string) =>
        ing.toLowerCase().includes(query)
      );
      if (!matchesTitle && !matchesDescription && !matchesIngredients) {
        return false;
      }
    }
    return true;
  });

  const handleFavoriteToggle = async (recipeId: string) => {
    if (!user) {
      alert('Please login to add favorites');
      return;
    }

    try {
      if (favoriteIds.includes(recipeId)) {
        await removeFavorite(recipeId);
        setFavoriteIds((prev) => prev.filter((id) => id !== recipeId));
      } else {
        await addFavorite(recipeId);
        setFavoriteIds((prev) => [...prev, recipeId]);
      }
    } catch (err: any) {
      console.error('Error toggling favorite:', err);
      alert(err.message || 'Failed to update favorite');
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
          <p className="text-red-600 text-lg font-semibold mb-2">Error Loading Recipes</p>
          <p className="text-red-500 mb-4">{error}</p>
          <button
            onClick={loadRecipes}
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
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-gray-800 mb-2">All Recipes</h1>
          <p className="text-gray-600">
            Discover delicious recipes from around the world. Use the search and
            filters to find exactly what you're looking for.
          </p>
        </div>
        {user && (
          <Button onClick={() => navigate('/recipe/new')}>
            + Create Recipe
          </Button>
        )}
      </div>

      {/* Search Bar */}
      <div className="mb-6">
        <SearchBar
          onSearch={setSearchQuery}
          placeholder="Search by recipe name, ingredient, or description..."
        />
      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Filters Sidebar */}
        <div className="lg:col-span-1">
          <FilterPanel onFilterChange={setFilters} initialFilters={filters} />
        </div>

        {/* Recipe Grid */}
        <div className="lg:col-span-3">
          {/* Results Count */}
          <div className="mb-4 flex items-center justify-between">
            <p className="text-sm text-gray-600">
              {filteredRecipes.length === recipes.length ? (
                <>
                  Showing all <strong>{filteredRecipes.length}</strong> recipes
                </>
              ) : (
                <>
                  Found <strong>{filteredRecipes.length}</strong> of{' '}
                  <strong>{recipes.length}</strong> recipes
                </>
              )}
            </p>
            {favoriteIds.length > 0 && (
              <p className="text-sm text-orange-600">
                ❤️ {favoriteIds.length} favorite
                {favoriteIds.length !== 1 ? 's' : ''}
              </p>
            )}
          </div>

          {/* Recipe List */}
          <RecipeList
            recipes={filteredRecipes}
            onFavoriteToggle={handleFavoriteToggle}
            favoriteIds={favoriteIds}
            emptyMessage={
              searchQuery || Object.keys(filters).length > 0
                ? 'No recipes match your search criteria.'
                : 'No recipes available yet. Be the first to add one!'
            }
          />
        </div>
      </div>
    </div>
  );
};

export default Recipes;
