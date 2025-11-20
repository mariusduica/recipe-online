import { useState, useEffect } from 'react';
import type { FormEvent } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Button, Card, ImageUpload, LoadingSpinner } from '../components/common';
import { getRecipeById, updateRecipe } from '../services/recipeService';
import { useAuth } from '../context/AuthContext';
import type { Category, Cuisine, Difficulty, Recipe } from '../types';

const EditRecipe = () => {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [recipe, setRecipe] = useState<Recipe | null>(null);

  // Form state
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<Category>('Dinner');
  const [cuisine, setCuisine] = useState<Cuisine>('American');
  const [difficulty, setDifficulty] = useState<Difficulty>('Medium');
  const [prepTime, setPrepTime] = useState('');
  const [cookTime, setCookTime] = useState('');
  const [servings, setServings] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [ingredients, setIngredients] = useState('');
  const [instructions, setInstructions] = useState('');
  const [tags, setTags] = useState('');

  // Nutrition state (optional)
  const [calories, setCalories] = useState('');
  const [protein, setProtein] = useState('');
  const [carbohydrates, setCarbohydrates] = useState('');
  const [fat, setFat] = useState('');
  const [fiber, setFiber] = useState('');
  const [sugar, setSugar] = useState('');
  const [sodium, setSodium] = useState('');
  const [cholesterol, setCholesterol] = useState('');

  useEffect(() => {
    if (!user || !id) {
      navigate('/login');
      return;
    }

    loadRecipe();
  }, [user, id, navigate]);

  const loadRecipe = async () => {
    if (!id) return;

    try {
      setLoading(true);
      const data = await getRecipeById(id);

      // Check if user is the author
      if (data.author_id !== user?.id) {
        setError('You do not have permission to edit this recipe');
        setLoading(false);
        return;
      }

      setRecipe(data);

      // Populate form fields
      setTitle(data.title);
      setDescription(data.description);
      setCategory(data.category || 'Dinner');
      setCuisine(data.cuisine);
      setDifficulty(data.difficulty);
      setPrepTime(data.prep_time.toString());
      setCookTime(data.cook_time.toString());
      setServings(data.servings.toString());
      setImageUrl(data.image_url || '');
      setIngredients(data.ingredients.join('\n'));
      setInstructions(data.instructions.join('\n'));
      setTags(data.tags?.join(', ') || '');

      // Populate nutrition fields
      setCalories(data.calories?.toString() || '');
      setProtein(data.protein?.toString() || '');
      setCarbohydrates(data.carbohydrates?.toString() || '');
      setFat(data.fat?.toString() || '');
      setFiber(data.fiber?.toString() || '');
      setSugar(data.sugar?.toString() || '');
      setSodium(data.sodium?.toString() || '');
      setCholesterol(data.cholesterol?.toString() || '');

      setError('');
    } catch (err: any) {
      setError(err.message || 'Failed to load recipe');
      console.error('Error loading recipe:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!user || !id) {
      setError('You must be logged in to edit a recipe');
      return;
    }

    // Validation
    if (!title.trim() || !description.trim()) {
      setError('Title and description are required');
      return;
    }

    if (!ingredients.trim() || !instructions.trim()) {
      setError('Ingredients and instructions are required');
      return;
    }

    const prepTimeNum = parseInt(prepTime);
    const cookTimeNum = parseInt(cookTime);
    const servingsNum = parseInt(servings);

    if (isNaN(prepTimeNum) || prepTimeNum < 0) {
      setError('Please enter a valid prep time');
      return;
    }

    if (isNaN(cookTimeNum) || cookTimeNum < 0) {
      setError('Please enter a valid cook time');
      return;
    }

    if (isNaN(servingsNum) || servingsNum < 1) {
      setError('Please enter a valid number of servings');
      return;
    }

    setSubmitting(true);

    try {
      // Parse ingredients and instructions (each line is an item)
      const ingredientsList = ingredients
        .split('\n')
        .map((i) => i.trim())
        .filter((i) => i.length > 0);

      const instructionsList = instructions
        .split('\n')
        .map((i) => i.trim())
        .filter((i) => i.length > 0);

      const tagsList = tags
        .split(',')
        .map((t) => t.trim())
        .filter((t) => t.length > 0);

      if (ingredientsList.length === 0) {
        setError('Please add at least one ingredient');
        setSubmitting(false);
        return;
      }

      if (instructionsList.length === 0) {
        setError('Please add at least one instruction step');
        setSubmitting(false);
        return;
      }

      // Parse nutrition values (optional)
      const caloriesNum = calories ? parseInt(calories) : undefined;
      const proteinNum = protein ? parseFloat(protein) : undefined;
      const carbohydratesNum = carbohydrates ? parseFloat(carbohydrates) : undefined;
      const fatNum = fat ? parseFloat(fat) : undefined;
      const fiberNum = fiber ? parseFloat(fiber) : undefined;
      const sugarNum = sugar ? parseFloat(sugar) : undefined;
      const sodiumNum = sodium ? parseInt(sodium) : undefined;
      const cholesterolNum = cholesterol ? parseInt(cholesterol) : undefined;

      const recipeData = {
        title: title.trim(),
        description: description.trim(),
        category,
        cuisine,
        difficulty,
        prep_time: prepTimeNum,
        cook_time: cookTimeNum,
        servings: servingsNum,
        image_url: imageUrl.trim() || undefined,
        ingredients: ingredientsList,
        instructions: instructionsList,
        tags: tagsList,
        // Nutrition info (optional)
        calories: caloriesNum,
        protein: proteinNum,
        carbohydrates: carbohydratesNum,
        fat: fatNum,
        fiber: fiberNum,
        sugar: sugarNum,
        sodium: sodiumNum,
        cholesterol: cholesterolNum,
      };

      await updateRecipe(id, recipeData);
      navigate(`/recipe/${id}`);
    } catch (err: any) {
      setError(err.message || 'Failed to update recipe');
      console.error('Error updating recipe:', err);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <LoadingSpinner />
      </div>
    );
  }

  if (error && !recipe) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="bg-red-50 border border-red-200 rounded p-6 text-center">
          <p className="text-red-600 text-lg font-semibold mb-2">Error</p>
          <p className="text-red-500 mb-4">{error}</p>
          <Button onClick={() => navigate('/recipes')}>
            Back to Recipes
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Edit Recipe</h1>
          <p className="text-gray-600">
            Update your recipe details
          </p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded p-4 mb-6">
            <p className="text-red-600">{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* Basic Information */}
          <Card className="mb-6">
            <Card.Header>
              <Card.Title>Basic Information</Card.Title>
            </Card.Header>
            <Card.Content className="space-y-4">
              <div>
                <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
                  Recipe Title *
                </label>
                <input
                  type="text"
                  id="title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="e.g., Classic Chocolate Chip Cookies"
                  required
                  disabled={submitting}
                />
              </div>

              <div>
                <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
                  Description *
                </label>
                <textarea
                  id="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="Brief description of your recipe..."
                  rows={3}
                  required
                  disabled={submitting}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
                    Category *
                  </label>
                  <select
                    id="category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value as Category)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    required
                    disabled={submitting}
                  >
                    <option value="Breakfast">Breakfast</option>
                    <option value="Lunch">Lunch</option>
                    <option value="Dinner">Dinner</option>
                    <option value="Dessert">Dessert</option>
                    <option value="Snacks">Snacks</option>
                    <option value="Beverages">Beverages</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="cuisine" className="block text-sm font-medium text-gray-700 mb-2">
                    Cuisine *
                  </label>
                  <select
                    id="cuisine"
                    value={cuisine}
                    onChange={(e) => setCuisine(e.target.value as Cuisine)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    required
                    disabled={submitting}
                  >
                    <option value="Italian">Italian</option>
                    <option value="Mexican">Mexican</option>
                    <option value="Asian">Asian</option>
                    <option value="American">American</option>
                    <option value="Mediterranean">Mediterranean</option>
                    <option value="Indian">Indian</option>
                    <option value="French">French</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="difficulty" className="block text-sm font-medium text-gray-700 mb-2">
                    Difficulty *
                  </label>
                  <select
                    id="difficulty"
                    value={difficulty}
                    onChange={(e) => setDifficulty(e.target.value as Difficulty)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    required
                    disabled={submitting}
                  >
                    <option value="Easy">Easy</option>
                    <option value="Medium">Medium</option>
                    <option value="Hard">Hard</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="prepTime" className="block text-sm font-medium text-gray-700 mb-2">
                    Prep Time (minutes) *
                  </label>
                  <input
                    type="number"
                    id="prepTime"
                    value={prepTime}
                    onChange={(e) => setPrepTime(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    placeholder="15"
                    min="0"
                    required
                    disabled={submitting}
                  />
                </div>

                <div>
                  <label htmlFor="cookTime" className="block text-sm font-medium text-gray-700 mb-2">
                    Cook Time (minutes) *
                  </label>
                  <input
                    type="number"
                    id="cookTime"
                    value={cookTime}
                    onChange={(e) => setCookTime(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    placeholder="30"
                    min="0"
                    required
                    disabled={submitting}
                  />
                </div>

                <div>
                  <label htmlFor="servings" className="block text-sm font-medium text-gray-700 mb-2">
                    Servings *
                  </label>
                  <input
                    type="number"
                    id="servings"
                    value={servings}
                    onChange={(e) => setServings(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    placeholder="4"
                    min="1"
                    required
                    disabled={submitting}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Recipe Image (optional)
                </label>
                <ImageUpload
                  onImageUploaded={setImageUrl}
                  currentImage={imageUrl}
                  disabled={submitting}
                />
                <p className="text-sm text-gray-500 mt-2">
                  Upload a photo of your finished dish (JPG, PNG, or WebP, max 5MB)
                </p>
              </div>
            </Card.Content>
          </Card>

          {/* Ingredients */}
          <Card className="mb-6">
            <Card.Header>
              <Card.Title>Ingredients</Card.Title>
            </Card.Header>
            <Card.Content>
              <div>
                <label htmlFor="ingredients" className="block text-sm font-medium text-gray-700 mb-2">
                  Ingredients List * (one per line)
                </label>
                <textarea
                  id="ingredients"
                  value={ingredients}
                  onChange={(e) => setIngredients(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent font-mono text-sm"
                  placeholder="2 cups all-purpose flour&#10;1 cup sugar&#10;1/2 cup butter, softened&#10;2 eggs&#10;1 tsp vanilla extract"
                  rows={10}
                  required
                  disabled={submitting}
                />
                <p className="text-sm text-gray-500 mt-1">
                  Enter each ingredient on a new line. Include measurements and preparation notes.
                </p>
              </div>
            </Card.Content>
          </Card>

          {/* Instructions */}
          <Card className="mb-6">
            <Card.Header>
              <Card.Title>Instructions</Card.Title>
            </Card.Header>
            <Card.Content>
              <div>
                <label htmlFor="instructions" className="block text-sm font-medium text-gray-700 mb-2">
                  Cooking Instructions * (one step per line)
                </label>
                <textarea
                  id="instructions"
                  value={instructions}
                  onChange={(e) => setInstructions(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent font-mono text-sm"
                  placeholder="Preheat oven to 350°F (175°C)&#10;In a large bowl, cream together butter and sugar&#10;Beat in eggs one at a time&#10;Mix in vanilla extract&#10;Gradually blend in flour"
                  rows={12}
                  required
                  disabled={submitting}
                />
                <p className="text-sm text-gray-500 mt-1">
                  Enter each step on a new line. Be clear and detailed.
                </p>
              </div>
            </Card.Content>
          </Card>

          {/* Nutrition Information */}
          <Card className="mb-6">
            <Card.Header>
              <Card.Title>Nutrition Information (Optional)</Card.Title>
              <p className="text-sm text-gray-600 mt-1">
                Add nutritional facts per serving to help users make informed choices
              </p>
            </Card.Header>
            <Card.Content>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label htmlFor="calories" className="block text-sm font-medium text-gray-700 mb-2">
                    Calories
                  </label>
                  <input
                    type="number"
                    id="calories"
                    value={calories}
                    onChange={(e) => setCalories(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    placeholder="250"
                    min="0"
                    disabled={submitting}
                  />
                </div>

                <div>
                  <label htmlFor="protein" className="block text-sm font-medium text-gray-700 mb-2">
                    Protein (g)
                  </label>
                  <input
                    type="number"
                    id="protein"
                    value={protein}
                    onChange={(e) => setProtein(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    placeholder="12"
                    min="0"
                    step="0.1"
                    disabled={submitting}
                  />
                </div>

                <div>
                  <label htmlFor="carbohydrates" className="block text-sm font-medium text-gray-700 mb-2">
                    Carbohydrates (g)
                  </label>
                  <input
                    type="number"
                    id="carbohydrates"
                    value={carbohydrates}
                    onChange={(e) => setCarbohydrates(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    placeholder="30"
                    min="0"
                    step="0.1"
                    disabled={submitting}
                  />
                </div>

                <div>
                  <label htmlFor="fat" className="block text-sm font-medium text-gray-700 mb-2">
                    Fat (g)
                  </label>
                  <input
                    type="number"
                    id="fat"
                    value={fat}
                    onChange={(e) => setFat(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    placeholder="8"
                    min="0"
                    step="0.1"
                    disabled={submitting}
                  />
                </div>

                <div>
                  <label htmlFor="fiber" className="block text-sm font-medium text-gray-700 mb-2">
                    Fiber (g)
                  </label>
                  <input
                    type="number"
                    id="fiber"
                    value={fiber}
                    onChange={(e) => setFiber(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    placeholder="3"
                    min="0"
                    step="0.1"
                    disabled={submitting}
                  />
                </div>

                <div>
                  <label htmlFor="sugar" className="block text-sm font-medium text-gray-700 mb-2">
                    Sugar (g)
                  </label>
                  <input
                    type="number"
                    id="sugar"
                    value={sugar}
                    onChange={(e) => setSugar(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    placeholder="5"
                    min="0"
                    step="0.1"
                    disabled={submitting}
                  />
                </div>

                <div>
                  <label htmlFor="sodium" className="block text-sm font-medium text-gray-700 mb-2">
                    Sodium (mg)
                  </label>
                  <input
                    type="number"
                    id="sodium"
                    value={sodium}
                    onChange={(e) => setSodium(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    placeholder="300"
                    min="0"
                    disabled={submitting}
                  />
                </div>

                <div>
                  <label htmlFor="cholesterol" className="block text-sm font-medium text-gray-700 mb-2">
                    Cholesterol (mg)
                  </label>
                  <input
                    type="number"
                    id="cholesterol"
                    value={cholesterol}
                    onChange={(e) => setCholesterol(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    placeholder="20"
                    min="0"
                    disabled={submitting}
                  />
                </div>
              </div>
              <p className="text-sm text-gray-500 mt-4">
                💡 Tip: Use nutrition calculators like MyFitnessPal or CalorieKing to calculate nutritional values
              </p>
            </Card.Content>
          </Card>

          {/* Tags */}
          <Card className="mb-6">
            <Card.Header>
              <Card.Title>Tags</Card.Title>
            </Card.Header>
            <Card.Content>
              <div>
                <label htmlFor="tags" className="block text-sm font-medium text-gray-700 mb-2">
                  Tags (optional, comma-separated)
                </label>
                <input
                  type="text"
                  id="tags"
                  value={tags}
                  onChange={(e) => setTags(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="healthy, quick, vegetarian, gluten-free"
                  disabled={submitting}
                />
                <p className="text-sm text-gray-500 mt-1">
                  Add tags to help others find your recipe
                </p>
              </div>
            </Card.Content>
          </Card>

          {/* Actions */}
          <div className="flex space-x-4">
            <Button type="submit" disabled={submitting}>
              {submitting ? 'Updating Recipe...' : 'Update Recipe'}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate(`/recipe/${id}`)}
              disabled={submitting}
            >
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditRecipe;
