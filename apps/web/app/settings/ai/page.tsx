import Link from "next/link";
import SettingsSubpage from "../SettingsSubpage";

export default function AISettingsPage() {
  const openAIConnected = Boolean(process.env.OPENAI_API_KEY);

  return (
    <SettingsSubpage title="A.I settings">
      <section className="rounded-2xl border border-gray-200 p-4">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-sm font-semibold">Recommendation engine</h2>
          <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${openAIConnected ? "bg-emerald-50 text-emerald-700" : "bg-orange-50 text-orange-700"}`}>
            {openAIConnected ? "OpenAI key configured" : "Smart menu matching"}
          </span>
        </div>
        <p className="mt-2 text-sm leading-6 text-gray-600">
          {openAIConnected
            ? "OpenAI is configured to interpret cravings and explain recommendations from the sample menu. If the API is unavailable, Foove falls back to local menu matching."
            : "Foove currently matches cravings against the sample menu. Add an OpenAI API key to enable AI generated recommendations."}
        </p>
      </section>

      <section className="rounded-2xl border border-gray-200 p-4">
        <h2 className="text-sm font-semibold">Personalization</h2>
        <p className="mt-2 text-sm leading-6 text-gray-600">
          Your selected food type, cuisines, spice level, and liked or rejected dishes help order suggestions. Rejected dishes are excluded, while ingredient and restaurant patterns influence nearby choices.
        </p>
      </section>

      <section className="rounded-2xl bg-purple-50 p-4">
        <h2 className="text-sm font-semibold text-purple-900">Model boundaries</h2>
        <p className="mt-2 text-sm leading-6 text-purple-900/80">
          Recommendations are limited to dishes Foove already knows about. Prices, ratings, delivery estimates, and restaurant details come from sample app data.
        </p>
      </section>

      <Link href="/ai-assistant" className="flex h-11 items-center justify-center rounded-xl bg-purple-700 text-sm font-semibold text-white transition hover:bg-purple-800">
        Open AI Food Assistant
      </Link>
    </SettingsSubpage>
  );
}
