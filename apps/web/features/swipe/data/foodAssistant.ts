import { dishes, type Dish } from "./Dishes";
import { rankDishes } from "./recommendations";

export type FoodAssistantPreferences = {
  foodType?: string;
  cuisines?: string[];
  spiceLevel?: string;
};

export type FoodAssistantRequest = {
  craving: string;
  preferences?: FoodAssistantPreferences;
  preferredDishIds?: number[];
  rejectedDishIds?: number[];
};

export type FoodAssistantRecommendation = {
  dish: Dish;
  reason: string;
};

const cuisineAliases: Record<string, string[]> = {
  "north-indian": ["north indian", "indian", "biryani", "paneer", "butter chicken", "chole", "mutton", "rogan josh", "palak", "dal makhani", "dal"],
  "south-indian": ["south indian", "dosa", "idli", "sambar", "uttapam", "pepper fry", "mutton"],
  chinese: ["chinese", "noodles", "fried rice", "manchurian", "kung pao", "wok"],
  italian: ["italian", "pizza", "pasta", "lasagna", "lamb"],
  mexican: ["mexican", "taco", "burrito", "quesadilla"],
  american: ["american", "burger", "veg burger", "wings", "fried chicken", "ice cream", "lamb chops", "lamb"],
};

function parseBudget(craving: string) {
  const match = craving.match(/(?:under|below|less than|within|budget(?: of)?)\s*(?:₹|rs\.?\s*|inr\s*)?(\d+)/i)
    ?? craving.match(/(?:₹|rs\.?\s*|inr\s*)(\d+)/i);
  return match ? Number(match[1]) : undefined;
}

function getHardFilteredDishes(request: FoodAssistantRequest, menu: Dish[] = dishes) {
  const craving = request.craving.toLowerCase();
  const budget = parseBudget(craving);
  const asksVegetarian = /\b(vegetarian|veg only|no meat|meatless)\b/.test(craving);
  const excludesChicken = /\b(no chicken|without chicken|not chicken)\b/.test(craving);
  const excludesMeat = /\b(no meat|meatless|without meat)\b/.test(craving);
  const exclusions = [
    /\b(no beef|without beef|not beef)\b/.test(craving) ? "beef" : "",
    /\b(no mutton|without mutton|not mutton)\b/.test(craving) ? "mutton" : "",
    /\b(no lamb|without lamb|not lamb)\b/.test(craving) ? "lamb" : "",
    excludesChicken ? "chicken" : "",
  ].filter(Boolean);

  return menu.filter((dish) => {
    if (budget !== undefined && dish.price > budget) return false;
    if (request.preferences?.foodType && dish.foodType !== request.preferences.foodType) return false;
    if (request.preferences?.spiceLevel && dish.spiceLevel !== request.preferences.spiceLevel) return false;
    if (request.preferences?.cuisines?.length && !request.preferences.cuisines.some((cuisine) => dish.cuisines.includes(cuisine))) return false;
    if (asksVegetarian && dish.foodType !== "Vegetarian") return false;
    if (excludesMeat && dish.foodType === "Non-Vegetarian") return false;
    const searchable = `${dish.name} ${dish.description} ${(dish.ingredients ?? []).join(" ")}`.toLowerCase();
    if (exclusions.some((term) => searchable.includes(term))) return false;
    return true;
  });
}

function scoreDish(dish: Dish, craving: string, cuisines: string[]) {
  const query = craving.toLowerCase();
  const searchable = `${dish.name} ${dish.description} ${dish.restaurant} ${dish.cuisines.join(" ")} ${dish.foodType} ${dish.spiceLevel} ${(dish.ingredients ?? []).join(" ")}`.toLowerCase();
  let score = dish.match / 10 + dish.rating;

  for (const word of query.match(/[a-z]+/g) ?? []) {
    if (word.length > 2 && searchable.includes(word)) score += 3;
  }
  for (const cuisine of cuisines) {
    const aliases = cuisineAliases[cuisine.toLowerCase()] ?? [cuisine.toLowerCase()];
    if (aliases.some((alias) => query.includes(alias))) score += 5;
    if (dish.cuisines.some((dishCuisine) => dishCuisine.toLowerCase() === cuisine.toLowerCase())) score += 3;
  }
  if (/\b(spicy|hot|fiery)\b/.test(query)) score += dish.spiceLevel === "Spicy" ? 5 : dish.spiceLevel === "Mild" ? -3 : 0;
  if (/\b(mild|not spicy|less spicy)\b/.test(query)) score += dish.spiceLevel === "Mild" ? 5 : dish.spiceLevel === "Spicy" ? -3 : 0;
  if (/\b(light|lighter|healthy|fresh)\b/.test(query) && /salad|vegetable|wrap|bowl|dosa|uttapam/i.test(`${dish.name} ${dish.description}`)) score += 4;
  if (/\b(sweet|dessert|ice cream|chocolate)\b/.test(query) && /ice cream|sweet|dessert/i.test(`${dish.name} ${dish.description}`)) score += 6;

  return score;
}

export function getLocalFoodRecommendations(request: FoodAssistantRequest, menu: Dish[] = dishes): FoodAssistantRecommendation[] {
  const rejectedIds = new Set(request.rejectedDishIds ?? []);
  const candidates = getHardFilteredDishes(request, menu).filter((dish) => !rejectedIds.has(dish.id));
  const ranked = rankDishes(
    candidates,
    request.rejectedDishIds ?? [],
    request.preferredDishIds ?? [],
    false,
    menu,
  );
  const rankedIds = new Map(ranked.map((dish, index) => [dish.id, ranked.length - index]));
  const sorted = [...candidates].sort((left, right) =>
    scoreDish(right, request.craving, request.preferences?.cuisines ?? []) + (rankedIds.get(right.id) ?? 0) / 20 -
    scoreDish(left, request.craving, request.preferences?.cuisines ?? []) - (rankedIds.get(left.id) ?? 0) / 20,
  );
  const preferred = new Set(request.preferredDishIds ?? []);
  const rejected = new Set(request.rejectedDishIds ?? []);

  return sorted.slice(0, 5).map((dish) => {
    const phrase = dish.cuisines[0]?.replaceAll("-", " ").toLowerCase() ?? "flavours";
    const reason = preferred.has(dish.id)
      ? "You already liked this dish, so it may be a good fit."
      : rejected.size
        ? `A ${phrase} option selected around your craving and past swipes.`
        : `A ${phrase} match for your craving, rated ${dish.rating.toFixed(1)} out of 5.`;
    return { dish, reason };
  });
}

export function getFoodAssistantCandidates(request: FoodAssistantRequest, menu: Dish[] = dishes) {
  return rankDishes(
    getHardFilteredDishes(request, menu),
    request.rejectedDishIds ?? [],
    request.preferredDishIds ?? [],
    false,
    menu,
  );
}