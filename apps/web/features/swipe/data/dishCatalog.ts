import { dishes as initialMenu, type Dish } from "./Dishes";
import { getDishIngredients } from "./recommendations";
import { mongoDb } from "../../../lib/mongodb";

type StoredDish = Dish & { _id?: unknown; isActive?: boolean; createdAt?: Date; updatedAt?: Date };
const collection = mongoDb.collection<StoredDish>("dishes");
let initializePromise: Promise<void> | undefined;

async function initializeCatalog() {
  initializePromise ??= (async () => {
    await collection.createIndex({ id: 1 }, { unique: true });
    const now = new Date();
    if (initialMenu.length) {
      await collection.bulkWrite(initialMenu.map((dish) => ({
        updateOne: {
          filter: { id: dish.id },
          update: { $setOnInsert: { ...dish, ingredients: getDishIngredients(dish.id), isActive: true, createdAt: now, updatedAt: now } },
          upsert: true,
        },
      })), { ordered: false });
    }
  })().catch((error) => {
    initializePromise = undefined;
    throw error;
  });
  await initializePromise;
}

export async function getDishes(): Promise<Dish[]> {
  await initializeCatalog();
  return collection.find({ isActive: { $ne: false } }, { projection: { _id: 0 } }).sort({ id: 1 }).toArray();
}

export async function getDishById(id: number): Promise<Dish | null> {
  await initializeCatalog();
  return collection.findOne({ id, isActive: { $ne: false } }, { projection: { _id: 0 } });
}