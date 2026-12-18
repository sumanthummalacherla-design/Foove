export type FoodPreferences = {
  foodType: string;
  cuisines: string[];
  spiceLevel: string;
};

const PREFERENCES_KEY = "foove:food-preferences";
const FOOD_TYPES = ["Vegetarian", "Non-Vegetarian", "Eggetarian"];
const CUISINES = ["North-Indian", "Chinese", "Italian", "Mexican", "American", "South-Indian"];
const SPICE_LEVELS = ["Mild", "Medium", "Spicy"];

export function readFoodPreferences(): FoodPreferences | null {
  try {
    const stored = JSON.parse(localStorage.getItem(PREFERENCES_KEY) ?? "null");
    if (!stored || typeof stored !== "object") return null;

    const foodType = FOOD_TYPES.includes(stored.foodType) ? stored.foodType : "";
    const spiceLevel = SPICE_LEVELS.includes(stored.spiceLevel) ? stored.spiceLevel : "";
    const cuisines = Array.isArray(stored.cuisines)
      ? stored.cuisines.filter((cuisine: unknown): cuisine is string =>
          typeof cuisine === "string" && CUISINES.includes(cuisine),
        )
      : [];

    return { foodType, cuisines, spiceLevel };
  } catch {
    return null;
  }
}

export function saveFoodPreferences(preferences: FoodPreferences) {
  try {
    localStorage.setItem(PREFERENCES_KEY, JSON.stringify(preferences));
  } catch {
    // Keep preferences usable in memory if browser storage is unavailable.
  }
}
