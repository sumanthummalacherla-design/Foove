import { dishes } from "./Dishes";

const PREFERRED_DISHES_KEY = "foove:preferred-dishes";

export function readPreferredDishIds(): number[] {
  try {
    const storedIds = JSON.parse(localStorage.getItem(PREFERRED_DISHES_KEY) ?? "[]");
    return Array.isArray(storedIds)
      ? storedIds.filter((id): id is number => typeof id === "number" && dishes.some((dish) => dish.id === id))
      : [];
  } catch {
    return [];
  }
}

export function savePreferredDishIds(ids: number[]) {
  try {
    localStorage.setItem(PREFERRED_DISHES_KEY, JSON.stringify(ids));
  } catch {
    // Keep the swipe experience usable when browser storage is unavailable.
  }
}
