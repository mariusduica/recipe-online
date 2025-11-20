import { supabase } from '../lib/supabase';
import type { Favorite } from '../types';

// Get user's favorites
export const getFavorites = async (userId: string) => {
  const { data, error } = await supabase
    .from('favorites')
    .select(`
      *,
      recipe:recipes(
        *,
        author:profiles(id, username, avatar_url)
      )
    `)
    .eq('user_id', userId)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data as Favorite[];
};

// Add a recipe to favorites
export const addFavorite = async (recipeId: string) => {
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) throw new Error('User not authenticated');

  const { data, error } = await supabase
    .from('favorites')
    .insert([
      {
        user_id: user.id,
        recipe_id: recipeId,
      },
    ])
    .select()
    .single();

  if (error) throw error;
  return data;
};

// Remove a recipe from favorites
export const removeFavorite = async (recipeId: string) => {
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) throw new Error('User not authenticated');

  const { error } = await supabase
    .from('favorites')
    .delete()
    .eq('user_id', user.id)
    .eq('recipe_id', recipeId);

  if (error) throw error;
};

// Check if a recipe is favorited by the current user
export const isFavorite = async (recipeId: string) => {
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) return false;

  const { data, error } = await supabase
    .from('favorites')
    .select('id')
    .eq('user_id', user.id)
    .eq('recipe_id', recipeId)
    .single();

  if (error && error.code !== 'PGRST116') throw error; // PGRST116 is "not found"
  return !!data;
};

// Get favorite IDs for current user
export const getFavoriteIds = async () => {
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) return [];

  const { data, error } = await supabase
    .from('favorites')
    .select('recipe_id')
    .eq('user_id', user.id);

  if (error) throw error;
  return data.map((fav) => fav.recipe_id);
};
