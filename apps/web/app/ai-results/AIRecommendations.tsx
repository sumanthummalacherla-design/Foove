"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { useDishCatalog } from "../../features/swipe/data/DishCatalogProvider";
import LocalClock from "../LocalClock";

type RecommendationResult = {
  mode: "openai" | "local";
  notice?: string;
  message: string;
  recommendations: { dishId: number; reason: string }[];
};

export default function AIRecommendations({ craving }: { craving: string }) {
  const { dishes } = useDishCatalog();
  const [result, setResult] = useState<RecommendationResult | null>(null);
  const [error, setError] = useState("");
  const [retryToken, setRetryToken] = useState(0);
  const safeCraving = craving.trim().slice(0, 300);

  const loadRecommendations = useCallback(async (signal: AbortSignal) => {
    if (safeCraving.length < 2) {
      setError("Go back and tell me a little more about what you’re craving.");
      return;
    }

    setError("");
    setResult(null);
    try {
      const response = await fetch("/api/food-assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          craving: safeCraving,
        }),
        signal,
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "I couldn’t find recommendations right now.");
      setResult(data as RecommendationResult);
    } catch (requestError) {
      if (signal.aborted) return;
      setError(requestError instanceof Error ? requestError.message : "I couldn’t find recommendations right now.");
    }
  }, [safeCraving]);

  useEffect(() => {
    const controller = new AbortController();
    void loadRecommendations(controller.signal);
    return () => controller.abort();
  }, [loadRecommendations, retryToken]);

  const recommendations = (result?.recommendations ?? [])
    .map((recommendation) => ({
      ...recommendation,
      dish: dishes.find((dish) => dish.id === recommendation.dishId),
    }))
    .filter((recommendation) => recommendation.dish);

  return (
    <main className="min-h-screen bg-[#fffaf7] px-5 pb-10 pt-4 text-gray-900">
      <div className="mx-auto w-full max-w-[420px]">
        <div className="flex h-5 items-center text-xs"><LocalClock /></div>
        <Link href="/ai-assistant" aria-label="Back to AI Food Assistant" className="mt-2 block text-2xl leading-none">&larr;</Link>

        <header className="mt-6 rounded-3xl bg-gradient-to-br from-purple-800 via-purple-700 to-orange-500 p-5 text-white shadow-lg">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/75">
            {result?.mode === "openai" ? "Foove AI picks" : "Foove smart picks"}
          </p>
          <h1 className="mt-2 text-2xl font-bold">A little something for you</h1>
          <p className="mt-2 text-sm leading-5 text-white/90">“{safeCraving || "Your craving"}”</p>
          {result?.mode === "local" && result.notice && (
            <p className="mt-3 text-[11px] text-white/75">{result.notice}</p>
          )}
        </header>

        {result && !error && (
          <p className="mt-5 text-sm leading-6 text-gray-700" role="status">
            <span className="mr-2 inline-block text-purple-600 animate-pulse" aria-hidden="true">✦</span>
            {result.message}
          </p>
        )}

        {error ? (
          <section className="mt-7 rounded-2xl border border-rose-200 bg-white p-5 text-center shadow-sm" role="alert">
            <p className="text-sm text-rose-700">{error}</p>
            <button
              type="button"
              onClick={() => setRetryToken((current) => current + 1)}
              className="mt-4 rounded-xl bg-purple-700 px-4 py-2 text-sm font-medium text-white"
            >
              Try again
            </button>
          </section>
        ) : !result ? (
          <section className="mt-6 space-y-4" aria-label="Finding recommendations" aria-busy="true">
            <div className="flex items-center gap-3 rounded-2xl bg-purple-50 px-4 py-3 text-sm text-purple-800">
              <span className="h-5 w-5 animate-spin rounded-full border-2 border-purple-200 border-t-purple-700" aria-hidden="true" />
              Finding a good match in the Foove menu…
            </div>
            {[0, 1, 2].map((item) => (
              <div key={item} className="h-44 animate-pulse rounded-2xl bg-white shadow-sm" />
            ))}
          </section>
        ) : recommendations.length ? (
          <section className="mt-5 space-y-4" aria-label="Recommended dishes">
            {recommendations.map(({ dish, reason }, index) => dish && (
              <Link
                key={dish.id}
                href={`/dish-details?id=${dish.id}`}
                className="group block overflow-hidden rounded-2xl border border-orange-100 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-600"
                style={{ animation: `assistant-rise 380ms ease-out ${index * 70}ms both` }}
              >
                <div className="relative h-40 overflow-hidden bg-orange-50">
                  <Image
                    src={`/dishes/${String(dish.id).padStart(2, "0")}.jpg`}
                    alt={dish.name}
                    fill
                    sizes="(max-width: 640px) 100vw, 420px"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute right-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-xs font-semibold text-amber-600 shadow">
                    ★ {dish.rating.toFixed(1)}
                  </span>
                </div>
                <div className="p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h2 className="font-semibold text-gray-900">{dish.name}</h2>
                      <p className="mt-1 text-xs text-gray-500">{dish.restaurant} · {dish.cuisines.join(" · ")}</p>
                    </div>
                    <span className="shrink-0 text-sm font-bold text-purple-800">₹{dish.price}</span>
                  </div>
                  <p className="mt-3 text-xs leading-5 text-gray-600">{reason}</p>
                  <p className="mt-2 text-xs text-gray-500">Delivery estimate: {dish.deliveryTime}</p>
                  <p className="mt-3 text-xs font-semibold text-orange-600">Compare restaurant options <span aria-hidden="true">→</span></p>
                </div>
              </Link>
            ))}
          </section>
        ) : (
          <section className="mt-6 rounded-2xl border border-orange-100 bg-white p-5 text-center shadow-sm">
            <p className="text-sm font-medium text-gray-800">No menu dishes fit that combination yet.</p>
            <p className="mt-2 text-xs text-gray-500">Try a different budget, spice level, or food type.</p>
          </section>
        )}

        <Link
          href="/ai-assistant"
          className="mt-6 flex h-11 w-full items-center justify-center rounded-xl border border-purple-200 bg-white text-sm font-medium text-purple-800 transition-colors hover:bg-purple-50"
        >
          Try another craving
        </Link>
      </div>
    </main>
  );
}
