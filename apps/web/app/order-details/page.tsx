import Link from "next/link";
import LocalClock from "../LocalClock";
export default function OrderDetailsPage() {
  return (
    <main className="min-h-screen bg-white px-5 pt-4 text-gray-900">
      <div className="mx-auto w-full max-w-[353px]">

        {/* Status bar */}
        <div className="flex h-5 items-center text-[11px]">
          <LocalClock />
        </div>

        {/* Back arrow */}
        <Link href="/track-order" aria-label="Go back" className="mt-2 block text-2xl leading-none">&larr;</Link>

        {/* Page title */}
        <p className="ml-6 mt-3 text-sm text-gray-500">
          Order Details
        </p>

        {/* Restaurant and ordered items */}
        <section className="mt-7">
          <h1 className="text-sm font-semibold">
            Pista House
          </h1>

          <div className="mt-2 space-y-1">
            <div className="flex justify-between gap-3 text-sm">
              <span>Chicken Biryani × 1</span>
              <span>₹220</span>
            </div>

            <div className="flex justify-between gap-3 text-sm">
              <span>Mutton Biryani × 1</span>
              <span>₹450</span>
            </div>
          </div>
        </section>

        {/* Price breakdown */}
        <section className="mt-3 border-t border-gray-200 pt-2">
          <div className="space-y-1 text-sm">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>₹670</span>
            </div>

            <div className="flex justify-between">
              <span>Delivery Fee</span>
              <span>₹40</span>
            </div>

            <div className="flex justify-between border-t border-gray-200 pt-2 font-medium">
              <span>Total</span>
              <span>₹710</span>
            </div>
          </div>
        </section>

        {/* Delivery address */}
        <section className="mt-6">
          <h2 className="text-base font-semibold">
            Delivery Address
          </h2>

          <p className="mt-2 text-sm leading-5">
            Mohan Babu University
            <br />
            Tirupati
          </p>
        </section>

        {/* Payment method */}
        <section className="mt-5">
          <h2 className="text-base font-semibold">
            Payment Method
          </h2>

          <p className="mt-2 text-sm font-medium">
            UPI
          </p>
        </section>

        {/* Order ID */}
        <section className="mt-5">
          <h2 className="text-base font-semibold">
            Order ID
          </h2>

          <p className="mt-2 text-sm">
            #FOO12345
          </p>
        </section>

        {/* Reorder button */}
        <Link
          href="/cart"
          className="mx-auto mt-5 flex h-12 w-[90%] items-center justify-center rounded-xl bg-[#FF6333] text-sm font-semibold text-white shadow-md"
        >
          Reorder
        </Link>

        {/* Back to orders button */}
        <Link
          href="/orders"
          className="mx-auto mt-3 flex h-12 w-[90%] items-center justify-center rounded-xl border border-[#FF6333] bg-white text-sm font-semibold text-[#FF6333] shadow-sm"
        >
          Back to Orders
        </Link>

      </div>
    </main>
  );
}

