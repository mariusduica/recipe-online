import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Button, Card, LoadingSpinner } from '../components/common';
import ReviewSection from '../components/review/ReviewSection';
import NutritionLabel from '../components/recipe/NutritionLabel';
import type { Recipe } from '../types';
import { getRecipeById, getRecipes, deleteRecipe } from '../services/recipeService';
import { isFavorite, addFavorite, removeFavorite } from '../services/favoriteService';
import { addRecipeToShoppingList } from '../services/shoppingListService';
import { useAuth } from '../context/AuthContext';

const RecipeDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [similarRecipes, setSimilarRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isFav, setIsFav] = useState(false);

  useEffect(() => {
    if (id) {
      loadRecipe();
      if (user) {
        checkFavorite();
      }
    }
  }, [id, user]);

  const loadRecipe = async () => {
    try {
      setLoading(true);
      const data = await getRecipeById(id!);
      setRecipe(data);

      // Load similar recipes
      const allRecipes = await getRecipes({
        cuisine: data.cuisine,
      });
      const similar = allRecipes
        .filter((r) => r.id !== data.id)
        .slice(0, 3);
      setSimilarRecipes(similar);

      setError('');
    } catch (err: any) {
      setError(err.message || 'Failed to load recipe');
      console.error('Error loading recipe:', err);
    } finally {
      setLoading(false);
    }
  };

  const checkFavorite = async () => {
    try {
      const fav = await isFavorite(id!);
      setIsFav(fav);
    } catch (err) {
      console.error('Error checking favorite:', err);
    }
  };

  const handleFavoriteToggle = async () => {
    if (!user) {
      alert('Please login to add favorites');
      return;
    }

    try {
      if (isFav) {
        await removeFavorite(id!);
        setIsFav(false);
      } else {
        await addFavorite(id!);
        setIsFav(true);
      }
    } catch (err: any) {
      console.error('Error toggling favorite:', err);
      alert(err.message || 'Failed to update favorite');
    }
  };

  const handleAddToShoppingList = async () => {
    if (!user) {
      alert('Please login to add items to shopping list');
      return;
    }

    if (!recipe) return;

    try {
      await addRecipeToShoppingList(recipe.id, recipe.title, recipe.ingredients);
      alert(`Added ${recipe.ingredients.length} ingredients to shopping list!`);
    } catch (err: any) {
      console.error('Error adding to shopping list:', err);
      alert(err.message || 'Failed to add to shopping list');
    }
  };

  const handleEditRecipe = () => {
    navigate(`/recipe/${id}/edit`);
  };

  const handleDeleteRecipe = async () => {
    if (!recipe || !user) return;

    if (!confirm('Are you sure you want to delete this recipe? This action cannot be undone.')) {
      return;
    }

    try {
      await deleteRecipe(recipe.id);
      alert('Recipe deleted successfully');
      navigate('/recipes');
    } catch (err: any) {
      console.error('Error deleting recipe:', err);
      alert(err.message || 'Failed to delete recipe');
    }
  };

  const isOwner = user && recipe && recipe.author_id === user.id;

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-16">
        <LoadingSpinner />
      </div>
    );
  }

  if (error || !recipe) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <div className="text-6xl mb-4">🔍</div>
        <h1 className="text-3xl font-bold text-gray-800 mb-4">
          Recipe Not Found
        </h1>
        <p className="text-gray-600 mb-6">
          {error || "Sorry, we couldn't find the recipe you're looking for."}
        </p>
        <Button onClick={() => navigate('/recipes')}>Browse Recipes</Button>
      </div>
    );
  }

  const totalTime = recipe.prep_time + recipe.cook_time;

  const difficultyColors = {
    Easy: 'bg-green-100 text-green-800',
    Medium: 'bg-yellow-100 text-yellow-800',
    Hard: 'bg-red-100 text-red-800',
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section with Image */}
      <div className="relative h-96 bg-gradient-to-br from-orange-400 to-red-500">
        {recipe.image_url ? (
          <img
            src={recipe.image_url}
            alt={recipe.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-9xl">🍳</span>
          </div>
        )}
        <div className="absolute inset-0 bg-black bg-opacity-30"></div>

        {/* Back Button */}
        <div className="absolute top-6 left-6">
          <Button
            variant="secondary"
            onClick={() => navigate('/recipes')}
            className="shadow-lg"
          >
            ← Back to Recipes
          </Button>
        </div>

        {/* Favorite Button */}
        <button
          onClick={handleFavoriteToggle}
          className="absolute top-6 right-6 bg-white rounded-full p-3 shadow-lg hover:scale-110 transition-transform"
          aria-label={isFav ? 'Remove from favorites' : 'Add to favorites'}
        >
          <svg
            className={`w-6 h-6 ${
              isFav ? 'fill-red-500 text-red-500' : 'text-gray-400'
            }`}
            fill={isFav ? 'currentColor' : 'none'}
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
      </div>

      {/* Recipe Content */}
      <div className="container mx-auto px-4 -mt-16 pb-12">
        {/* Recipe Header Card */}
        <Card className="mb-8">
          <Card.Content className="p-6 md:p-8">
            <div className="flex flex-wrap gap-2 mb-4">
              <span
                className={`px-3 py-1 rounded-full text-sm font-semibold ${
                  difficultyColors[recipe.difficulty]
                }`}
              >
                {recipe.difficulty}
              </span>
              <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                {recipe.cuisine}
              </span>
              {recipe.category && (
                <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-sm">
                  {recipe.category}
                </span>
              )}
            </div>

            <h1 className="text-4xl font-bold text-gray-800 mb-4">
              {recipe.title}
            </h1>

            <p className="text-lg text-gray-600 mb-6">{recipe.description}</p>

            {/* Recipe Meta Info */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div className="flex items-center space-x-2">
                <span className="text-2xl">⏱️</span>
                <div>
                  <p className="text-sm text-gray-500">Prep Time</p>
                  <p className="font-semibold">{recipe.prep_time} min</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-2xl">🍳</span>
                <div>
                  <p className="text-sm text-gray-500">Cook Time</p>
                  <p className="font-semibold">{recipe.cook_time} min</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-2xl">⏰</span>
                <div>
                  <p className="text-sm text-gray-500">Total Time</p>
                  <p className="font-semibold">{totalTime} min</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-2xl">🍽️</span>
                <div>
                  <p className="text-sm text-gray-500">Servings</p>
                  <p className="font-semibold">{recipe.servings}</p>
                </div>
              </div>
            </div>

            {/* Author Info */}
            {recipe.author && (
              <div className="flex items-center space-x-3 pt-6 border-t border-gray-200">
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                  <span className="text-xl">👤</span>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Recipe by</p>
                  <p className="font-semibold text-gray-800">
                    {recipe.author.username}
                  </p>
                </div>
              </div>
            )}
          </Card.Content>
        </Card>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Ingredients */}
          <div className="lg:col-span-1">
            <Card>
              <Card.Header>
                <Card.Title>Ingredients</Card.Title>
              </Card.Header>
              <Card.Content>
                <ul className="space-y-3">
                  {recipe.ingredients.map((ingredient, index) => (
                    <li
                      key={index}
                      className="flex items-start space-x-3 text-gray-700"
                    >
                      <span className="text-orange-500 mt-1">•</span>
                      <span>{ingredient}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <Button
                    variant="outline"
                    fullWidth
                    onClick={handleAddToShoppingList}
                  >
                    Add to Shopping List
                  </Button>
                </div>
              </Card.Content>
            </Card>

            {/* Tags */}
            {recipe.tags && recipe.tags.length > 0 && (
              <Card className="mt-6">
                <Card.Header>
                  <Card.Title>Tags</Card.Title>
                </Card.Header>
                <Card.Content>
                  <div className="flex flex-wrap gap-2">
                    {recipe.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </Card.Content>
              </Card>
            )}

            {/* Nutrition Facts */}
            <div className="mt-6">
              <NutritionLabel
                nutrition={{
                  calories: recipe.calories,
                  protein: recipe.protein,
                  carbohydrates: recipe.carbohydrates,
                  fat: recipe.fat,
                  fiber: recipe.fiber,
                  sugar: recipe.sugar,
                  sodium: recipe.sodium,
                  cholesterol: recipe.cholesterol,
                }}
                servings={recipe.servings}
              />
            </div>
          </div>

          {/* Instructions */}
          <div className="lg:col-span-2">
            <Card>
              <Card.Header>
                <Card.Title>Instructions</Card.Title>
              </Card.Header>
              <Card.Content>
                <ol className="space-y-6">
                  {recipe.instructions.map((instruction, index) => (
                    <li key={index} className="flex items-start space-x-4">
                      <span className="flex-shrink-0 w-8 h-8 bg-orange-500 text-white rounded-full flex items-center justify-center font-semibold">
                        {index + 1}
                      </span>
                      <p className="text-gray-700 pt-1">{instruction}</p>
                    </li>
                  ))}
                </ol>
              </Card.Content>
            </Card>

            {/* Action Buttons */}
            <div className="mt-6 flex flex-wrap gap-4">
              {isOwner && (
                <>
                  <Button onClick={handleEditRecipe}>
                    Edit Recipe
                  </Button>
                  <Button
                    variant="danger"
                    onClick={handleDeleteRecipe}
                  >
                    Delete Recipe
                  </Button>
                </>
              )}
              <Button variant="outline">Print Recipe</Button>
              <Button variant="outline">Share Recipe</Button>
              {!isOwner && (
                <Button variant="outline">Report Issue</Button>
              )}
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            Reviews & Ratings
          </h2>
          <ReviewSection recipeId={id!} />
        </div>

        {/* Similar Recipes Section */}
        {similarRecipes.length > 0 && (
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              Similar Recipes
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {similarRecipes.map((similarRecipe) => (
                <Link key={similarRecipe.id} to={`/recipe/${similarRecipe.id}`}>
                  <Card hoverable>
                    {similarRecipe.image_url ? (
                      <img
                        src={similarRecipe.image_url}
                        alt={similarRecipe.title}
                        className="h-40 w-full object-cover"
                      />
                    ) : (
                      <div className="h-40 bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center">
                        <span className="text-5xl">🍳</span>
                      </div>
                    )}
                    <Card.Content>
                      <Card.Title className="text-lg mb-2">
                        {similarRecipe.title}
                      </Card.Title>
                      <div className="flex items-center justify-between text-sm text-gray-500">
                        <span>
                          ⏱️{' '}
                          {similarRecipe.prep_time + similarRecipe.cook_time} min
                        </span>
                        <span className="text-orange-600">View Recipe →</span>
                      </div>
                    </Card.Content>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default RecipeDetail;
