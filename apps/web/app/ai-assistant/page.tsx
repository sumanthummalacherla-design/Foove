"use client";

import Link from "next/link";
import LocalClock from "../LocalClock";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { FormEvent } from "react";

const suggestions = [
  "Something spicy under ₹300",
  "I want chicken tonight",
  "Something light",
];

export default function AIFoodAssistantPage() {
  const router = useRouter();
  const [craving, setCraving] = useState("");
  const [error, setError] = useState("");

  function findFood(value: string) {
    const prompt = value.trim();
    if (prompt.length < 2) {
      setError("Tell me a little more about what you’re craving.");
      return;
    }
    setError("");
    router.push(`/ai-results?craving=${encodeURIComponent(prompt)}`);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    findFood(craving);
  }

  return (
    <main className="min-h-screen bg-white px-5 pb-10 pt-4 text-gray-900">
      <div className="mx-auto w-full max-w-[353px]">
        <div className="flex h-5 items-center text-xs"><LocalClock /></div>
        <Link href="/home" aria-label="Go back" className="mt-2 block text-2xl leading-none">&larr;</Link>

        <div className="mt-7 flex flex-col items-center text-center">
          <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-purple-100 text-4xl text-purple-700">
            <span aria-hidden="true">✦</span>
            <span className="absolute inset-0 rounded-full border border-purple-200 animate-ping [animation-duration:2.8s]" aria-hidden="true" />
          </div>
          <p className="mt-3 flex items-center gap-2 text-sm font-medium text-purple-700">
            Foove AI Food Assistant
            <span className="h-2 w-2 rounded-full bg-orange-500 animate-pulse" aria-label="Ready" />
          </p>
          <h1 className="mt-5 text-2xl font-bold tracking-tight">What are you craving?</h1>
          <p className="mt-2 max-w-[290px] text-sm leading-6 text-gray-600">
            Tell me what sounds good, your budget, or what you’d like to avoid.
          </p>
        </div>

        <section className="mt-8" aria-labelledby="suggested-prompts">
          <h2 id="suggested-prompts" className="text-sm font-semibold text-gray-800">Try asking</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {suggestions.map((suggestion, index) => (
              <button
                key={suggestion}
                type="button"
                onClick={() => {
                  setCraving(suggestion);
                  findFood(suggestion);
                }}
                className="rounded-full border border-purple-200 bg-purple-50 px-3 py-2 text-left text-xs font-medium text-purple-800 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-purple-300 hover:bg-purple-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
                style={{ animation: `assistant-rise 450ms ease-out ${index * 90}ms both` }}
              >
                {suggestion}
              </button>
            ))}
          </div>
        </section>

        <form onSubmit={handleSubmit} className="mt-7">
          <label htmlFor="craving" className="sr-only">Describe what you’re craving</label>
          <div className="flex min-h-14 items-center gap-2 rounded-2xl border border-gray-200 bg-white px-3 shadow-sm transition focus-within:border-purple-400 focus-within:ring-2 focus-within:ring-purple-100">
            <input
              id="craving"
              value={craving}
              onChange={(event) => setCraving(event.target.value)}
              placeholder="e.g. mild vegetarian food under ₹300"
              maxLength={300}
              className="min-w-0 flex-1 bg-transparent px-1 py-3 text-sm outline-none placeholder:text-gray-400"
            />
            <button
              type="submit"
              aria-label="Find dishes"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-700 text-xl text-white shadow-sm transition hover:scale-105 hover:bg-purple-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 focus-visible:ring-offset-2"
            >
              <span aria-hidden="true">➜</span>
            </button>
          </div>
          {error && <p className="mt-2 text-xs text-rose-600" role="alert">{error}</p>}
        </form>

        <p className="mt-4 text-center text-xs text-gray-400">Your picks are matched against Foove’s menu.</p>
      </div>
    </main>
  );
}
