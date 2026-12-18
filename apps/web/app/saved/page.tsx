"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useDishCatalog } from "../../features/swipe/data/DishCatalogProvider";
import { getRestaurantSlug } from "../../features/swipe/data/restaurantCatalog";
import { fetchAccountFoodData, patchAccountFoodData } from "../../features/user/data/clientFoodData";
import LocalClock from "../LocalClock";

export default function SavedDishesPage() {
  const { dishes } = useDishCatalog();
  const [preferredDishIds, setPreferredDishIds] = useState<number[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    void fetchAccountFoodData(controller.signal).then(({ savedDishIds }) => setPreferredDishIds(savedDishIds))
      .catch(() => setPreferredDishIds([])).finally(() => setIsLoaded(true));
    return () => controller.abort();
  }, []);

  const savedDishes = dishes.filter((dish) => preferredDishIds.includes(dish.id));

  function removeSavedDish(dishId: number) {
    const nextIds = preferredDishIds.filter((id) => id !== dishId);
    setPreferredDishIds(nextIds);
    void patchAccountFoodData({ savedDishIds: nextIds });
  }

  return (
    <main className="min-h-screen bg-white px-5 pb-10 pt-2 text-gray-900">
      <div className="mx-auto w-full max-w-[353px]">
        <div className="flex h-5 items-center text-[11px]"><LocalClock /></div>
        <Link href="/profile" aria-label="Back to profile" className="mt-1 block text-2xl leading-none">&larr;</Link>

        <p className="ml-7 mt-2 text-sm text-gray-500">Saved Dishes</p>
        <h1 className="ml-4 mt-3 text-sm font-medium">Your Saved Food</h1>

        {!isLoaded ? (
          <p className="mt-8 text-center text-sm text-gray-500" role="status">Loading your saved dishes…</p>
        ) : savedDishes.length ? (
          <section className="mt-4 space-y-3" aria-label="Saved dishes">
            {savedDishes.map((dish) => (
              <article key={dish.id} className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">
                <Link href={`/dish-details?id=${dish.id}`} className="relative block h-36 bg-orange-50">
                  <Image
                    src={`/dishes/${String(dish.id).padStart(2, "0")}.jpg`}
                    alt={dish.name}
                    fill
                    sizes="(max-width: 640px) 100vw, 353px"
                    className="object-cover"
                  />
                </Link>
                <div className="p-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <Link href={`/dish-details?id=${dish.id}`} className="text-sm font-semibold hover:text-orange-600">
                        {dish.name}
                      </Link>
                      <p className="mt-1 text-xs text-amber-600">★ {dish.rating} <span className="text-gray-500">· ₹{dish.price} · {dish.deliveryTime}</span></p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeSavedDish(dish.id)}
                      className="shrink-0 rounded-lg border border-gray-200 px-2.5 py-1 text-xs text-gray-600 hover:border-rose-300 hover:text-rose-600"
                    >
                      Remove
                    </button>
                  </div>
                  <Link
                    href={`/restaurant/${getRestaurantSlug(dish.restaurant)}`}
                    className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-purple-700 hover:text-orange-600"
                  >
                    {dish.restaurant} <span aria-hidden="true">&rarr;</span>
                  </Link>
                </div>
              </article>
            ))}
          </section>
        ) : (
          <section className="mt-8 rounded-2xl bg-orange-50 p-5 text-center">
            <h2 className="text-sm font-semibold">No saved dishes yet</h2>
            <p className="mt-2 text-xs leading-5 text-gray-600">Swipe right on dishes you like and they’ll appear here.</p>
            <Link href="/home" className="mt-4 inline-flex h-10 items-center justify-center rounded-xl bg-orange-500 px-4 text-sm font-semibold text-white">
              Discover dishes
            </Link>
          </section>
        )}
      </div>
    </main>
  );
}
