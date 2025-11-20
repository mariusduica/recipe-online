-- Migration: Add Nutritional Information to Recipes Table
-- Run this in your Supabase SQL Editor

-- Add nutrition columns to recipes table
ALTER TABLE recipes ADD COLUMN IF NOT EXISTS calories INTEGER;
ALTER TABLE recipes ADD COLUMN IF NOT EXISTS protein DECIMAL(10,1);
ALTER TABLE recipes ADD COLUMN IF NOT EXISTS carbohydrates DECIMAL(10,1);
ALTER TABLE recipes ADD COLUMN IF NOT EXISTS fat DECIMAL(10,1);
ALTER TABLE recipes ADD COLUMN IF NOT EXISTS fiber DECIMAL(10,1);
ALTER TABLE recipes ADD COLUMN IF NOT EXISTS sugar DECIMAL(10,1);
ALTER TABLE recipes ADD COLUMN IF NOT EXISTS sodium INTEGER;
ALTER TABLE recipes ADD COLUMN IF NOT EXISTS cholesterol INTEGER;

-- Add comment to document the schema
COMMENT ON COLUMN recipes.calories IS 'Calories per serving';
COMMENT ON COLUMN recipes.protein IS 'Protein in grams per serving';
COMMENT ON COLUMN recipes.carbohydrates IS 'Carbohydrates in grams per serving';
COMMENT ON COLUMN recipes.fat IS 'Fat in grams per serving';
COMMENT ON COLUMN recipes.fiber IS 'Dietary fiber in grams per serving';
COMMENT ON COLUMN recipes.sugar IS 'Sugar in grams per serving';
COMMENT ON COLUMN recipes.sodium IS 'Sodium in milligrams per serving';
COMMENT ON COLUMN recipes.cholesterol IS 'Cholesterol in milligrams per serving';
