# Nutritional Information Calculator Feature

## Overview

This feature adds comprehensive nutritional information tracking to recipes, allowing users to view detailed nutrition facts similar to standard food labels.

## 🎯 Features Implemented

### 1. Database Schema
- Added 8 nutrition columns to the `recipes` table:
  - `calories` (INTEGER) - Total calories per serving
  - `protein` (DECIMAL) - Protein in grams
  - `carbohydrates` (DECIMAL) - Carbohydrates in grams
  - `fat` (DECIMAL) - Fat in grams
  - `fiber` (DECIMAL) - Dietary fiber in grams
  - `sugar` (DECIMAL) - Sugar in grams
  - `sodium` (INTEGER) - Sodium in milligrams
  - `cholesterol` (INTEGER) - Cholesterol in milligrams

### 2. UI Components

#### NutritionLabel Component
- **Location**: `src/components/recipe/NutritionLabel.tsx`
- **Features**:
  - FDA-compliant nutrition facts label design
  - Automatic % Daily Value calculations
  - Only displays when nutrition data is available
  - Responsive design
  - Shows servings per recipe

#### Form Integration
- **Add Recipe Form**: Full nutrition input section with 8 fields
- **Edit Recipe Form**: Pre-populates existing nutrition data
- **Fields**:
  - Number inputs with appropriate min/max/step values
  - Helpful placeholders
  - Optional (not required)
  - Disabled during submission

### 3. Display Integration
- **Recipe Detail Page**: Shows nutrition label in left sidebar
- Appears below tags section
- Only renders if nutrition data exists
- Displays % Daily Values based on 2000 calorie diet

## 📦 Installation & Setup

### Step 1: Run Database Migration

Execute this SQL in your Supabase SQL Editor:

```sql
-- Add nutrition columns to recipes table
ALTER TABLE recipes ADD COLUMN IF NOT EXISTS calories INTEGER;
ALTER TABLE recipes ADD COLUMN IF NOT EXISTS protein DECIMAL(10,1);
ALTER TABLE recipes ADD COLUMN IF NOT EXISTS carbohydrates DECIMAL(10,1);
ALTER TABLE recipes ADD COLUMN IF NOT EXISTS fat DECIMAL(10,1);
ALTER TABLE recipes ADD COLUMN IF NOT EXISTS fiber DECIMAL(10,1);
ALTER TABLE recipes ADD COLUMN IF NOT EXISTS sugar DECIMAL(10,1);
ALTER TABLE recipes ADD COLUMN IF NOT EXISTS sodium INTEGER;
ALTER TABLE recipes ADD COLUMN IF NOT EXISTS cholesterol INTEGER;

-- Add comments
COMMENT ON COLUMN recipes.calories IS 'Calories per serving';
COMMENT ON COLUMN recipes.protein IS 'Protein in grams per serving';
COMMENT ON COLUMN recipes.carbohydrates IS 'Carbohydrates in grams per serving';
COMMENT ON COLUMN recipes.fat IS 'Fat in grams per serving';
COMMENT ON COLUMN recipes.fiber IS 'Dietary fiber in grams per serving';
COMMENT ON COLUMN recipes.sugar IS 'Sugar in grams per serving';
COMMENT ON COLUMN recipes.sodium IS 'Sodium in milligrams per serving';
COMMENT ON COLUMN recipes.cholesterol IS 'Cholesterol in milligrams per serving';
```

### Step 2: Restart Development Server

The TypeScript types and components are already in place. After running the migration, restart your dev server:

```bash
npm run dev
```

## 🎨 User Interface

### Add/Edit Recipe Form

The nutrition section appears between the Instructions and Tags sections:

```
┌─────────────────────────────────────┐
│ Nutrition Information (Optional)    │
├─────────────────────────────────────┤
│ Calories     Protein   Carbs    Fat │
│ [250    ]    [12    ]  [30  ]  [8  ]│
│                                      │
│ Fiber        Sugar     Sodium  Chol.│
│ [3      ]    [5     ]  [300 ] [20  ]│
│                                      │
│ 💡 Tip: Use nutrition calculators... │
└─────────────────────────────────────┘
```

