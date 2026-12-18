"use client";

import DishCard from "../../features/swipe/components/DishCard";
import Image from "next/image";
import Link from "next/link";
import { useDishCatalog } from "../../features/swipe/data/DishCatalogProvider";
import { rankDishes } from "../../features/swipe/data/recommendations";
import { fetchAccountFoodData, patchAccountFoodData } from "../../features/user/data/clientFoodData";
import { useRouter } from "next/navigation";
import { use, useEffect, useState } from "react";

type HomePageProps = {
  searchParams: Promise<{ foodType?: string; cuisines?: string; spiceLevel?: string }>;
};

export default function HomePage({ searchParams }: HomePageProps) {
  const router = useRouter();
  const { dishes, loaded: dishesLoaded } = useDishCatalog();
  const [swipedDishIds, setSwipedDishIds] = useState<number[]>([]);
  const [swipeSelectedDishIds, setSwipeSelectedDishIds] = useState<number[]>([]);
  const [rejectedDishIds, setRejectedDishIds] = useState<number[]>([]);
  const [preferredDishIds, setPreferredDishIds] = useState<number[]>([]);
  const [isDeckReady, setIsDeckReady] = useState(false);
  const routePreferences = use(searchParams);
  const [accountPreferences, setAccountPreferences] = useState<{ foodType: string; cuisines: string[]; spiceLevel: string } | null>(null);
  const [accountDataReady, setAccountDataReady] = useState(false);
  const preferences = accountPreferences ?? routePreferences;
  const selectedCuisines = Array.isArray(preferences.cuisines)
    ? preferences.cuisines
    : preferences.cuisines?.split(",").filter(Boolean) ?? [];
  const foodType = ["Vegetarian", "Non-Vegetarian", "Eggetarian"].includes(preferences.foodType ?? "") ? preferences.foodType : undefined;
  const spiceLevel = ["Mild", "Medium", "Spicy"].includes(preferences.spiceLevel ?? "") ? preferences.spiceLevel : undefined;
  const matchingDishes = dishes.filter((candidate) =>
    (!foodType || candidate.foodType === foodType) &&
    (!spiceLevel || candidate.spiceLevel === spiceLevel) &&
    (!selectedCuisines.length || selectedCuisines.some((cuisine) => candidate.cuisines.includes(cuisine)))
  );
  const availableDishes = matchingDishes.length > 0 ? matchingDishes : dishes;
  const activeDishes = rankDishes(
    availableDishes.filter((candidate) => !swipedDishIds.includes(candidate.id)),
    rejectedDishIds,
    swipeSelectedDishIds,
    false,
    dishes,
  );
  const dish = activeDishes[0];
  const hasPreferences = Boolean(foodType || spiceLevel || selectedCuisines.length);

  useEffect(() => {
    const controller = new AbortController();
    void fetchAccountFoodData(controller.signal).then((data) => {
      setRejectedDishIds(data.rejectedDishIds);
      setPreferredDishIds(data.savedDishIds);
      setAccountPreferences(data.preferences);
    }).catch(() => {
      // The route guard and API both enforce login; keep the deck usable if data loading fails.
    }).finally(() => setAccountDataReady(true));
    try {
      const storedIds = JSON.parse(sessionStorage.getItem("foove:swiped-dishes") ?? "[]");
      if (Array.isArray(storedIds)) {
        setSwipedDishIds(storedIds.filter((id): id is number => typeof id === "number"));
      }
      const selectedIds = JSON.parse(sessionStorage.getItem("foove:swipe-selected-dishes") ?? "[]");
      if (Array.isArray(selectedIds)) {
        setSwipeSelectedDishIds(selectedIds.filter((id): id is number => typeof id === "number"));
      }
    } catch {
      // Ignore invalid or unavailable session storage and start with a fresh deck.
    }
    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (accountDataReady && dishesLoaded) setIsDeckReady(true);
  }, [accountDataReady, dishesLoaded]);

  function handleSwipe(direction: "left" | "right", dishId: number) {
    const nextSwipedIds = [...new Set([...swipedDishIds, dishId])];
    setSwipedDishIds(nextSwipedIds);
    try {
      sessionStorage.setItem("foove:swiped-dishes", JSON.stringify(nextSwipedIds));
    } catch {
      // Keep the current swipe flow usable when browser storage is unavailable.
    }

    if (direction === "right") {
      const nextSelectedIds = [...new Set([...swipeSelectedDishIds, dishId])];
      setSwipeSelectedDishIds(nextSelectedIds);
      try {
        sessionStorage.setItem("foove:swipe-selected-dishes", JSON.stringify(nextSelectedIds));
      } catch {
        // Keep the current swipe flow usable when browser storage is unavailable.
      }
    } else {
      const nextRejectedIds = [...new Set([...rejectedDishIds, dishId])];
      setRejectedDishIds(nextRejectedIds);
      void patchAccountFoodData({ rejectedDishIds: nextRejectedIds });
    }

  }

  function togglePreferred(dishId: number) {
    const nextPreferredIds = preferredDishIds.includes(dishId)
      ? preferredDishIds.filter((id) => id !== dishId)
      : [...preferredDishIds, dishId];
    setPreferredDishIds(nextPreferredIds);
    void patchAccountFoodData({ savedDishIds: nextPreferredIds });
  }

  function startFreshDeck() {
    try {
      sessionStorage.removeItem("foove:swiped-dishes");
      sessionStorage.removeItem("foove:deferred-dishes");
      sessionStorage.removeItem("foove:swipe-selected-dishes");
    } catch {
      // Keep the fresh deck action available when browser storage is unavailable.
    }
    setSwipedDishIds([]);
    setSwipeSelectedDishIds([]);
  }

  const selectedDishes = dishes.filter((candidate) => swipeSelectedDishIds.includes(candidate.id));

  /*
   * Right swipes fill this session's selection panel; left swipes inform rejection ranking.
   * Heart saves are separate from both swipe actions.
   */

  return (
    <main className="min-h-screen bg-white px-6 py-6">
      <div className="mx-auto flex min-h-[calc(100vh-3rem)] max-w-sm flex-col">
        <header className="mb-6 text-center">
          <button
            type="button"
            onClick={startFreshDeck}
            aria-label="Start a fresh dish deck"
            title="Refresh dish deck"
            className="mx-auto block rounded-md transition-transform hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
          >
            <Image
              src="/foove-text-logo.png"
              alt="Foove — Swipe. Discover. Eat."
              width={980}
              height={390}
              priority
              className="mx-auto h-auto w-[240px]"
            />
          </button>
        </header>
        <div className="mb-2 flex items-center">
          <button
            type="button"
            aria-label="Open Settings"
            title="Open Settings"
            onClick={() => router.push("/settings")}
            className="flex h-8 w-8 items-center justify-center text-gray-600 transition-colors hover:text-orange-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="3" />
              <path d="m19.4 15 .1.1a1.7 1.7 0 0 1-2.4 2.4l-.1-.1a1.7 1.7 0 0 0-2.9 1.2v.2a1.7 1.7 0 0 1-3.4 0v-.2a1.7 1.7 0 0 0-2.9-1.2l-.1.1a1.7 1.7 0 0 1-2.4-2.4l.1-.1A1.7 1.7 0 0 0 4.2 12H4a1.7 1.7 0 0 1 0-3.4h.2a1.7 1.7 0 0 0 1.2-2.9l-.1-.1a1.7 1.7 0 0 1 2.4-2.4l.1.1a1.7 1.7 0 0 0 2.9-1.2V2a1.7 1.7 0 0 1 3.4 0v.2a1.7 1.7 0 0 0 2.9 1.2l.1-.1a1.7 1.7 0 0 1 2.4 2.4l-.1.1a1.7 1.7 0 0 0 1.2 2.9h.2a1.7 1.7 0 0 1 0 3.4h-.2a1.7 1.7 0 0 0-1.2 2.9Z" />
            </svg>
          </button>
          <button
            type="button"
            aria-label="Search restaurants or dishes"
            onClick={() => router.push("/search")}
            className="flex h-8 w-8 items-center justify-center text-gray-600"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-4-4" />
            </svg>
          </button>
        </div>

        {hasPreferences && matchingDishes.length === 0 && (
          <p className="mb-2 text-center text-xs text-gray-500" role="status">
            No sample dish matches every choice yet. Showing all sample dishes instead.
          </p>
        )}
        {isDeckReady && dish && (
          <DishCard
            key={dish.id}
            dish={dish}
            onSelect={() => router.push(`/dish-details?id=${dish.id}`)}
            onSwipe={(direction) => handleSwipe(direction, dish.id)}
            isPreferred={preferredDishIds.includes(dish.id)}
            onTogglePreferred={() => togglePreferred(dish.id)}
          />
        )}

        <p className="mt-4 text-center text-xs text-gray-400">
          ← Swipe to discover →
        </p>
        <p className="text-center text-xs text-gray-400">
            Swipe right to select | Swipe left to reject | Tap the heart to save
        </p>
        {isDeckReady && activeDishes.length === 0 && (
          <>
            <p className="mt-8 text-center text-sm text-gray-600" role="status">
              You&apos;ve finished swiping. Your selected dishes are ready below.
            </p>
            <section
              aria-label="Dishes selected by swiping"
              className="fixed bottom-24 left-1/2 z-40 w-[min(353px,calc(100%-2rem))] -translate-x-1/2 rounded-2xl border border-gray-200 bg-white p-4 shadow-xl"
            >
              <div className="mb-3 flex items-center justify-between">
                <h2 className="text-sm font-semibold text-gray-900">Your selected dishes</h2>
                <span className="text-xs text-gray-500">{selectedDishes.length} selected</span>
              </div>
              {selectedDishes.length ? (
                <ul className="flex max-h-36 flex-col gap-2 overflow-y-auto">
                  {selectedDishes.map((selectedDish) => (
                    <li key={selectedDish.id}>
                      <Link
                        href={`/dish-details?id=${selectedDish.id}`}
                        className="flex items-center justify-between rounded-lg bg-orange-50 px-3 py-2 text-sm hover:bg-orange-100"
                      >
                        <span className="font-medium text-gray-900">{selectedDish.name}</span>
                        <span className="text-xs font-semibold text-orange-600">Select restaurant →</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-xs text-gray-500">
                  Swipe right on dishes to select them here. Hearts save favorites to your profile.
                </p>
              )}
            </section>
          </>
        )}
      </div>
      {/* Floating AI Assistant button */}
      <button
        type="button"
        aria-label="Open AI Food Assistant"
        title="Open AI Food Assistant"
        onClick={() => router.push("/ai-assistant")}
        className="fixed bottom-7 right-7 z-50 flex h-12 w-12 items-center justify-center rounded-full border border-purple-600 bg-[#E9DFFF] text-purple-700 shadow-md transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-600 focus-visible:ring-offset-2"
      >
        <span aria-hidden="true" className="text-xl font-medium">
          +
        </span>
      </button>
    </main>
  );
}
