import Link from "next/link";
import LocalClock from "../LocalClock";
export default function OrdersPage() {
  return (
    <main className="min-h-screen bg-white px-5 pt-4 text-gray-900">
      <div className="mx-auto w-full max-w-[353px]">

        {/* Status bar */}
        <div className="flex h-5 items-center text-[11px]">
          <LocalClock />
        </div>

        {/* Back arrow */}
        <Link href="/profile" aria-label="Go back" className="mt-2 block text-2xl leading-none">&larr;</Link>

        {/* Page title */}
        <p className="ml-6 mt-3 text-sm text-gray-500">
          Orders
        </p>

        {/* Active orders */}
        <section className="mt-6">
          <h1 className="text-sm font-semibold">
            Active Orders
          </h1>

          <div className="mt-3">
            <p className="text-sm font-medium">
              Pista House Chicken Biryani × 1
            </p>

            <p className="text-sm font-medium">
              Mutton Biryani × 1
            </p>

            <p className="mt-1 text-sm font-semibold">
              ₹710
            </p>

            <p className="mt-1 text-sm">
              On the way
            </p>
          </div>

          <Link
            href="/track-order"
            className="mx-auto mt-5 flex h-12 w-[95%] items-center justify-center rounded-xl bg-[#FF6333] text-sm font-semibold text-white shadow-md"
          >
            Track Order
          </Link>
        </section>

        {/* Previous orders */}
        <section className="mt-12">
          <h2 className="text-sm font-semibold">
            Previous Orders
          </h2>

          <div className="mt-3">
            <p className="text-sm font-medium">
              Pista House Chicken Biryani × 1
            </p>

            <p className="mt-1 text-sm font-semibold">
              ₹260
            </p>

            <p className="mt-1 text-sm">
              Delivered
            </p>
          </div>

          <Link
            href="/order-details"
            className="mx-auto mt-8 flex h-12 w-[95%] items-center justify-center rounded-xl bg-[#FF6333] text-sm font-semibold text-white shadow-md"
          >
            View Order
          </Link>
        </section>

      </div>
    </main>
  );
}
