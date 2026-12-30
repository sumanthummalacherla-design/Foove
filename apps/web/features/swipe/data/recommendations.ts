import { dishes as allDishes, type Dish } from "./Dishes";

const ingredientsByDishId: Record<number, string[]> = {
  1: ["chicken", "rice", "onion", "yogurt", "tomato", "spices"],
  2: ["milk", "cream", "sugar", "vanilla"],
  3: ["wheat", "tomato", "cheese", "basil"],
  4: ["chicken", "wheat", "spices", "oil"],
  5: ["rice", "lentils", "potato", "coconut", "spices"],
  6: ["paneer", "yogurt", "peppers", "onion", "spices"],
  7: ["chickpeas", "wheat", "tomato", "onion", "spices"],
  8: ["wheat", "cabbage", "carrot", "peppers", "soy"],
  9: ["chicken", "wheat", "garlic", "ginger", "soy"],
  10: ["chicken", "peanuts", "peppers", "soy", "chili"],
  11: ["wheat", "cheese", "peppers", "beans", "corn"],
  12: ["chicken", "wheat", "tomato", "lettuce", "lime"],
  13: ["rice", "beans", "corn", "tomato", "lettuce", "lime"],
  14: ["wheat", "tomato", "cheese", "basil"],
  15: ["wheat", "cream", "cheese", "mushrooms", "herbs"],
  18: ["chicken", "barbecue sauce", "chili"],
  19: ["rice", "egg", "soy", "carrot", "spring onion"],
  20: ["paneer", "tomato", "cream", "butter", "spices"],
  21: ["chicken", "tomato", "cream", "butter", "spices"],
  22: ["mutton", "rice", "onion", "yogurt", "spices"],
  23: ["cabbage", "carrot", "wheat", "soy", "garlic"],
  24: ["chicken", "wheat", "garlic", "lettuce", "tomato"],
  25: ["mutton", "yogurt", "onion", "tomato", "garlic", "spices"],
  26: ["lamb", "garlic", "butter", "herbs", "pepper"],
  27: ["lamb", "wheat", "tomato", "cheese", "basil", "onion"],
  28: ["mutton", "pepper", "curry leaves", "onion", "chili", "spices"],
  29: ["paneer", "spinach", "cream", "garlic", "onion", "spices"],
  30: ["lentils", "butter", "cream", "tomato", "garlic", "spices"],
  31: ["rice", "lentils", "tomato", "onion", "peppers", "cilantro"],
  32: ["wheat", "potato", "peas", "cheese", "lettuce", "tomato"],
};

function getIngredientCounts(ids: number[]) {
  const counts = new Map<string, number>();
  for (const id of ids) {
    for (const ingredient of ingredientsByDishId[id] ?? []) {
      counts.set(ingredient, (counts.get(ingredient) ?? 0) + 1);
    }
  }
  return counts;
}

export function rankDishes(
  candidates: Dish[],
  rejectedIds: number[],
  preferredIds: number[],
  includeRejected = false,
  catalog: Dish[] = allDishes,
): Dish[] {
  const rejectedDishes = catalog.filter((dish) => rejectedIds.includes(dish.id));
  const preferredDishes = catalog.filter((dish) => preferredIds.includes(dish.id));
  const rejectedIngredients = getIngredientCounts(rejectedIds);
  const preferredIngredients = getIngredientCounts(preferredIds);
  const rejectedRestaurants = new Set(rejectedDishes.map((dish) => dish.restaurant));
  const preferredRestaurants = new Set(preferredDishes.map((dish) => dish.restaurant));

  return candidates
    .filter((dish) => includeRejected || !rejectedIds.includes(dish.id))
    .map((dish, originalOrder) => {
      const ingredients = dish.ingredients ?? ingredientsByDishId[dish.id] ?? [];
      const ingredientScore = ingredients.reduce((score, ingredient) =>
        score +
          (preferredIngredients.get(ingredient) ?? 0) * 10 -
          (rejectedIngredients.get(ingredient) ?? 0) * 12,
      0);
      const restaurantScore =
        (preferredRestaurants.has(dish.restaurant) ? 6 : 0) -
        (rejectedRestaurants.has(dish.restaurant) ? 8 : 0);
      const rejectedPenalty = rejectedIds.includes(dish.id) ? -1000 : 0;
      const score = ingredientScore + restaurantScore + dish.rating + rejectedPenalty;

      return { dish, originalOrder, score };
    })
    .sort((left, right) => right.score - left.score || left.originalOrder - right.originalOrder)
    .map(({ dish }) => dish);
}

export function getDishIngredients(dishId: number): string[] {
  return ingredientsByDishId[dishId] ?? [];
}