import type { FoodPreferences } from "../../preferences/storage";
import { mongoDb } from "../../../lib/mongodb";

export type AccountFoodData = {
  preferences: FoodPreferences | null;
  savedDishIds: number[];
  rejectedDishIds: number[];
  addresses: SavedAddress[];
};

export type SavedAddress = {
  id: string;
  label: "Home" | "Work" | "Other";
  recipient: string;
  phone: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  state: string;
  postalCode: string;
  isDefault: boolean;
};

export type AccountFoodDataPatch = Partial<AccountFoodData>;

type StoredAccountFoodData = AccountFoodData & {
  userId: string;
  createdAt: Date;
  updatedAt: Date;
};

const accountFoodDataCollection = mongoDb.collection<StoredAccountFoodData>("foove_user_data");
let accountFoodDataIndex: Promise<string> | undefined;

async function ensureAccountFoodDataIndex() {
  accountFoodDataIndex ??= accountFoodDataCollection
    .createIndex({ userId: 1 }, { unique: true })
    .catch((error) => {
      accountFoodDataIndex = undefined;
      throw error;
    });
  await accountFoodDataIndex;
}

export async function getAccountFoodData(userId: string): Promise<AccountFoodData> {
  await ensureAccountFoodDataIndex();
  const stored = await accountFoodDataCollection.findOne({ userId });
  return {
    preferences: stored?.preferences ?? null,
    savedDishIds: stored?.savedDishIds ?? [],
    rejectedDishIds: stored?.rejectedDishIds ?? [],
    addresses: stored?.addresses ?? [],
  };
}

export async function updateAccountFoodData(userId: string, patch: AccountFoodDataPatch) {
  await ensureAccountFoodDataIndex();
  const now = new Date();
  await accountFoodDataCollection.updateOne(
    { userId },
    {
      $set: { ...patch, updatedAt: now },
      $setOnInsert: { userId, createdAt: now },
    },
    { upsert: true },
  );
  return getAccountFoodData(userId);
}