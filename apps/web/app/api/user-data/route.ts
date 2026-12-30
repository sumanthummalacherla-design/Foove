import { headers } from "next/headers";
import { auth } from "../../../lib/auth";
import {
  getAccountFoodData,
  updateAccountFoodData,
  type AccountFoodDataPatch,
} from "../../../features/user/data/accountFoodData";
import { getDishes } from "../../../features/swipe/data/dishCatalog";

export const runtime = "nodejs";

const foodTypes = new Set(["Vegetarian", "Non-Vegetarian", "Eggetarian"]);
const spiceLevels = new Set(["Mild", "Medium", "Spicy"]);

async function getCurrentUserId() {
  const session = await auth.api.getSession({ headers: await headers() });
  return session?.user.id ?? null;
}

function parsePreferences(value: unknown, cuisines: Set<string>) {
  if (value === null) return { valid: true as const, value: null };
  if (!value || typeof value !== "object") return { valid: false as const };
  const preferences = value as Record<string, unknown>;
  if (
    typeof preferences.foodType !== "string" || !foodTypes.has(preferences.foodType) ||
    typeof preferences.spiceLevel !== "string" || !spiceLevels.has(preferences.spiceLevel) ||
    !Array.isArray(preferences.cuisines) || preferences.cuisines.length === 0 ||
    preferences.cuisines.some((cuisine) => typeof cuisine !== "string" || !cuisines.has(cuisine))
  ) return { valid: false as const };

  return {
    valid: true as const,
    value: {
      foodType: preferences.foodType,
      spiceLevel: preferences.spiceLevel,
      cuisines: [...new Set(preferences.cuisines as string[])],
    },
  };
}

function parseDishIds(value: unknown, dishes: Awaited<ReturnType<typeof getDishes>>) {
  const dishIds = new Set(dishes.map((dish) => dish.id));
  if (!Array.isArray(value) || value.length > dishes.length) return { valid: false as const };
  if (value.some((id) => typeof id !== "number" || !Number.isInteger(id) || !dishIds.has(id))) {
    return { valid: false as const };
  }
  return { valid: true as const, value: [...new Set(value as number[])] };
}

export async function GET() {
  const userId = await getCurrentUserId();
  if (!userId) return Response.json({ error: "Sign in to access your food data." }, { status: 401 });
  const [data, dishes] = await Promise.all([getAccountFoodData(userId), getDishes()]);
  const activeDishIds = new Set(dishes.map((dish) => dish.id));
  return Response.json({
    ...data,
    savedDishIds: data.savedDishIds.filter((id) => activeDishIds.has(id)),
    rejectedDishIds: data.rejectedDishIds.filter((id) => activeDishIds.has(id)),
  }, { headers: { "Cache-Control": "private, no-store" } });
}

export async function PATCH(request: Request) {
  const userId = await getCurrentUserId();
  if (!userId) return Response.json({ error: "Sign in to update your food data." }, { status: 401 });

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }

  const input = body as Record<string, unknown>;
  const patch: AccountFoodDataPatch = {};
  const dishes = await getDishes();
  const cuisines = new Set(dishes.flatMap((dish) => dish.cuisines));
  if (Object.hasOwn(input, "preferences")) {
    const parsed = parsePreferences(input.preferences, cuisines);
    if (!parsed.valid) return Response.json({ error: "Choose valid food preferences." }, { status: 400 });
    patch.preferences = parsed.value;
  }
  if (Object.hasOwn(input, "savedDishIds")) {
    const parsed = parseDishIds(input.savedDishIds, dishes);
    if (!parsed.valid) return Response.json({ error: "Invalid saved dish list." }, { status: 400 });
    patch.savedDishIds = parsed.value;
  }
  if (Object.hasOwn(input, "rejectedDishIds")) {
    const parsed = parseDishIds(input.rejectedDishIds, dishes);
    if (!parsed.valid) return Response.json({ error: "Invalid rejected dish list." }, { status: 400 });
    patch.rejectedDishIds = parsed.value;
  }
  if (!Object.keys(patch).length) return Response.json({ error: "No supported user data was provided." }, { status: 400 });

  const data = await updateAccountFoodData(userId, patch);
  return Response.json(data, { headers: { "Cache-Control": "private, no-store" } });
}