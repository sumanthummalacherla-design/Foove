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
          Your account uses email and password sign-in. Foove stores your preferences, saved dishes, and rejected dishes in your account&apos;s MongoDB record. Avoid entering passwords or payment details into food searches.
        </p>
      </section>
    </SettingsSubpage>
  );
}
