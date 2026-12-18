import { mongoDb } from "../../../lib/mongodb";

const collection = mongoDb.collection<{
  userId: string;
  windowStart: Date;
  count: number;
  expiresAt: Date;
}>("foove_rate_limits");

let indexSetup: Promise<void> | undefined;
const WINDOW_MS = 60_000;
const WINDOW_LIMIT = 12;

async function ensureIndexes() {
  indexSetup ??= Promise.all([
    collection.createIndex({ userId: 1, windowStart: 1 }, { unique: true }),
    collection.createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 }),
  ]).then(() => undefined);
  await indexSetup;
}

export async function consumeFoodAssistantRequest(userId: string) {
  await ensureIndexes();
  const now = Date.now();
  const windowStart = new Date(Math.floor(now / WINDOW_MS) * WINDOW_MS);
  const expiresAt = new Date(windowStart.getTime() + WINDOW_MS * 2);
  const filter = { userId, windowStart };

  try {
    await collection.updateOne(filter, {
      $inc: { count: 1 },
      $setOnInsert: { expiresAt },
    }, { upsert: true });
  } catch (error) {
    // Another request may create the unique window document concurrently.
    if (!error || typeof error !== "object" || !("code" in error) || error.code !== 11000) throw error;
    await collection.updateOne(filter, { $inc: { count: 1 } });
  }

  const usage = await collection.findOne(filter, { projection: { count: 1 } });
  return {
    allowed: (usage?.count ?? 0) <= WINDOW_LIMIT,
    retryAfterSeconds: Math.max(1, Math.ceil((windowStart.getTime() + WINDOW_MS - now) / 1000)),
  };
}
