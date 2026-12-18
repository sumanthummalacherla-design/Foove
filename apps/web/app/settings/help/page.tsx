import Link from "next/link";
import SettingsSubpage from "../SettingsSubpage";

const helpTopics = [
  {
    title: "Set your taste",
    detail: "Choose a food type, cuisines, and spice level before opening your dish deck.",
  },
  {
    title: "Swipe to shape suggestions",
    detail: "Swipe right to like a dish. Swipe left to reject it and lower the rank of dishes with similar ingredients or restaurants.",
  },
  {
    title: "Find dishes again",
    detail: "Use Search to find dishes directly, including dishes you previously passed on. Your liked dishes are collected after you finish the swipe deck.",
  },
  {
    title: "Compare before ordering",
    detail: "Open a dish to compare sample restaurant options, ratings, prices, and delivery estimates. Checkout and UPI are demo flows.",
  },
];

export default function HelpSettingsPage() {
  return (
    <SettingsSubpage title="Help & Support">
      <p className="text-sm leading-6 text-gray-600">
        A quick guide to using Foove’s food discovery and ordering demo.
      </p>

      {helpTopics.map((topic, index) => (
        <section key={topic.title} className="flex gap-3 rounded-2xl border border-gray-200 p-4">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-orange-100 text-xs font-bold text-orange-700">
            {index + 1}
          </span>
          <div>
            <h2 className="text-sm font-semibold">{topic.title}</h2>
            <p className="mt-1 text-sm leading-6 text-gray-600">{topic.detail}</p>
          </div>
        </section>
      ))}

      <Link href="/ai-assistant" className="flex h-11 items-center justify-center rounded-xl bg-purple-700 text-sm font-semibold text-white transition hover:bg-purple-800">
        Ask the AI Food Assistant
      </Link>
    </SettingsSubpage>
  );
}
