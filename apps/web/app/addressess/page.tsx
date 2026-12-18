import Link from "next/link";
import LocalClock from "../LocalClock";
export default function AddressesPage() {
  return (
    <main className="min-h-screen bg-white px-5 pt-3 text-gray-900">
      <div className="mx-auto w-full max-w-[353px]">

        {/* Status bar */}
        <div className="flex h-4 items-center text-[11px]">
          <LocalClock />
        </div>

        {/* Back arrow */}
        <Link href="/profile" aria-label="Go back" className="mt-1 block text-2xl leading-none">&larr;</Link>

        {/* Page title */}
        <p className="ml-7 mt-2 text-sm text-gray-500">
          Addresses
        </p>

        {/* Saved addresses */}
        <section className="mt-5 px-4">
          <h1 className="text-sm font-semibold">
            Saved addresses
          </h1>

          {/* Home address card */}
          <article className="mt-4 w-[220px] rounded-lg bg-gray-200 px-2 py-2">
            <h2 className="text-sm font-medium">
              Home
            </h2>

            <p className="text-xs leading-4">
              123, Example Street
            </p>

            <p className="text-xs leading-4">
              Nellore, Andhra Pradesh
            </p>
          </article>
        </section>

        {/* Add new address button */}
        <button
          type="button"
          className="mx-auto mt-[120px] flex h-12 w-[95%] items-center justify-center rounded-xl bg-[#FF6333] text-sm font-semibold text-white shadow-md"
        >
          + Add New Address
        </button>

      </div>
    </main>
  );
}
