import Link from "next/link";
import LocalClock from "../LocalClock";

const accountSettings = [
  { label: "Privacy & Security", href: "/settings/privacy" },
  { label: "A.I settings", href: "/settings/ai" },
];

const supportSettings = [
  { label: "Help & Support", href: "/settings/help" },
  { label: "About Foove", href: "/settings/about" },
];

function SettingsGroup({
  title,
  items,
}: {
  title?: string;
  items: { label: string; href: string }[];
}) {
  return (
    <section className="px-2 py-2">
      {title && <h2 className="mb-2 text-sm font-semibold">{title}</h2>}
      <div>
        {items.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className="flex h-9 w-full items-center justify-between text-sm"
          >
            <span>{item.label}</span>
            <span className="pr-2 text-xl leading-none text-gray-800">&rsaquo;</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default function SettingsPage() {
  return (
    <main className="min-h-screen bg-white px-5 pt-3 text-gray-900">
      <div className="mx-auto w-full max-w-[353px]">
        <div className="flex h-4 items-center text-[11px]"><LocalClock /></div>
        <Link href="/profile" aria-label="Go back" className="mt-1 block text-2xl leading-none">&larr;</Link>
        <h1 className="ml-7 mt-2 text-sm text-gray-500">Settings</h1>

        <SettingsGroup title="Account" items={accountSettings} />
        <div className="border-t border-gray-300" />

        <section className="px-2 py-2">
          <h2 className="mb-2 text-sm font-semibold">Preferences</h2>
          <Link href="/" className="flex h-9 w-full items-center justify-between text-sm">
            <span>Food Preferences</span>
            <span className="pr-2 text-xl leading-none text-gray-800">&rsaquo;</span>
          </Link>
        </section>

        <div className="border-t border-gray-300" />
        <SettingsGroup items={supportSettings} />
      </div>
    </main>
  );
}
