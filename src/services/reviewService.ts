import { supabase } from '../lib/supabase';
import type { Review, ReviewFormData } from '../types';

// Get reviews for a recipe
export const getReviewsByRecipe = async (recipeId: string) => {
  const { data, error } = await supabase
    .from('reviews')
    .select(`
      *,
      user:profiles(id, username, avatar_url)
    `)
    .eq('recipe_id', recipeId)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data as Review[];
};

// Add a review
export const addReview = async (review: { recipe_id: string; rating: number; comment: string }) => {
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) throw new Error('User not authenticated');

  const { data, error } = await supabase
    .from('reviews')
    .insert([
      {
        recipe_id: review.recipe_id,
        user_id: user.id,
        rating: review.rating,
        comment: review.comment,
      },
    ])
    .select(`
      *,
      user:profiles(id, username, avatar_url)
    `)
    .single();

  if (error) throw error;
  return data as Review;
};

// Update a review
export const updateReview = async (reviewId: string, review: ReviewFormData) => {
  const { data, error } = await supabase
    .from('reviews')
    .update({
      rating: review.rating,
      comment: review.comment,
    })
    .eq('id', reviewId)
    .select(`
      *,
      user:profiles(id, username, avatar_url)
    `)
    .single();

  if (error) throw error;
  return data as Review;
};

// Delete a review
export const deleteReview = async (reviewId: string) => {
  const { error } = await supabase
    .from('reviews')
    .delete()
    .eq('id', reviewId);

  if (error) throw error;
};

// Get average rating for a recipe
export const getAverageRating = async (recipeId: string) => {
  const { data, error } = await supabase
    .from('reviews')
    .select('rating')
    .eq('recipe_id', recipeId);

  if (error) throw error;

  if (!data || data.length === 0) return 0;

  const sum = data.reduce((acc, review) => acc + review.rating, 0);
  return sum / data.length;
};

// Get user's review for a recipe
export const getUserReview = async (recipeId: string, userId: string) => {
  const { data, error } = await supabase
    .from('reviews')
    .select(`
      *,
      user:profiles(id, username, avatar_url)
    `)
    .eq('recipe_id', recipeId)
    .eq('user_id', userId)
    .single();

  if (error && error.code !== 'PGRST116') throw error; // PGRST116 is "not found"
  return data as Review | null;
};

// Get rating stats (average and count) for a recipe
export const getRatingStats = async (recipeId: string) => {
  const { data, error } = await supabase
    .from('reviews')
    .select('rating')
    .eq('recipe_id', recipeId);

  if (error) throw error;

  if (!data || data.length === 0) {
    return { average: 0, count: 0 };
  }

  const sum = data.reduce((acc, review) => acc + review.rating, 0);
  return {
    average: sum / data.length,
    count: data.length,
  };
};