### Recipe Detail Page

The nutrition label appears in the left sidebar:

```
┌────────────────────────────┐
│ Nutrition Facts            │
│ 4 servings per recipe      │
│ Serving size: 1 serving    │
├────────────────────────────┤
│ Amount per serving         │
│ Calories         250       │
├────────────────────────────┤
│                   % Daily* │
│ Total Fat 8g          10% │
│ Cholesterol 20mg       7% │
│ Sodium 300mg          13% │
│ Total Carbs 30g       11% │
│   Fiber 3g            11% │
│   Sugar 5g                 │
│ Protein 12g           24% │
└────────────────────────────┘
```

## 📊 Daily Value Calculations

The component automatically calculates % Daily Values based on FDA standards:

- **Total Fat**: 78g daily value
- **Cholesterol**: 300mg daily value
- **Sodium**: 2300mg daily value
- **Total Carbohydrate**: 275g daily value
- **Dietary Fiber**: 28g daily value
- **Protein**: 50g daily value

Sugar does not have a % Daily Value displayed (per FDA guidelines).

## 🔧 Technical Details

### Type Definitions

```typescript
// src/types/index.ts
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
```

### Component Usage

```typescript
import NutritionLabel from '../components/recipe/NutritionLabel';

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
```

## ✅ Testing Checklist

- [ ] Run database migration in Supabase
- [ ] Create a new recipe with nutrition info
- [ ] Verify nutrition label displays on recipe detail page
- [ ] Edit existing recipe and add nutrition info
- [ ] Verify % Daily Values calculate correctly
- [ ] Test with partial nutrition data (some fields empty)
- [ ] Test with no nutrition data (label should not appear)
- [ ] Check responsive design on mobile
- [ ] Verify form validation allows empty nutrition fields

## 🚀 Future Enhancements

Potential improvements for this feature:

1. **Nutrition-based Filtering**
   - Filter recipes by calorie range
   - Filter by dietary needs (low-carb, high-protein, etc.)
   - Filter by allergen information

2. **Automatic Calculation**
   - Integrate with nutrition APIs (USDA FoodData Central)
   - Auto-calculate nutrition from ingredients
   - Suggest ingredient substitutions for healthier options

3. **Dietary Labels**
   - Add badges: "Low Calorie", "High Protein", "Keto-Friendly"
   - Dietary restriction tags (gluten-free, dairy-free, etc.)
   - Health score or rating

4. **Meal Planning Integration**
   - Calculate total daily nutrition from meal plan
   - Track nutrition goals
   - Generate shopping lists with nutrition info

5. **Per-Ingredient Breakdown**
   - Show nutrition contribution per ingredient
   - Highlight most caloric ingredients
   - Suggest healthier alternatives

## 📚 Resources

Helpful tools for calculating nutrition:

- [MyFitnessPal](https://www.myfitnesspal.com/) - Food database and calculator
- [CalorieKing](https://www.calorieking.com/) - Nutrition information
- [USDA FoodData Central](https://fdc.nal.usda.gov/) - Official food nutrition database
- [Nutrition.gov](https://www.nutrition.gov/) - Nutrition information and tools

## 🐛 Troubleshooting

### Nutrition label not appearing
- Check if recipe has any nutrition data filled in
- Verify database migration ran successfully
- Check browser console for errors

### % Daily Values seem incorrect
- Ensure values are per serving, not per recipe
- Verify input units (mg vs g)
- Check that servings count is correct

### Form fields not saving
- Verify database migration added all columns
- Check network tab for API errors
- Ensure RLS policies allow updates

## 📝 Notes

- All nutrition values are **per serving**
- Nutrition information is **optional**
- Empty nutrition fields are stored as `NULL` in database
- The nutrition label uses standard FDA formatting
- % Daily Values are based on a 2,000 calorie diet

---

**Feature Added**: 2025-11-20
**Version**: 1.0.0
**Status**: ✅ Complete
