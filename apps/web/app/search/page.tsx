"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useDishCatalog } from "../../features/swipe/data/DishCatalogProvider";
import { rankDishes } from "../../features/swipe/data/recommendations";
import type { SavedAddress } from "../../features/user/data/accountFoodData";
import { fetchAccountFoodData } from "../../features/user/data/clientFoodData";
import DishImage from "../../features/swipe/components/DishImage";

export default function SearchPage() {
  const { dishes } = useDishCatalog();
  const [query, setQuery] = useState("");
  const [rejectedDishIds, setRejectedDishIds] = useState<number[]>([]);
  const [preferredDishIds, setPreferredDishIds] = useState<number[]>([]);
  const [defaultAddress, setDefaultAddress] = useState<SavedAddress | null>(null);
  const [isRejectionsLoaded, setIsRejectionsLoaded] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    void fetchAccountFoodData(controller.signal).then((data) => {
      setRejectedDishIds(data.rejectedDishIds);
      setPreferredDishIds(data.savedDishIds);
      setDefaultAddress(data.addresses.find((address) => address.isDefault) ?? data.addresses[0] ?? null);
    }).catch(() => {
      setRejectedDishIds([]);
      setPreferredDishIds([]);
      setDefaultAddress(null);
    }).finally(() => setIsRejectionsLoaded(true));
    return () => controller.abort();
  }, []);

  const normalizedQuery = query.trim().toLowerCase();
  const suggestedDishes = rankDishes(dishes, rejectedDishIds, preferredDishIds, false, dishes).slice(0, 5);
  const searchResults = normalizedQuery
    ? rankDishes(dishes.filter((dish) =>
        [dish.name, dish.restaurant, ...dish.cuisines]
          .some((value) => value.toLowerCase().includes(normalizedQuery)),
      ), rejectedDishIds, preferredDishIds, true, dishes)
    : [];

  return (
    <main className="min-h-screen bg-white px-5 py-5 text-gray-900">
      <div className="mx-auto max-w-sm">
        <Link href="/home" aria-label="Go back" className="mb-3 flex h-6 items-center text-xl">
          &larr;
        </Link>

        <section className="mb-5">
          <p className="text-xs text-gray-500">Delivering To</p>
          <Link href="/addressess" className="mt-0.5 inline-flex items-center gap-1 text-sm font-medium hover:text-orange-600">
            <span>
              {defaultAddress
                ? `${defaultAddress.label} · ${defaultAddress.city}`
                : "Set delivery address"}
            </span>
            <span aria-hidden="true" className="text-xs text-orange-500">▾</span>
          </Link>
        </section>

        <div className="mb-5 flex h-10 items-center gap-3 rounded-lg bg-gray-100 px-3">
          <span className="text-gray-500" aria-hidden="true">⌕</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search for Restaurants or Dishes"
            aria-label="Search for restaurants or dishes"
            className="w-full bg-transparent text-xs outline-none placeholder:text-gray-500"
          />
        </div>

        {normalizedQuery ? (
          <section aria-live="polite">
            <h1 className="mb-3 text-sm font-semibold">
              Search results ({searchResults.length})
            </h1>
            {searchResults.length > 0 ? (
              <ul className="space-y-3">
                {searchResults.map((dish) => {
                  const wasRejected = rejectedDishIds.includes(dish.id);
                  return (
                    <li key={dish.id}>
                      <Link
                        href={`/dish-details?id=${dish.id}`}
                        className="flex items-center gap-3 rounded-lg border border-gray-100 p-3 hover:border-orange-300"
                      >
                        <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-md bg-orange-50"><DishImage dishId={dish.id} alt={dish.name} /></div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <span className="text-sm font-semibold">{dish.name}</span>
                            {wasRejected && (
                              <span className="shrink-0 rounded-full bg-gray-100 px-2 py-1 text-[10px] text-gray-600">
                                Previously rejected
                              </span>
                            )}
                          </div>
                          <p className="mt-1 truncate text-xs text-gray-600">
                            {dish.restaurant} · {dish.cuisines.join(", ")}
                          </p>
                          <p className="mt-1 text-xs text-gray-500">
                            ★ {dish.rating} · ₹{dish.price} · {dish.deliveryTime}
                          </p>
                        </div>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="text-sm text-gray-500" role="status">
                No dishes or restaurants match that search.
              </p>
            )}
          </section>
        ) : (
          <section>
            <h1 className="mb-3 text-sm font-semibold">Popular Near You</h1>
            {!isRejectionsLoaded ? (
              <p className="text-sm text-gray-500" role="status">Loading suggestions…</p>
            ) : suggestedDishes.map((dish) => (
              <Link key={dish.id} href={`/dish-details?id=${dish.id}`} className="mb-3 flex items-center gap-3 rounded-lg border border-gray-100 p-3">
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-md bg-orange-50"><DishImage dishId={dish.id} alt={dish.name} /></div>
                <div className="min-w-0">
                  <h2 className="text-sm font-semibold">{dish.name}</h2>
                  <p className="mt-1 truncate text-xs text-gray-600">{dish.restaurant} · {dish.cuisines.join(", ")}</p>
                  <p className="mt-1 text-xs text-gray-500">★ {dish.rating} · {dish.deliveryTime}</p>
                </div>
              </Link>
            ))}
          </section>
        )}
      </div>
    </main>
  );
}