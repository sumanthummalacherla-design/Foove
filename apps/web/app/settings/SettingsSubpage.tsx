import Link from "next/link";
import LocalClock from "../LocalClock";
import type { ReactNode } from "react";

export default function SettingsSubpage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <main className="min-h-screen bg-white px-5 pb-10 pt-3 text-gray-900">
      <div className="mx-auto w-full max-w-[353px]">
        <div className="flex h-4 items-center text-[11px]"><LocalClock /></div>
        <Link href="/settings" aria-label="Back to Settings" className="mt-1 block text-2xl leading-none">&larr;</Link>
        <h1 className="ml-7 mt-2 text-sm text-gray-500">{title}</h1>
        <div className="mt-5 space-y-4">{children}</div>
        <Link
          href="/settings"
          className="mt-8 flex h-11 w-full items-center justify-center rounded-xl border border-orange-500 text-sm font-medium text-orange-600 transition-colors hover:bg-orange-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
        >
          Back to Settings
        </Link>
      </div>
    </main>
  );
}
