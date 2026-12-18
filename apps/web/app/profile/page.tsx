import Link from "next/link";
import ProfileAccount from "./profile-account";
import LocalClock from "../LocalClock";
const accountLinks = [
  { label: "My Orders", href: "/orders" },
  { label: "Saved Dishes", href: "/saved" },
  { label: "Food Preferences", href: "/" },
  { label: "Address", href: "/addressess" },
];

const supportLinks = [
  { label: "Settings", href: "/settings" },
  { label: "Help & Support", href: "/settings" },
];

export default function ProfilePage() {
  return (
    <main className="min-h-screen bg-white px-5 pt-3 text-gray-900">
      <div className="mx-auto w-full max-w-[353px]">

        {/* Status bar */}
        <div className="flex h-4 items-center text-[11px]">
          <LocalClock />
        </div>

        {/* Back arrow */}
        <Link href="/home" aria-label="Go back" className="mt-1 block text-2xl leading-none">&larr;</Link>

        <ProfileAccount />

        {/* Divider */}
        <div className="mt-3 border-t border-gray-300" />

        {/* Account menu */}
        <nav aria-label="Account menu" className="py-3">
          {accountLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="flex h-5 w-full items-center justify-between px-3 text-xs"
            >
              <span>{link.label}</span>
              <span className="text-lg leading-none">›</span>
            </Link>
          ))}
        </nav>

        {/* Divider */}
        <div className="border-t border-gray-300" />

        {/* Settings and support */}
        <nav aria-label="Settings and support" className="py-3">
          {supportLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="flex h-5 w-full items-center justify-between px-3 text-xs"
            >
              <span>{link.label}</span>
              <span className="text-lg leading-none">›</span>
            </Link>
          ))}
        </nav>

      </div>
    </main>
  );
}
