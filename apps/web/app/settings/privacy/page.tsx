import SettingsSubpage from "../SettingsSubpage";

export default function PrivacySettingsPage() {
  return (
    <SettingsSubpage title="Privacy & Security">
      <section className="rounded-2xl border border-gray-200 p-4">
        <h2 className="text-sm font-semibold">Your Foove data</h2>
        <p className="mt-2 text-sm leading-6 text-gray-600">
          Food preferences and liked or rejected dish choices are saved in this browser to personalize your recommendations. Your active swipe session is kept in session storage.
        </p>
      </section>

      <section className="rounded-2xl border border-gray-200 p-4">
        <h2 className="text-sm font-semibold">When AI recommendations are enabled</h2>
        <p className="mt-2 text-sm leading-6 text-gray-600">
          Foove sends your craving, saved food preferences, swipe IDs, and eligible sample menu dishes to OpenAI to create recommendations. The API key is used on the server and is not sent to your browser.
        </p>
      </section>

      <section className="rounded-2xl bg-orange-50 p-4">
        <h2 className="text-sm font-semibold text-orange-900">Demo account</h2>
        <p className="mt-2 text-sm leading-6 text-gray-700">
          This sample app has no sign-in or secure account vault. Avoid entering passwords, payment details, or other sensitive information into food searches.
        </p>
      </section>
    </SettingsSubpage>
  );
}
