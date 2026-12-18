import Link from "next/link";
import LocalClock from "../LocalClock";
export default function TrackOrderPage() {
  const orderStages = [
    "Placed",
    "Confirmed",
    "Preparing",
    "Picked up",
    "On the way",
  ];

  return (
    <main className="min-h-screen bg-white px-5 pt-4 text-gray-900">
      <div className="mx-auto w-full max-w-[353px]">

        {/* Status bar */}
        <div className="flex h-5 items-center text-[11px]">
          <LocalClock />
        </div>

        {/* Back arrow */}
        <Link href="/orders" aria-label="Go back" className="mt-2 block text-2xl leading-none">&larr;</Link>

        {/* Page title */}
        <p className="ml-6 mt-3 text-sm text-gray-500">
          Track Order
        </p>

        {/* Estimated arrival */}
        <p className="mt-5 text-center text-sm font-medium">
          Arriving in 25–30 min
        </p>

        {/* Order progress timeline */}
        <section className="mt-7">
          <div className="relative">
            {/* Connecting line */}
            <div className="absolute left-[10%] right-[10%] top-[6px] h-px bg-gray-300" />

            {/* Timeline stages */}
            <div className="relative flex justify-between">
              {orderStages.map((stage) => (
                <div
                  key={stage}
                  className="flex w-[20%] flex-col items-center"
                >
                  <div className="h-3 w-3 rounded-full bg-gray-300" />

                  <span className="mt-2 whitespace-nowrap text-[9px] text-gray-800">
                    {stage}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="mt-5 border-t border-gray-200" />

        {/* Order items */}
        <section className="mt-4 text-sm leading-6">
          <p className="font-semibold">
            Pista House
          </p>

          <p>Chicken Biryani × 1</p>
          <p>Mutton Biryani × 1</p>
        </section>

        {/* Delivery address */}
        <section className="mt-5">
          <h2 className="text-base font-semibold">
            Delivery Address
          </h2>

          <p className="mt-1 text-sm leading-5">
            Mohan Babu University
            <br />
            Tirupati
          </p>
        </section>

        {/* Order ID */}
        <section className="mt-5">
          <h2 className="text-base font-semibold">
            Order ID
          </h2>

          <p className="mt-1 text-sm">
            #FOO12345
          </p>
        </section>

        {/* View order details button */}
        <Link
          href="/order-details"
          className="mt-5 flex h-12 w-full items-center justify-center rounded-xl bg-[#FF6333] text-sm font-semibold text-white shadow-md"
        >
          View Order Details
        </Link>

      </div>
    </main>
  );
}

