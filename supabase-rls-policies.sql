-- ============================================
-- Row Level Security (RLS) Policies
-- These policies control who can access what data
-- ============================================

-- ============================================
-- 1. PROFILES TABLE POLICIES
-- ============================================

-- Enable RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- Everyone can view profiles
CREATE POLICY "Profiles are viewable by everyone"
  ON profiles FOR SELECT
  USING (true);

-- Users can update their own profile
CREATE POLICY "Users can update their own profile"
  ON profiles FOR UPDATE
  USING (auth.uid() = id);

-- Users can insert their own profile
CREATE POLICY "Users can insert their own profile"
  ON profiles FOR INSERT
  WITH CHECK (auth.uid() = id);

-- ============================================
-- 2. RECIPES TABLE POLICIES
-- ============================================

-- Enable RLS
ALTER TABLE recipes ENABLE ROW LEVEL SECURITY;

-- Everyone can view recipes
CREATE POLICY "Recipes are viewable by everyone"
  ON recipes FOR SELECT
  USING (true);

-- Authenticated users can create recipes
CREATE POLICY "Authenticated users can create recipes"
  ON recipes FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = author_id);

-- Users can update their own recipes
CREATE POLICY "Users can update their own recipes"
  ON recipes FOR UPDATE
  USING (auth.uid() = author_id);

-- Users can delete their own recipes
CREATE POLICY "Users can delete their own recipes"
  ON recipes FOR DELETE
  USING (auth.uid() = author_id);

-- ============================================
-- 3. REVIEWS TABLE POLICIES
-- ============================================

-- Enable RLS
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;

-- Everyone can view reviews
CREATE POLICY "Reviews are viewable by everyone"
  ON reviews FOR SELECT
  USING (true);

-- Authenticated users can create reviews
CREATE POLICY "Authenticated users can create reviews"
  ON reviews FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Users can update their own reviews
CREATE POLICY "Users can update their own reviews"
  ON reviews FOR UPDATE
  USING (auth.uid() = user_id);

-- Users can delete their own reviews
CREATE POLICY "Users can delete their own reviews"
  ON reviews FOR DELETE
  USING (auth.uid() = user_id);

-- ============================================
-- 4. FAVORITES TABLE POLICIES
-- ============================================

-- Enable RLS
ALTER TABLE favorites ENABLE ROW LEVEL SECURITY;

-- Users can view their own favorites
CREATE POLICY "Users can view their own favorites"
  ON favorites FOR SELECT
  USING (auth.uid() = user_id);

-- Users can add their own favorites
CREATE POLICY "Users can add their own favorites"
  ON favorites FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Users can delete their own favorites
CREATE POLICY "Users can delete their own favorites"
  ON favorites FOR DELETE
  USING (auth.uid() = user_id);

-- ============================================
-- 5. SHOPPING LISTS TABLE POLICIES
-- ============================================

-- Enable RLS
ALTER TABLE shopping_lists ENABLE ROW LEVEL SECURITY;

-- Users can view their own shopping list
CREATE POLICY "Users can view their own shopping list"
  ON shopping_lists FOR SELECT
  USING (auth.uid() = user_id);

-- Users can create their own shopping list
CREATE POLICY "Users can create their own shopping list"
  ON shopping_lists FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Users can update their own shopping list
CREATE POLICY "Users can update their own shopping list"
  ON shopping_lists FOR UPDATE
  USING (auth.uid() = user_id);

-- Users can delete their own shopping list
CREATE POLICY "Users can delete their own shopping list"
  ON shopping_lists FOR DELETE
  USING (auth.uid() = user_id);

-- ============================================
-- COMPLETED! Your RLS policies are set.
-- Security: Users can only modify their own data
-- ============================================
