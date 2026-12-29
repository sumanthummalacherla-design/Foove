import { mongoDb } from "../../../lib/mongodb";

export type FooveOrder = {
  orderId: string;
  idempotencyKey: string;
  userId: string;
  dishId: number;
  dishName: string;
  quantity: number;
  restaurant: string;
  restaurantRating: number;
  offerId: string;
  itemPrice: number;
  deliveryFee: number;
  total: number;
  deliveryTime: string;
  paymentMethod: "upi" | "cod";
  deliveryAddress: {
    label: string;
    recipient: string;
    phone: string;
    addressLine1: string;
    addressLine2: string;
    city: string;
    state: string;
    postalCode: string;
  };
  status: "Placed" | "Preparing" | "On the way" | "Delivered" | "Cancelled";
  createdAt: Date;
};

type StoredOrder = FooveOrder & { _id?: unknown };
const collection = mongoDb.collection<StoredOrder>("foove_orders");
let indexesReady: Promise<void> | undefined;

async function ensureIndexes() {
  indexesReady ??= Promise.all([
    collection.createIndex({ userId: 1, createdAt: -1 }),
    collection.createIndex({ userId: 1, idempotencyKey: 1 }, { unique: true }),
  ]).then(() => undefined).catch((error) => {
    indexesReady = undefined;
    throw error;
  });
  await indexesReady;
}

export async function createOrder(order: FooveOrder) {
  await ensureIndexes();
  try {
    await collection.insertOne(order);
    return order;
  } catch (error) {
    if (error && typeof error === "object" && "code" in error && error.code === 11000) {
      const existing = await collection.findOne({ userId: order.userId, idempotencyKey: order.idempotencyKey }, { projection: { _id: 0 } });
      if (existing) return existing;
    }
    throw error;
  }
}

export async function listUserOrders(userId: string) {
  await ensureIndexes();
  return collection.find({ userId }, { projection: { _id: 0, userId: 0, idempotencyKey: 0 } }).sort({ createdAt: -1 }).toArray();
}

export async function getUserOrder(userId: string, orderId: string) {
  await ensureIndexes();
  return collection.findOne({ userId, orderId }, { projection: { _id: 0, userId: 0, idempotencyKey: 0 } });
}