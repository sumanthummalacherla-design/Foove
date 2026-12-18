import { randomUUID } from "node:crypto";
import { headers } from "next/headers";
import { auth } from "../../../lib/auth";
import { getDishes } from "../../../features/swipe/data/dishCatalog";
import { getRestaurantOffers } from "../../../features/swipe/data/RestaurantOffers";
import { getAccountFoodData } from "../../../features/user/data/accountFoodData";
import { createOrder, getUserOrder, listUserOrders, type FooveOrder } from "../../../features/user/data/orders";

export const runtime = "nodejs";

async function currentUserId() {
  const session = await auth.api.getSession({ headers: await headers() });
  return session?.user.id ?? null;
}

export async function GET(request: Request) {
  const userId = await currentUserId();
  if (!userId) return Response.json({ error: "Sign in to view orders." }, { status: 401 });
  const orderId = new URL(request.url).searchParams.get("orderId");
  if (orderId) {
    const order = await getUserOrder(userId, orderId);
    if (!order) return Response.json({ error: "Order not found." }, { status: 404 });
    return Response.json({ order }, { headers: { "Cache-Control": "private, no-store" } });
  }
  return Response.json({ orders: await listUserOrders(userId) }, { headers: { "Cache-Control": "private, no-store" } });
}

export async function POST(request: Request) {
  const userId = await currentUserId();
  if (!userId) return Response.json({ error: "Sign in to place an order." }, { status: 401 });
  const input = await request.json().catch(() => null) as Record<string, unknown> | null;
  if (!input || typeof input !== "object") return Response.json({ error: "Invalid order details." }, { status: 400 });

  const dishId = Number(input.dishId);
  const quantity = Number(input.quantity);
  const paymentMethod = input.paymentMethod;
  const deliveryAddressId = typeof input.deliveryAddressId === "string" ? input.deliveryAddressId : "";
  const idempotencyKey = typeof input.idempotencyKey === "string" && input.idempotencyKey.length < 80 ? input.idempotencyKey : "";
  if (!Number.isInteger(dishId) || !Number.isInteger(quantity) || quantity < 1 || quantity > 99 || !["upi", "cod"].includes(String(paymentMethod)) || !idempotencyKey) {
    return Response.json({ error: "Choose a dish, quantity, payment method, and delivery address." }, { status: 400 });
  }

  const [dishes, accountData] = await Promise.all([getDishes(), getAccountFoodData(userId)]);
  const dish = dishes.find((candidate) => candidate.id === dishId);
  const deliveryAddress = accountData.addresses.find((address) => address.id === deliveryAddressId);
  if (!dish || !deliveryAddress) return Response.json({ error: "That dish or delivery address is no longer available." }, { status: 400 });
  const offers = getRestaurantOffers(dish);
  const offer = offers.find((candidate) => candidate.id === input.offerId);
  if (!offer) return Response.json({ error: "Choose an available restaurant offer." }, { status: 400 });

  const now = new Date();
  const order: FooveOrder = {
    orderId: randomUUID(),
    idempotencyKey,
    userId,
    dishId: dish.id,
    dishName: dish.name,
    quantity,
    restaurant: offer.restaurant,
    restaurantRating: offer.rating,
    offerId: offer.id,
    itemPrice: offer.price,
    deliveryFee: 30,
    total: offer.price * quantity + 30,
    deliveryTime: offer.deliveryTime,
    paymentMethod: paymentMethod as FooveOrder["paymentMethod"],
    deliveryAddress: {
      label: deliveryAddress.label,
      recipient: deliveryAddress.recipient,
      phone: deliveryAddress.phone,
      addressLine1: deliveryAddress.addressLine1,
      addressLine2: deliveryAddress.addressLine2,
      city: deliveryAddress.city,
      state: deliveryAddress.state,
      postalCode: deliveryAddress.postalCode,
    },
    status: "Placed",
    createdAt: now,
  };

  const saved = await createOrder(order);
  return Response.json({ orderId: saved.orderId }, { status: 201, headers: { "Cache-Control": "no-store" } });
}
