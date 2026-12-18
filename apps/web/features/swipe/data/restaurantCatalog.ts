import type { Dish } from "./Dishes";
import { getRestaurantOffers, type RestaurantOffer } from "./RestaurantOffers";

export function getRestaurantSlug(name: string) {
  return name
    .normalize("NFKD")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export type RestaurantMenuItem = {
  dish: Dish;
  offer: RestaurantOffer;
};

export type RestaurantCatalogEntry = {
  slug: string;
  name: string;
  cuisines: string[];
  rating: number;
  menuItems: RestaurantMenuItem[];
};

export function getRestaurantCatalog(dishes: Dish[]): RestaurantCatalogEntry[] {
  const restaurants = new Map<string, RestaurantCatalogEntry>();

  for (const dish of dishes) {
    for (const offer of getRestaurantOffers(dish)) {
      const slug = getRestaurantSlug(offer.restaurant);
      const restaurant = restaurants.get(slug) ?? {
        slug,
        name: offer.restaurant,
        cuisines: [],
        rating: 0,
        menuItems: [],
      };

      if (!restaurant.menuItems.some((item) => item.dish.id === dish.id)) {
        restaurant.menuItems.push({ dish, offer });
        restaurant.rating += offer.rating;
      }
      for (const cuisine of dish.cuisines) {
        if (!restaurant.cuisines.includes(cuisine)) restaurant.cuisines.push(cuisine);
      }
      restaurants.set(slug, restaurant);
    }
  }

  return [...restaurants.values()]
    .map((restaurant) => ({
      ...restaurant,
      rating: restaurant.menuItems.length
        ? Number((restaurant.rating / restaurant.menuItems.length).toFixed(1))
        : 0,
    }))
    .sort((left, right) => left.name.localeCompare(right.name));
}

export function getRestaurantBySlug(slug: string, dishes: Dish[]) {
  return getRestaurantCatalog(dishes).find((restaurant) => restaurant.slug === slug);
}
