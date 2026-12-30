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
    const activeIds = initialMenu.map((dish) => dish.id);
    if (initialMenu.length) {
      await collection.bulkWrite(initialMenu.map((dish) => ({
        updateOne: {
          filter: { id: dish.id },
          update: {
            $setOnInsert: { ...dish, ingredients: getDishIngredients(dish.id), createdAt: now },
            $set: { isActive: true, updatedAt: now },
          },
          upsert: true,
        },
      })), { ordered: false });
      await collection.updateMany(
        { id: { $nin: activeIds } },
        { $set: { isActive: false, updatedAt: now } },
      );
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