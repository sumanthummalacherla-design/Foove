const REJECTED_DISHES_KEY = "foove:rejected-dishes";

export function resetSwipeSessionData() {
  try {
    localStorage.removeItem(REJECTED_DISHES_KEY);
  } catch {
    // Keep the preferences flow working when browser storage is unavailable.
  }
  try {
    sessionStorage.removeItem("foove:deferred-dishes");
    sessionStorage.removeItem("foove:swiped-dishes");
    sessionStorage.removeItem("foove:swipe-selected-dishes");
  } catch {
    // Keep the preferences flow working when browser storage is unavailable.
  }
}

export function readRejectedDishIds(): number[] {
  try {
    const storedIds = JSON.parse(localStorage.getItem(REJECTED_DISHES_KEY) ?? "[]");
    return Array.isArray(storedIds)
      ? storedIds.filter((id): id is number => typeof id === "number")
      : [];
  } catch {
    return [];
  }
}

export function saveRejectedDishIds(ids: number[]) {
  try {
    localStorage.setItem(REJECTED_DISHES_KEY, JSON.stringify(ids));
  } catch {
    // Keep the current page usable when browser storage is unavailable.
  }
}

