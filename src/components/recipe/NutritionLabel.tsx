import type { NutritionInfo } from '../../types';

interface NutritionLabelProps {
  nutrition: NutritionInfo;
  servings?: number;
}

export default function NutritionLabel({ nutrition, servings = 1 }: NutritionLabelProps) {
  // Check if any nutrition data exists
  const hasNutritionData = Object.values(nutrition).some(value => value !== undefined && value !== null);

  if (!hasNutritionData) {
    return null;
  }

  return (
    <div className="bg-white border-2 border-black p-2 max-w-sm">
      {/* Title */}
      <div className="border-b-8 border-black pb-1">
        <h3 className="text-3xl font-bold">Nutrition Facts</h3>
        {servings > 1 && (
          <p className="text-sm">{servings} servings per recipe</p>
        )}
        <p className="text-sm font-bold">Serving size: 1 serving</p>
      </div>

      {/* Calories */}
      {nutrition.calories !== undefined && (
        <div className="border-b-4 border-black py-1">
          <div className="flex justify-between items-end">
            <span className="text-sm font-bold">Amount per serving</span>
          </div>
          <div className="flex justify-between items-baseline">
            <span className="text-2xl font-bold">Calories</span>
            <span className="text-4xl font-bold">{nutrition.calories}</span>
          </div>
        </div>
      )}

      {/* Daily Value Header */}
      <div className="border-b-2 border-black text-right py-1">
        <span className="text-sm font-bold">% Daily Value*</span>
      </div>

      {/* Macronutrients */}
      <div className="text-sm">
        {/* Total Fat */}
        {nutrition.fat !== undefined && (
          <div className="flex justify-between border-b border-gray-400 py-1">
            <span>
              <span className="font-bold">Total Fat</span> {nutrition.fat}g
            </span>
            <span className="font-bold">{Math.round((nutrition.fat / 78) * 100)}%</span>
          </div>
        )}

        {/* Cholesterol */}
        {nutrition.cholesterol !== undefined && (
          <div className="flex justify-between border-b border-gray-400 py-1 pl-4">
            <span>Cholesterol {nutrition.cholesterol}mg</span>
            <span className="font-bold">{Math.round((nutrition.cholesterol / 300) * 100)}%</span>
          </div>
        )}

        {/* Sodium */}
        {nutrition.sodium !== undefined && (
          <div className="flex justify-between border-b border-gray-400 py-1">
            <span>
              <span className="font-bold">Sodium</span> {nutrition.sodium}mg
            </span>
            <span className="font-bold">{Math.round((nutrition.sodium / 2300) * 100)}%</span>
          </div>
        )}

        {/* Total Carbohydrate */}
        {nutrition.carbohydrates !== undefined && (
          <div className="flex justify-between border-b border-gray-400 py-1">
            <span>
              <span className="font-bold">Total Carbohydrate</span> {nutrition.carbohydrates}g
            </span>
            <span className="font-bold">{Math.round((nutrition.carbohydrates / 275) * 100)}%</span>
          </div>
        )}

        {/* Dietary Fiber */}
        {nutrition.fiber !== undefined && (
          <div className="flex justify-between border-b border-gray-400 py-1 pl-4">
            <span>Dietary Fiber {nutrition.fiber}g</span>
            <span className="font-bold">{Math.round((nutrition.fiber / 28) * 100)}%</span>
          </div>
        )}

        {/* Total Sugars */}
        {nutrition.sugar !== undefined && (
          <div className="flex justify-between border-b border-gray-400 py-1 pl-4">
            <span>Total Sugars {nutrition.sugar}g</span>
            <span></span>
          </div>
        )}

        {/* Protein */}
        {nutrition.protein !== undefined && (
          <div className="flex justify-between border-b-8 border-black py-1">
            <span>
              <span className="font-bold">Protein</span> {nutrition.protein}g
            </span>
            <span className="font-bold">{Math.round((nutrition.protein / 50) * 100)}%</span>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="text-xs pt-2 border-t border-gray-400 mt-2">
        <p className="mb-1">
          * The % Daily Value (DV) tells you how much a nutrient in a serving of food contributes to a daily diet.
          2,000 calories a day is used for general nutrition advice.
        </p>
      </div>
    </div>
  );
}
