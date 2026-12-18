import type { Dish } from "./Dishes";

export type RestaurantOffer = {
  id: string;
  restaurant: string;
  rating: number;
  price: number;
  deliveryTime: string;
};

const alternativeRestaurants: Record<string, [string, string]> = {
  "North-Indian": ["Spice Junction", "Deccan Dum House"],
  Chinese: ["Dragon Bowl", "Golden Wok"],
  Italian: ["Bella Italia", "Pasta Street"],
  Mexican: ["Taco Town", "Casa Mexicana"],
  American: ["Burger Barn", "Smokehouse Grill"],
  "South-Indian": ["Dosa Plaza", "Saravana Bhavan"],
};

function estimatePrice(price: number, multiplier: number) {
  return Math.max(50, Math.round((price * multiplier) / 10) * 10);
}

export function getRestaurantOffers(dish: Dish): RestaurantOffer[] {
  const [firstAlternative, secondAlternative] = alternativeRestaurants[dish.cuisines[0]] ?? [
    "Foove Kitchen",
    "Local Favourites",
  ];
  const firstRestaurant = firstAlternative === dish.restaurant
    ? `${firstAlternative} Express`
    : firstAlternative;
  const secondRestaurant = secondAlternative === dish.restaurant || secondAlternative === firstRestaurant
    ? `${secondAlternative} Kitchen`
    : secondAlternative;
  const baseMinutes = Number(dish.deliveryTime.match(/\d+/)?.[0] ?? 25);
  const firstRestaurantRating = Math.min(5, Math.round((dish.rating - 0.1) * 10) / 10);
  const secondRestaurantRating = Math.min(5, Math.round((dish.rating + 0.1) * 10) / 10);

  return [
    {
      id: `${dish.id}-original`,
      restaurant: dish.restaurant,
      rating: dish.rating,
      price: dish.price,
      deliveryTime: dish.deliveryTime,
    },
    {
      id: `${dish.id}-alternative-1`,
      restaurant: firstRestaurant,
      rating: firstRestaurantRating,
      price: estimatePrice(dish.price, 0.94),
      deliveryTime: `${baseMinutes + 5}–${baseMinutes + 15} min`,
    },
    {
      id: `${dish.id}-alternative-2`,
      restaurant: secondRestaurant,
      rating: secondRestaurantRating,
      price: estimatePrice(dish.price, 1.08),
      deliveryTime: `${baseMinutes + 10}–${baseMinutes + 20} min`,
    },
  ].filter((offer, index, offers) =>
    offers.findIndex((candidate) => candidate.restaurant === offer.restaurant) === index,
  );
}
