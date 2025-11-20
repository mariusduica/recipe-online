import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button, Card, LoadingSpinner, StarRating } from '../components/common';
import { getRecipes } from '../services/recipeService';
import { getRatingStats } from '../services/reviewService';
import type { Recipe } from '../types';

const Home = () => {
  const [featuredRecipes, setFeaturedRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(true);
  const [recipeRatings, setRecipeRatings] = useState<Record<string, { average: number; count: number }>>({});
  const [totalRecipes, setTotalRecipes] = useState(0);
  const [totalReviews, setTotalReviews] = useState(0);

  useEffect(() => {
    loadFeaturedRecipes();
  }, []);

  const loadFeaturedRecipes = async () => {
    try {
      setLoading(true);
      // Get all recipes to get total count
      const recipes = await getRecipes();
      setTotalRecipes(recipes.length);

      const featured = recipes.slice(0, 6);
      setFeaturedRecipes(featured);

      // Load ratings for each recipe and calculate total reviews
      const ratings: Record<string, { average: number; count: number }> = {};
      let reviewCount = 0;

      await Promise.all(
        recipes.map(async (recipe) => {
          const stats = await getRatingStats(recipe.id);
          ratings[recipe.id] = stats;
          reviewCount += stats.count;
        })
      );

      setRecipeRatings(ratings);
      setTotalReviews(reviewCount);
    } catch (error) {
      console.error('Error loading featured recipes:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
          Welcome to RecipeHub
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-6">
          Discover amazing recipes, share your culinary creations, and connect
          with food lovers around the world.
        </p>
        <div className="flex items-center justify-center space-x-4">
          <Link to="/recipes">
            <Button size="large">Explore Recipes</Button>
          </Link>
          <Link to="/signup">
            <Button variant="outline" size="large">
              Get Started
            </Button>
          </Link>
        </div>
      </div>

      {/* Features Section using Card component */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        <Link to="/recipes">
          <Card hoverable>
            <Card.Content className="text-center">
              <div className="text-4xl mb-4">🔍</div>
              <Card.Title>Discover Recipes</Card.Title>
              <Card.Description>
                {totalRecipes > 0
                  ? `Browse ${totalRecipes} ${totalRecipes === 1 ? 'recipe' : 'recipes'} from different cuisines and categories.`
                  : 'Browse recipes from different cuisines and categories.'}
              </Card.Description>
            </Card.Content>
          </Card>
        </Link>

        <Link to="/recipe/new">
          <Card hoverable>
            <Card.Content className="text-center">
              <div className="text-4xl mb-4">✍️</div>
              <Card.Title>Share Your Recipes</Card.Title>
              <Card.Description>
                Upload your favorite recipes and share them with the community.
              </Card.Description>
            </Card.Content>
          </Card>
        </Link>

        <Link to="/recipes">
          <Card hoverable>
            <Card.Content className="text-center">
              <div className="text-4xl mb-4">⭐</div>
              <Card.Title>Rate & Review</Card.Title>
              <Card.Description>
                {totalReviews > 0
                  ? `Rate recipes, leave reviews, and save your favorites. ${totalReviews} ${totalReviews === 1 ? 'review' : 'reviews'} shared so far!`
                  : 'Rate recipes, leave reviews, and save your favorites.'}
              </Card.Description>
            </Card.Content>
          </Card>
        </Link>
      </div>

      {/* Featured Recipes Section */}
      <div className="mb-12">
        <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
          Featured Recipes
        </h2>

        {loading ? (
          <div className="flex justify-center py-12">
            <LoadingSpinner />
          </div>
        ) : featuredRecipes.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600 mb-6">
              No recipes yet! Be the first to share your favorite recipe.
            </p>
            <Link to="/recipe/new">
              <Button>Create First Recipe</Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredRecipes.map((recipe) => {
              const totalTime = recipe.prep_time + recipe.cook_time;
              const rating = recipeRatings[recipe.id];

              return (
                <Link key={recipe.id} to={`/recipe/${recipe.id}`}>
                  <Card hoverable>
                    {recipe.image_url ? (
                      <img
                        src={recipe.image_url}
                        alt={recipe.title}
                        className="h-48 w-full object-cover"
                      />
                    ) : (
                      <div className="h-48 bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center">
                        <span className="text-6xl">🍳</span>
                      </div>
                    )}
                    <Card.Content>
                      <Card.Title className="mb-2 line-clamp-1">
                        {recipe.title}
                      </Card.Title>
                      <Card.Description className="mb-4 line-clamp-2">
                        {recipe.description}
                      </Card.Description>

                      {rating && rating.average > 0 && (
                        <div className="mb-3">
                          <StarRating
                            rating={rating.average}
                            size="sm"
                            readonly
                            showCount
                            count={rating.count}
                          />
                        </div>
                      )}

                      <div className="flex items-center justify-between text-sm text-gray-500">
                        <span>⏱️ {totalTime} min</span>
                        <span className="px-2 py-1 bg-gray-100 rounded text-xs">
                          {recipe.cuisine}
                        </span>
                      </div>
                    </Card.Content>
                  </Card>
                </Link>
              );
            })}
          </div>
        )}

        {featuredRecipes.length > 0 && (
          <div className="text-center mt-8">
            <Link to="/recipes">
              <Button variant="outline">View All Recipes</Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
