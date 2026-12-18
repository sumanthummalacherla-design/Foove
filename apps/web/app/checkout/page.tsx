"use client";

import Link from "next/link";
import { use, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useDishCatalog } from "../../features/swipe/data/DishCatalogProvider";
import { getRestaurantOffers } from "../../features/swipe/data/RestaurantOffers";
import type { SavedAddress } from "../../features/user/data/accountFoodData";
import PlaceOrderButton from "../../features/orders/PlaceOrderButton";
import DishImage from "../../features/swipe/components/DishImage";

type CheckoutPageProps = {
  searchParams: Promise<{ dishId?: string; offerId?: string; quantity?: string }>;
};

export default function CheckoutPage({ searchParams }: CheckoutPageProps) {
  const { dishes, loaded } = useDishCatalog();
  const router = useRouter();
  const { dishId, offerId, quantity: requestedQuantity } = use(searchParams);
  const [paymentMethod, setPaymentMethod] = useState<"upi" | "cod">("upi");
  const [addresses, setAddresses] = useState<SavedAddress[]>([]);
  const [selectedAddressId, setSelectedAddressId] = useState("");
  const [addressLoading, setAddressLoading] = useState(true);
  const [addressError, setAddressError] = useState("");
  useEffect(() => {
    const controller = new AbortController();
    void fetch("/api/addresses", { cache: "no-store", signal: controller.signal }).then(async (response) => {
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not load delivery addresses.");
      const savedAddresses = data.addresses as SavedAddress[];
      setAddresses(savedAddresses);
      setSelectedAddressId(savedAddresses.find((address) => address.isDefault)?.id ?? savedAddresses[0]?.id ?? "");
    }).catch((cause: unknown) => {
      if (!controller.signal.aborted) setAddressError(cause instanceof Error ? cause.message : "Could not load delivery addresses.");
    }).finally(() => { if (!controller.signal.aborted) setAddressLoading(false); });
    return () => controller.abort();
  }, []);
  const selectedDish = dishes.find((dish) => dish.id === Number(dishId)) ?? dishes[0];
  if (!loaded || !selectedDish) return <main className="p-8 text-center text-sm text-gray-500">Loading menuâ€¦</main>;
  const offers = getRestaurantOffers(selectedDish);
  const selectedOffer = offers.find((offer) => offer.id === offerId) ?? offers[0];
  const parsedQuantity = Number(requestedQuantity);
  const quantity = Number.isInteger(parsedQuantity) && parsedQuantity > 0
    ? Math.min(parsedQuantity, 99)
    : 1;
  const deliveryFee = 30;
  const subtotal = selectedOffer.price * quantity;
  const total = subtotal + deliveryFee;
  const orderQuery = `dishId=${selectedDish.id}&offerId=${selectedOffer.id}&quantity=${quantity}`;
  const addressReturn = `/addressess?returnTo=${encodeURIComponent(`/checkout?${orderQuery}`)}`;

  return (
    <main className="min-h-screen bg-white px-5 py-4 text-gray-900">
      <div className="mx-auto w-full max-w-[353px]">
        <Link href={`/cart?${orderQuery}`} aria-label="Go back" className="block text-2xl leading-none">&larr;</Link>
        <h1 className="mt-4 text-xl font-semibold">Checkout</h1>

        <section className="mt-5 rounded-lg bg-gray-100 p-3">
          <h2 className="text-sm font-semibold">Delivery Address</h2>
          {addressLoading ? <p className="mt-2 text-xs text-gray-500">Loading saved addresses…</p> : addresses.length ? <>
            <select aria-label="Choose delivery address" value={selectedAddressId} onChange={(event) => setSelectedAddressId(event.target.value)} className="mt-2 w-full rounded-lg border border-gray-200 bg-white p-2 text-xs">
              {addresses.map((address) => <option key={address.id} value={address.id}>{address.label} · {address.addressLine1}, {address.city} {address.postalCode}</option>)}
            </select>
            {addresses.filter((address) => address.id === selectedAddressId).map((address) => <p key={address.id} className="mt-2 text-xs leading-5 text-gray-600">{address.recipient} · {address.phone}<br />{address.addressLine1}{address.addressLine2 ? `, ${address.addressLine2}` : ""}, {address.city}, {address.state} {address.postalCode}</p>)}
            <Link href={addressReturn} className="mt-2 inline-block text-xs text-orange-600">Manage addresses</Link>
          </> : <>
            <p className="mt-2 text-xs text-gray-600">Add a delivery address before placing this order.</p>
            <Link href={addressReturn} className="mt-2 inline-block text-xs font-medium text-orange-600">Add an address</Link>
          </>}
          {addressError && <p role="alert" className="mt-2 text-xs text-rose-700">{addressError}</p>}
        </section>

        <section className="mt-5 rounded-lg border border-gray-100 p-3">
          <div className="relative mb-3 h-36 overflow-hidden rounded-lg bg-orange-50"><DishImage dishId={selectedDish.id} alt={selectedDish.name} /></div>
          <h2 className="text-sm font-semibold">Order from {selectedOffer.restaurant}</h2>
          <p className="mt-2 text-sm">{selectedDish.name} × {quantity}</p>
          <p className="mt-1 text-xs text-gray-500">Restaurant rating: ★ {selectedOffer.rating.toFixed(1)}</p>
          <p className="mt-1 text-xs text-gray-500">Delivery estimate: {selectedOffer.deliveryTime}</p>
        </section>

        <section className="mt-5">
          <h2 className="text-sm font-semibold">Payment Method</h2>
          <label className="mt-2 flex items-center gap-2 text-sm">
            <input
              type="radio"
              name="payment"
              checked={paymentMethod === "upi"}
              onChange={() => setPaymentMethod("upi")}
              className="accent-orange-500"
            />
            UPI
          </label>
          <label className="mt-2 flex items-center gap-2 text-sm">
            <input
              type="radio"
              name="payment"
              checked={paymentMethod === "cod"}
              onChange={() => setPaymentMethod("cod")}
              className="accent-orange-500"
            />
            Cash on delivery
          </label>
        </section>

        <section className="mt-6 border-t border-gray-200 pt-4">
          <h2 className="text-sm font-semibold">Order Summary</h2>
          <div className="mt-3 space-y-2 text-sm">
            <div className="flex justify-between"><span>{selectedDish.name} × {quantity}</span><span>₹{subtotal}</span></div>
            <div className="flex justify-between text-gray-500"><span>Delivery fee</span><span>₹{deliveryFee}</span></div>
            <div className="flex justify-between border-t border-gray-200 pt-2 font-semibold"><span>Total</span><span>₹{total}</span></div>
          </div>
        </section>

        {paymentMethod === "upi" ? (
          <button type="button" disabled={!selectedAddressId || addressLoading} onClick={() => router.push(`/upi-payment?${orderQuery}&addressId=${encodeURIComponent(selectedAddressId)}`)} className="mt-7 flex h-12 w-full items-center justify-center rounded-xl bg-[#FF6333] text-sm font-semibold text-white shadow-md disabled:opacity-50">Continue to UPI · ₹{total}</button>
        ) : (
          <PlaceOrderButton dishId={selectedDish.id} offerId={selectedOffer.id} quantity={quantity} paymentMethod="cod" deliveryAddressId={selectedAddressId} label={`Place Demo Order · ₹${total}`} />
        )}
      </div>
    </main>
  );
}

