import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getRestaurantBySlug } from "../../../features/swipe/data/restaurantCatalog";
import { getDishes } from "../../../features/swipe/data/dishCatalog";
import LocalClock from "../../LocalClock";

type RestaurantMenuPageProps = {
  params: Promise<{ id: string }>;
};

export default async function RestaurantMenuPage({ params }: RestaurantMenuPageProps) {
  const { id } = await params;
  const restaurant = getRestaurantBySlug(id, await getDishes());
  if (!restaurant) notFound();

  const heroDish = restaurant.menuItems[0]?.dish;

  return (
    <main className="min-h-screen bg-[#fffaf7] px-4 pb-10 pt-3 text-gray-900">
      <div className="mx-auto w-full max-w-[420px]">
        <div className="flex h-4 items-center text-[11px]"><LocalClock /></div>
        <Link href="/home" aria-label="Back to dishes" className="mt-1 block text-2xl leading-none">&larr;</Link>

        <header className="mt-4 overflow-hidden rounded-2xl bg-white shadow-sm">
          <div className="relative h-40 bg-orange-50">
            {heroDish && (
              <Image
                src={`/dishes/${String(heroDish.id).padStart(2, "0")}.jpg`}
                alt={`${restaurant.name} menu`}
                fill
                sizes="(max-width: 640px) 100vw, 420px"
                className="object-cover"
              />
            )}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 to-transparent p-4 pt-10 text-white">
              <h1 className="text-xl font-bold">{restaurant.name}</h1>
              <p className="mt-1 text-xs text-white/90">{restaurant.cuisines.join(" · ")}</p>
            </div>
          </div>
          <div className="flex items-center justify-between px-4 py-3 text-xs text-gray-600">
            <span className="font-semibold text-amber-600">★ {restaurant.rating.toFixed(1)} average rating</span>
            <span>{restaurant.menuItems.length} menu items</span>
          </div>
        </header>

        <div className="mb-3 mt-6 flex items-end justify-between">
          <h2 className="text-lg font-bold">Menu</h2>
          <span className="text-xs text-gray-500">Sample restaurant menu</span>
        </div>

        <section className="space-y-3" aria-label={`${restaurant.name} menu items`}>
          {restaurant.menuItems.map(({ dish, offer }) => (
            <article key={dish.id} className="flex gap-3 rounded-2xl border border-orange-100 bg-white p-3 shadow-sm">
              <Link
                href={`/dish-details?id=${dish.id}`}
                className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-orange-50"
                aria-label={`View ${dish.name} details`}
              >
                <Image
                  src={`/dishes/${String(dish.id).padStart(2, "0")}.jpg`}
                  alt={dish.name}
                  fill
                  sizes="96px"
                  className="object-cover"
                />
              </Link>

              <div className="flex min-w-0 flex-1 flex-col">
                <Link href={`/dish-details?id=${dish.id}`} className="font-semibold text-gray-900 hover:text-orange-600">
                  {dish.name}
                </Link>
                <p className="mt-1 text-xs text-gray-500">★ {offer.rating.toFixed(1)} · {dish.spiceLevel} · {offer.deliveryTime}</p>
                <div className="mt-auto flex items-end justify-between gap-2 pt-2">
                  <span className="text-sm font-bold text-purple-800">₹{offer.price}</span>
                  <Link
                    href={`/cart?dishId=${dish.id}&offerId=${encodeURIComponent(offer.id)}`}
                    className="rounded-lg border border-orange-500 px-3 py-1.5 text-xs font-semibold text-orange-600 transition-colors hover:bg-orange-50"
                  >
                    Add
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}
