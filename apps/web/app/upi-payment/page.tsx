import Link from "next/link";
import { getDishes } from "../../features/swipe/data/dishCatalog";
import { getRestaurantOffers } from "../../features/swipe/data/RestaurantOffers";
import PlaceOrderButton from "../../features/orders/PlaceOrderButton";
import DishImage from "../../features/swipe/components/DishImage";

type UpiPaymentPageProps = {
  searchParams: Promise<{ dishId?: string; offerId?: string; quantity?: string; addressId?: string }>;
};

export default async function UpiPaymentPage({ searchParams }: UpiPaymentPageProps) {
  const { dishId, offerId, quantity: requestedQuantity, addressId } = await searchParams;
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
  const orderQuery = `dishId=${selectedDish.id}&offerId=${selectedOffer.id}&quantity=${quantity}&addressId=${encodeURIComponent(addressId ?? "")}`;
  return (
    <main className="min-h-screen bg-white px-5 py-8 text-gray-900">
      <div className="mx-auto w-full max-w-[353px]">
        <Link href={`/checkout?${orderQuery}`} aria-label="Go back" className="block text-2xl leading-none">&larr;</Link>

        <section className="mt-8 rounded-2xl border border-purple-100 bg-purple-50 p-5 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white text-2xl font-bold text-purple-700">
            UPI
          </div>
          <h1 className="mt-4 text-xl font-semibold">Demo UPI Transaction</h1>
          <p className="mt-2 text-sm text-gray-600">
            This is a simulated payment step. No real payment will be sent.
          </p>
        </section>

        <section className="mt-6 rounded-xl border border-gray-200 p-4">
          <div className="relative mb-3 h-36 overflow-hidden rounded-lg bg-orange-50"><DishImage dishId={selectedDish.id} alt={selectedDish.name} /></div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">Pay to</span>
            <span className="font-medium">{selectedOffer.restaurant}</span>
          </div>
          <div className="mt-3 flex justify-between text-sm">
            <span className="text-gray-500">Order</span>
            <span className="max-w-[190px] text-right font-medium">{selectedDish.name} × {quantity}</span>
          </div>
          <div className="mt-3 flex justify-between border-t border-gray-100 pt-3 text-base font-semibold">
            <span>Demo amount</span>
            <span>₹{total}</span>
          </div>
          <p className="mt-3 text-xs text-gray-500">Demo UPI ID: foove-demo@upi</p>
        </section>

        <PlaceOrderButton dishId={selectedDish.id} offerId={selectedOffer.id} quantity={quantity} paymentMethod="upi" deliveryAddressId={addressId ?? ""} label="Simulate Successful Payment" />
        <p className="mt-3 text-center text-xs text-gray-500">Continue to your sample order confirmation.</p>
      </div>
    </main>
  );
}
