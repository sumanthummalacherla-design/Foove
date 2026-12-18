"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { fetchAccountFoodData, patchAccountFoodData } from "../features/user/data/clientFoodData";
import { resetSwipeSessionData } from "../features/swipe/data/rejections";

const cuisines = [
  "North-Indian",
  "Chinese",
  "Italian",
  "Mexican",
  "American",
  "South-Indian",
];

export default function Home() {
  const router = useRouter();
  const [foodType, setFoodType] = useState("");
  const [selectedCuisines, setSelectedCuisines] = useState<string[]>([]);
  const [spiceLevel, setSpiceLevel] = useState("");
  const [showValidationErrors, setShowValidationErrors] = useState(false);
  const [isPreferencesLoaded, setIsPreferencesLoaded] = useState(false);
  const [accountError, setAccountError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    void fetchAccountFoodData(controller.signal).then(({ preferences }) => {
      if (preferences) {
        setFoodType(preferences.foodType);
        setSelectedCuisines(preferences.cuisines);
        setSpiceLevel(preferences.spiceLevel);
      }
    }).catch((error: unknown) => setAccountError(error instanceof Error ? error.message : "Could not load preferences."))
      .finally(() => setIsPreferencesLoaded(true));
    return () => controller.abort();
  }, []);

  const toggleCuisine = (cuisine: string) => {
    setSelectedCuisines((current) =>
      current.includes(cuisine)
        ? current.filter((item) => item !== cuisine)
        : [...current, cuisine]
    );
  };

  return (
    <main className="min-h-screen bg-white px-6 py-8 text-black">
      <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-md flex-col">
        
        {/* Heading */}
        <section className="text-center">
          <h1 className="sr-only">
            Tell Us About Your
            <br />
            Taste 🍴
          </h1>

          <div className="mx-auto w-full max-w-[300px]">
            <Image
              src="/preferences-banner-letters.png"
              alt="Tell us about your taste"
              width={2172}
              height={724}
              unoptimized
              className="block h-auto w-full object-contain"
            />
          </div>

          <p className="mt-3 text-sm leading-5">
            We&apos;ll use this to find
            <br />
            food you&apos;ll actually like
          </p>
        </section>
        {accountError && <p role="alert" className="mt-3 text-center text-sm text-rose-700">{accountError}</p>}

        {/* Food Type */}
        <section className="mt-8">
          <h2 className="mb-3 text-xs font-medium">
            What Do You Eat?
          </h2>

          <div className="flex flex-wrap gap-3">
            {["Vegetarian", "Non-Vegetarian", "Eggetarian"].map(
              (type) => (
                <button
                  key={type}
                  type="button"
                  disabled={!isPreferencesLoaded}
                  aria-pressed={foodType === type}
                  onClick={() => setFoodType(type)}
                  className={`rounded-xl px-4 py-2 text-xs shadow-md transition ${
                    foodType === type
                      ? "bg-purple-300 text-purple-900"
                      : "bg-gray-100 text-orange-500"
                  }`}
                >
                  {type}
                </button>
              )
            )}
          </div>
          {showValidationErrors && !foodType && (
            <p className="mt-2 text-xs text-red-600" role="alert">
              Select a food type to continue.
            </p>
          )}
        </section>

        {/* Cuisines */}
        <section className="mt-7">
          <h2 className="mb-3 text-xs font-medium">
            Favourite Cuisines
          </h2>

          <div className="flex flex-wrap gap-3">
            {cuisines.map((cuisine) => (
              <button
                key={cuisine}
                type="button"
                disabled={!isPreferencesLoaded}
                aria-pressed={selectedCuisines.includes(cuisine)}
                onClick={() => toggleCuisine(cuisine)}
                className={`rounded-xl px-4 py-2 text-xs shadow-md transition ${
                  selectedCuisines.includes(cuisine)
                    ? "bg-purple-300 text-purple-900"
                    : "bg-gray-100 text-orange-500"
                }`}
              >
                {cuisine}
              </button>
            ))}
          </div>
          {showValidationErrors && selectedCuisines.length === 0 && (
            <p className="mt-2 text-xs text-red-600" role="alert">
              Select at least one favourite cuisine to continue.
            </p>
          )}
        </section>

        {/* Spice Preference */}
        <section className="mt-7">
          <h2 className="mb-3 text-xs font-medium">
            Spice Preference
          </h2>

          <div className="flex gap-3">
            {["Mild", "Medium", "Spicy"].map((level) => (
              <button
                key={level}
                type="button"
                  disabled={!isPreferencesLoaded}
                aria-pressed={spiceLevel === level}
                onClick={() => setSpiceLevel(level)}
                className={`rounded-xl px-4 py-2 text-xs shadow-md transition ${
                  spiceLevel === level
                    ? "bg-purple-300 text-purple-900"
                    : "bg-gray-100 text-orange-500"
                }`}
              >
                {level}
              </button>
            ))}
          </div>
          {showValidationErrors && !spiceLevel && (
            <p className="mt-2 text-xs text-red-600" role="alert">
              Select a spice preference to continue.
            </p>
          )}
        </section>

        <div
          aria-hidden="true"
          className="pointer-events-none flex min-h-[120px] flex-1 items-center justify-center"
        >
          <Image
            src="/delivery-boy-cutout.png"
            alt=""
            width={1254}
            height={1254}
            className="h-56 w-56 object-contain opacity-[0.24]"
          />
        </div>

        {/* Continue */}
        <button
          disabled={!isPreferencesLoaded}
          className="mt-auto w-full rounded-xl bg-orange-500 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-orange-600"
          onClick={() => {
            setShowValidationErrors(true);
            if (!foodType || selectedCuisines.length === 0 || !spiceLevel) {
              return;
            }

            setShowValidationErrors(false);
            void patchAccountFoodData({ preferences: { foodType, cuisines: selectedCuisines, spiceLevel }, rejectedDishIds: [] })
              .then(() => {
                resetSwipeSessionData();
                router.push("/home");
              })
              .catch((error: unknown) => setAccountError(error instanceof Error ? error.message : "Could not save preferences."));
          }}
        >
          Continue
        </button>
      </div>
    </main>
  );
}
