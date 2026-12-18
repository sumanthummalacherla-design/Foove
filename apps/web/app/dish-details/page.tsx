"use client";

import Link from "next/link";
import { use, useState } from "react";
import { useRouter } from "next/navigation";
import { useDishCatalog } from "../../features/swipe/data/DishCatalogProvider";
import { getRestaurantOffers } from "../../features/swipe/data/RestaurantOffers";
import { getDishIngredients } from "../../features/swipe/data/recommendations";

type DishDetailsPageProps = { searchParams: Promise<{ id?: string }> };

export default function DishDetailsPage({ searchParams }: DishDetailsPageProps) {
  const { dishes, loaded } = useDishCatalog();
  const router = useRouter();
  const { id } = use(searchParams);
  const selectedDish = dishes.find((dish) => dish.id === Number(id)) ?? dishes[0];
  const [selectedOfferId, setSelectedOfferId] = useState<string | null>(null);
  if (!loaded || !selectedDish) return <main className="p-8 text-center text-sm text-gray-500">Loading menu…</main>;
  const ingredients = selectedDish.ingredients ?? getDishIngredients(selectedDish.id);
  const offers = getRestaurantOffers(selectedDish);
  const selectedOffer = offers.find((offer) => offer.id === selectedOfferId) ?? offers[0];

  return (
    <main className="min-h-screen bg-white px-3 py-3 text-gray-900">
      <div className="mx-auto w-full max-w-[353px] pb-8">
        <Link href="/home" aria-label="Go back" className="block text-2xl leading-none">&larr;</Link>

        <header className="flex h-14 items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-extrabold tracking-tight text-orange-500">Foove</h1>
            <p className="-mt-1 text-[7px] text-purple-700">Swipe. Discover. Eat.</p>
          </div>
        </header>

        <article className="mt-2 overflow-hidden rounded-xl bg-gray-100">
          <div className="flex h-[170px] items-center justify-center bg-orange-50 text-6xl" role="img" aria-label={`${selectedDish.cuisines[0]} food illustration`}>
            🍽️
          </div>

          <div className="px-3 pb-4 pt-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-base font-semibold">{selectedDish.name}</h2>
              <span className="text-sm font-semibold text-red-600">{selectedDish.match}% match</span>
            </div>
            <p className="mt-1 text-xs text-gray-500">
              {selectedDish.cuisines.join(", ")} · {selectedDish.spiceLevel} spice
            </p>
            <p className="mt-3 text-xs leading-5 text-gray-700">{selectedDish.description}</p>
            <p className="mt-2 text-xs text-gray-600">
              <span className="font-semibold">Ingredients:</span> {ingredients.join(", ")}
            </p>

            <section className="mt-5 border-t border-gray-300 pt-4">
              <div className="flex items-end justify-between gap-2">
                <h3 className="text-sm font-semibold">Choose a restaurant</h3>
                <span className="text-[10px] text-gray-500">Sample offers</span>
              </div>
              <p className="mt-1 text-xs text-gray-500">Compare ratings, prices, and delivery times.</p>

              <div className="mt-3 space-y-2">
                {offers.map((offer) => (
                  <label
                    key={offer.id}
                    className={`flex cursor-pointer items-start gap-3 rounded-lg border p-3 transition-colors ${
                      selectedOffer.id === offer.id
                        ? "border-orange-500 bg-orange-50"
                        : "border-gray-200 bg-white hover:border-orange-300"
                    }`}
                  >
                    <input
                      type="radio"
                      name="restaurant-offer"
                      value={offer.id}
                      checked={selectedOffer.id === offer.id}
                      onChange={() => setSelectedOfferId(offer.id)}
                      className="mt-1 accent-orange-500"
                    />
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold">{offer.restaurant}</span>
                        <span className="shrink-0 text-xs text-amber-600">★ {offer.rating.toFixed(1)}</span>
                      </span>
                      <span className="mt-1 flex items-center justify-between gap-2 text-xs text-gray-600">
                        <span>{offer.deliveryTime}</span>
                        <span className="font-semibold text-gray-900">₹{offer.price}</span>
                      </span>
                    </span>
                  </label>
                ))}
              </div>
            </section>

            <button
              type="button"
              onClick={() => router.push(`/cart?dishId=${selectedDish.id}&offerId=${selectedOffer.id}`)}
              className="mt-5 flex h-12 w-full items-center justify-center rounded-xl bg-[#FF6333] text-sm font-semibold text-white shadow-md"
            >
              Add from {selectedOffer.restaurant} · ₹{selectedOffer.price}
            </button>
          </div>
        </article>
      </div>
    </main>
  );
}
