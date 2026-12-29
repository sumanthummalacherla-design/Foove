import Link from "next/link";
import LocalClock from "../../LocalClock";

export default function AboutFoovePage() {
  return (
    <main className="min-h-screen bg-white px-5 pb-6 pt-3 text-gray-900">
      <div className="mx-auto w-full max-w-[353px]">
        <div className="flex h-4 items-center text-[11px]"><LocalClock /></div>

        <Link
          href="/settings"
          aria-label="Back to Settings"
          className="mt-1 block text-2xl leading-none"
        >
          &larr;
        </Link>

        <h1 className="ml-7 mt-2 text-sm text-gray-500">About Foove</h1>

        <section className="mt-6 rounded-2xl bg-orange-50 p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-orange-600">
            Swipe. Discover. Eat.
          </p>
          <h2 className="mt-2 text-2xl font-bold text-purple-900">
            Find your next favourite dish.
          </h2>
          <p className="mt-3 text-sm leading-6 text-gray-700">
            Foove helps you explore food one dish at a time. Swipe right to save
            dishes you like, or left to pass and help shape future suggestions.
          </p>
        </section>

        <section className="mt-5 space-y-3 text-sm leading-6 text-gray-700">
          <h2 className="font-semibold text-gray-900">How Foove works</h2>
          <p>
            Set your food preferences, browse dish recommendations, and compare
            restaurant options, ratings, and prices when you find something you
            want to order.
          </p>
          <p>
            Your swipes help sort recommendations around ingredients and
            restaurants you tend to prefer or pass on.
          </p>
        </section>

        <Link
          href="/settings"
          className="mt-8 flex h-11 w-full items-center justify-center rounded-xl border border-orange-500 text-sm font-medium text-orange-600 transition-colors hover:bg-orange-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
        >
          Back to Settings
        </Link>

        <p className="mt-6 text-center text-xs text-gray-900/40">
          created by Suman Thummalacherla
        </p>
      </div>
    </main>
  );
}