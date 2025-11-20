import { supabase } from '../lib/supabase';
import type { Recipe, RecipeFormData, RecipeFilters } from '../types';

// Get all recipes with optional filters
export const getRecipes = async (filters?: RecipeFilters) => {
  let query = supabase
    .from('recipes')
    .select(`
      *,
      author:profiles(id, username, avatar_url)
    `)
    .order('created_at', { ascending: false });

  // Apply filters
  if (filters?.category) {
    query = query.eq('category', filters.category);
  }
  if (filters?.cuisine) {
    query = query.eq('cuisine', filters.cuisine);
  }
  if (filters?.difficulty) {
    query = query.eq('difficulty', filters.difficulty);
  }
  if (filters?.maxCookTime) {
    // Filter by total time (prep_time + cook_time)
    query = query.lte('cook_time', filters.maxCookTime);
  }
  if (filters?.search) {
    // Search in title and description
    query = query.or(`title.ilike.%${filters.search}%,description.ilike.%${filters.search}%`);
  }

  const { data, error } = await query;

  if (error) throw error;
  return data as Recipe[];
};

// Get a single recipe by ID
export const getRecipeById = async (id: string) => {
  const { data, error } = await supabase
    .from('recipes')
    .select(`
      *,
      author:profiles(id, username, avatar_url)
    `)
    .eq('id', id)
    .single();

  if (error) throw error;
  return data as Recipe;
};

// Get recipes by author
export const getRecipesByAuthor = async (authorId: string) => {
  const { data, error } = await supabase
    .from('recipes')
    .select(`
      *,
      author:profiles(id, username, avatar_url)
    `)
    .eq('author_id', authorId)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data as Recipe[];
};

// Create a new recipe
export const createRecipe = async (recipe: RecipeFormData) => {
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) throw new Error('User not authenticated');

  const { data, error } = await supabase
    .from('recipes')
    .insert([
      {
        ...recipe,
        author_id: user.id,
      },
    ])
    .select(`
      *,
      author:profiles(id, username, avatar_url)
    `)
    .single();

  if (error) throw error;
  return data as Recipe;
};

// Update a recipe
export const updateRecipe = async (id: string, recipe: Partial<RecipeFormData>) => {
  const { data, error } = await supabase
    .from('recipes')
    .update(recipe)
    .eq('id', id)
    .select(`
      *,
      author:profiles(id, username, avatar_url)
    `)
    .single();

  if (error) throw error;
  return data as Recipe;
};

// Delete a recipe
export const deleteRecipe = async (id: string) => {
  const { error } = await supabase
    .from('recipes')
    .delete()
    .eq('id', id);

  if (error) throw error;
};

// Search recipes
export const searchRecipes = async (query: string) => {
  const { data, error } = await supabase
    .from('recipes')
    .select(`
      *,
      author:profiles(id, username, avatar_url)
    `)
    .or(`title.ilike.%${query}%,description.ilike.%${query}%,tags.cs.{${query}}`)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data as Recipe[];
};
