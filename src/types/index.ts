// User Types
export interface User {
  id: string;
  email: string;
  username: string;
  avatar_url?: string;
  bio?: string;
  created_at: string;
}

export interface AuthUser {
  user: User | null;
  loading: boolean;
  error: string | null;
}

// Recipe Types
export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export type Category =
  | 'Breakfast'
  | 'Lunch'
  | 'Dinner'
  | 'Dessert'
  | 'Snacks'
  | 'Beverages';

export type Cuisine =
  | 'Italian'
  | 'Mexican'
  | 'Asian'
  | 'American'
  | 'Mediterranean'
  | 'Indian'
  | 'French'
  | 'Other';

// Nutrition Types
export interface NutritionInfo {
  calories?: number;
  protein?: number; // grams
  carbohydrates?: number; // grams
  fat?: number; // grams
  fiber?: number; // grams
  sugar?: number; // grams
  sodium?: number; // milligrams
  cholesterol?: number; // milligrams
}

export interface Recipe {
  id: string;
  title: string;
  description: string;
  image_url?: string;
  cuisine: Cuisine;
  category?: Category;
  difficulty: Difficulty;
  prep_time: number; // in minutes
  cook_time: number; // in minutes
  servings: number;
  ingredients: string[];
  instructions: string[];
  tags?: string[];
  author_id: string;
  author?: User;
  created_at: string;
  updated_at: string;
  // Nutrition information (per serving)
  calories?: number;
  protein?: number;
  carbohydrates?: number;
  fat?: number;
  fiber?: number;
  sugar?: number;
  sodium?: number;
  cholesterol?: number;
}

export interface RecipeFormData {
  title: string;
  description: string;
  image_url?: string;
  cuisine: Cuisine;
  category?: Category;
  difficulty: Difficulty;
  prep_time: number;
  cook_time: number;
  servings: number;
  ingredients: string[];
  instructions: string[];
  tags?: string[];
  // Nutrition information (optional)
  calories?: number;
  protein?: number;
  carbohydrates?: number;
  fat?: number;
  fiber?: number;
  sugar?: number;
  sodium?: number;
  cholesterol?: number;
}

// Review Types
export interface Review {
  id: string;
  recipe_id: string;
  user_id: string;
  user?: User;
  rating: number; // 1-5
  comment: string;
  created_at: string;
}

export interface ReviewFormData {
  rating: number;
  comment: string;
}

// Favorite Types
export interface Favorite {
  id: string;
  user_id: string;
  recipe_id: string;
  recipe?: Recipe;
  created_at: string;
}

// Shopping List Types
export interface ShoppingListItem {
  id: string;
  ingredient: string;
  quantity: string;
  recipe_id?: string;
  recipe_name?: string;
  checked: boolean;
}

export interface ShoppingList {
  id: string;
  user_id: string;
  items: ShoppingListItem[];
  created_at: string;
  updated_at: string;
}

// Filter Types
export interface RecipeFilters {
  search?: string;
  category?: Category;
  cuisine?: Cuisine;
  difficulty?: Difficulty;
  maxCookTime?: number;
}

// API Response Types
export interface ApiResponse<T> {
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
}

// Auth Types
export interface LoginCredentials {
  email: string;
  password: string;
}

export interface SignupCredentials {
  email: string;
  password: string;
  username: string;
}

export interface AuthResponse {
  user: User;
  session: {
    access_token: string;
    refresh_token: string;
  };
}
