import Link from "next/link";
import LocalClock from "../LocalClock";
import AddressesManager from "./AddressesManager";
export default async function AddressesPage({ searchParams }: { searchParams: Promise<{ returnTo?: string }> }) {
  const { returnTo } = await searchParams;
  const safeReturnTo = returnTo?.startsWith("/checkout?") && !returnTo.startsWith("//") ? returnTo : null;
  return (
    <main className="min-h-screen bg-white px-5 pt-3 text-gray-900">
      <div className="mx-auto w-full max-w-[353px]">

        {/* Status bar */}
        <div className="flex h-4 items-center text-[11px]">
          <LocalClock />
        </div>

        {/* Back arrow */}
        <Link href={safeReturnTo ?? "/profile"} aria-label="Go back" className="mt-1 block text-2xl leading-none">&larr;</Link>

        {/* Page title */}
        <p className="ml-7 mt-2 text-sm text-gray-500">
          Addresses
        </p>

        <section className="mt-5 px-4">
          <h1 className="text-sm font-semibold">
            Saved addresses
          </h1>
          <AddressesManager returnTo={safeReturnTo} />
        </section>

      </div>
    </main>
  );
}
