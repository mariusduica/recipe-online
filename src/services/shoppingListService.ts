import { supabase } from '../lib/supabase';

export interface ShoppingListItem {
  id: string;
  user_id: string;
  recipe_id?: string;
  recipe_name?: string;
  ingredient: string;
  quantity: string;
  checked: boolean;
  created_at: string;
}

// Get user's shopping list
export const getShoppingList = async (userId: string) => {
  const { data, error } = await supabase
    .from('shopping_list')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data as ShoppingListItem[];
};

// Add item to shopping list
export const addToShoppingList = async (item: {
  ingredient: string;
  quantity: string;
  recipe_id?: string;
  recipe_name?: string;
}) => {
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) throw new Error('User not authenticated');

  const { data, error } = await supabase
    .from('shopping_list')
    .insert([
      {
        user_id: user.id,
        ingredient: item.ingredient,
        quantity: item.quantity,
        recipe_id: item.recipe_id,
        recipe_name: item.recipe_name,
        checked: false,
      },
    ])
    .select()
    .single();

  if (error) throw error;
  return data as ShoppingListItem;
};

// Add recipe ingredients to shopping list
export const addRecipeToShoppingList = async (
  recipeId: string,
  recipeName: string,
  ingredients: string[]
) => {
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) throw new Error('User not authenticated');

  const items = ingredients.map((ingredient) => ({
    user_id: user.id,
    recipe_id: recipeId,
    recipe_name: recipeName,
    ingredient,
    quantity: '', // Ingredients already include quantity in the string
    checked: false,
  }));

  const { data, error } = await supabase
    .from('shopping_list')
    .insert(items)
    .select();

  if (error) throw error;
  return data as ShoppingListItem[];
};

// Toggle item checked status
export const toggleItemChecked = async (itemId: string, checked: boolean) => {
  const { data, error } = await supabase
    .from('shopping_list')
    .update({ checked })
    .eq('id', itemId)
    .select()
    .single();

  if (error) throw error;
  return data as ShoppingListItem;
};

// Delete item from shopping list
export const deleteShoppingListItem = async (itemId: string) => {
  const { error } = await supabase
    .from('shopping_list')
    .delete()
    .eq('id', itemId);

  if (error) throw error;
};

// Delete all checked items
export const deleteCheckedItems = async (userId: string) => {
  const { error } = await supabase
    .from('shopping_list')
    .delete()
    .eq('user_id', userId)
    .eq('checked', true);

  if (error) throw error;
};

// Clear entire shopping list
export const clearShoppingList = async (userId: string) => {
  const { error } = await supabase
    .from('shopping_list')
    .delete()
    .eq('user_id', userId);

  if (error) throw error;
};
