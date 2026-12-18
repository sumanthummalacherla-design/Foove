"use client";

import Link from "next/link";
import { use, useState } from "react";
import { useDishCatalog } from "../../features/swipe/data/DishCatalogProvider";
import { getRestaurantOffers } from "../../features/swipe/data/RestaurantOffers";
import DishImage from "../../features/swipe/components/DishImage";

type CartPageProps = {
  searchParams: Promise<{ dishId?: string; offerId?: string; quantity?: string }>;
};

export default function CartPage({ searchParams }: CartPageProps) {
  const { dishes, loaded } = useDishCatalog();
  const { dishId, offerId, quantity: initialQuantity } = use(searchParams);
  const selectedDish = dishes.find((dish) => dish.id === Number(dishId)) ?? dishes[0];
  const offers = selectedDish ? getRestaurantOffers(selectedDish) : [];
  const selectedOffer = offers.find((offer) => offer.id === offerId) ?? offers[0];
  const parsedQuantity = Number(initialQuantity);
  const [quantity, setQuantity] = useState(
    Number.isInteger(parsedQuantity) && parsedQuantity > 0 ? Math.min(parsedQuantity, 99) : 1,
  );
  if (!loaded || !selectedDish || !selectedOffer) return <main className="p-8 text-center text-sm text-gray-500">Loading menu…</main>;
  const deliveryFee = 30;
  const subtotal = selectedOffer.price * quantity;
  const total = subtotal + deliveryFee;
  const checkoutHref = `/checkout?dishId=${selectedDish.id}&offerId=${selectedOffer.id}&quantity=${quantity}`;

  return (
    <main className="min-h-screen bg-white px-5 py-4 text-gray-900">
      <div className="mx-auto w-full max-w-[353px]">
        <Link href={`/dish-details?id=${selectedDish.id}`} aria-label="Go back" className="mb-6 block text-2xl leading-none">&larr;</Link>

        <h1 className="text-xl font-semibold">My Cart</h1>
        <p className="mt-1 text-sm text-gray-500">Review your selected dish and restaurant</p>

        <section className="mt-6 rounded-xl bg-orange-50 p-3">
          <h2 className="text-base font-semibold">{selectedOffer.restaurant}</h2>
          <p className="mt-1 text-xs text-gray-600">
            ★ {selectedOffer.rating.toFixed(1)} · {selectedDish.cuisines.join(", ")} · {selectedOffer.deliveryTime}
          </p>
        </section>

        <article className="mt-5 flex gap-3 rounded-xl border border-gray-100 p-3">
          <div className="relative h-[85px] w-[85px] shrink-0 overflow-hidden rounded-xl bg-orange-50"><DishImage dishId={selectedDish.id} alt={selectedDish.name} /></div>
          <div className="flex min-w-0 flex-1 flex-col justify-between py-1">
            <div>
              <h3 className="text-sm font-semibold">{selectedDish.name}</h3>
              <p className="mt-1 text-xs text-gray-500">₹{selectedOffer.price} per item</p>
            </div>
            <div className="flex items-center gap-3" aria-label="Quantity controls">
              <button
                type="button"
                aria-label="Decrease quantity"
                disabled={quantity <= 1}
                onClick={() => setQuantity((current) => Math.max(1, current - 1))}
                className="flex h-7 w-7 items-center justify-center rounded-md border border-gray-300 text-sm disabled:cursor-not-allowed disabled:opacity-40"
              >
                −
              </button>
              <span className="min-w-5 text-center text-sm font-medium" aria-live="polite">{quantity}</span>
              <button
                type="button"
                aria-label="Increase quantity"
                disabled={quantity >= 99}
                onClick={() => setQuantity((current) => Math.min(99, current + 1))}
                className="flex h-7 w-7 items-center justify-center rounded-md border border-orange-500 text-sm text-orange-500 disabled:cursor-not-allowed disabled:opacity-40"
              >
                +
              </button>
            </div>
          </div>
          <p className="text-sm font-semibold">₹{subtotal}</p>
        </article>

        <div className="my-6 border-t border-gray-200" />

        <section>
          <h2 className="text-base font-semibold">Order Summary</h2>
          <div className="mt-4 space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Subtotal ({quantity} {quantity === 1 ? "item" : "items"})</span>
              <span>₹{subtotal}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Delivery fee</span>
              <span>₹{deliveryFee}</span>
            </div>
            <div className="flex justify-between border-t border-gray-200 pt-3 text-base font-semibold">
              <span>Total</span>
              <span>₹{total}</span>
            </div>
          </div>
        </section>

        <Link
          href={checkoutHref}
          className="mt-8 flex h-12 w-full items-center justify-center rounded-xl bg-orange-500 text-sm font-semibold text-white"
        >
          Proceed to Checkout
        </Link>
      </div>
    </main>
  );
}
