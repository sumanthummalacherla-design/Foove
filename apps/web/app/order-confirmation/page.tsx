import Link from "next/link";
import { getDishes } from "../../features/swipe/data/dishCatalog";
import { getRestaurantOffers } from "../../features/swipe/data/RestaurantOffers";

type OrderConfirmationProps = {
  searchParams: Promise<{ dishId?: string; offerId?: string; quantity?: string; paymentMethod?: string }>;
};

export default async function OrderConfirmationPage({ searchParams }: OrderConfirmationProps) {
  const { dishId, offerId, quantity: requestedQuantity, paymentMethod } = await searchParams;
  const dishes = await getDishes();
  const selectedDish = dishes.find((dish) => dish.id === Number(dishId)) ?? dishes[0];
  if (!selectedDish) return <main className="p-8 text-center">Menu unavailable.</main>;
  const offers = getRestaurantOffers(selectedDish);
  const selectedOffer = offers.find((offer) => offer.id === offerId) ?? offers[0];
  const parsedQuantity = Number(requestedQuantity);
  const quantity = Number.isInteger(parsedQuantity) && parsedQuantity > 0
    ? Math.min(parsedQuantity, 99)
    : 1;
  const total = selectedOffer.price * quantity + 30;
  const paymentLabel = paymentMethod === "upi" ? "UPI (demo)" : "Cash on delivery";

  return (
    <main className="min-h-screen bg-white px-5 py-8 text-gray-900">
      <div className="mx-auto w-full max-w-[353px]">
        <div className="mx-auto flex h-[72px] w-[72px] items-center justify-center rounded-full bg-emerald-50 text-3xl text-emerald-500" aria-hidden="true">
          ✓
        </div>

        <section className="mt-6 text-center">
          <h1 className="text-xl font-semibold">Demo Order Placed</h1>
          <p className="mt-1 text-sm text-emerald-600">Your sample order flow is complete.</p>
        </section>

        <section className="mt-7 rounded-xl bg-gray-50 p-4 text-sm leading-6">
          <p className="font-semibold">{selectedOffer.restaurant}</p>
          <p>{selectedDish.name} × {quantity}</p>
          <p>Restaurant rating: ★ {selectedOffer.rating.toFixed(1)}</p>
          <p>Estimated delivery: {selectedOffer.deliveryTime}</p>
          <p>Payment: {paymentLabel}</p>
          <p className="mt-3 border-t border-gray-200 pt-2 font-semibold">Total: ₹{total}</p>
        </section>

        <Link
          href="/home"
          className="mt-7 flex h-12 w-full items-center justify-center rounded-xl bg-[#FF6333] text-sm font-semibold text-white shadow-md"
        >
          Back to Home
        </Link>
      </div>
    </main>
  );
}
