import { randomUUID } from "node:crypto";
import { headers } from "next/headers";
import { auth } from "../../../lib/auth";
import { getAccountFoodData, updateAccountFoodData, type SavedAddress } from "../../../features/user/data/accountFoodData";

export const runtime = "nodejs";
const labels = new Set(["Home", "Work", "Other"]);

async function userId() {
  const session = await auth.api.getSession({ headers: await headers() });
  return session?.user.id ?? null;
}

function cleanText(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function parseAddress(input: unknown): Omit<SavedAddress, "id" | "isDefault"> | null {
  if (!input || typeof input !== "object" || Array.isArray(input)) return null;
  const value = input as Record<string, unknown>;
  const label = cleanText(value.label, 10);
  const recipient = cleanText(value.recipient, 80);
  const phone = cleanText(value.phone, 16).replace(/[\s-]/g, "");
  const addressLine1 = cleanText(value.addressLine1, 160);
  const addressLine2 = cleanText(value.addressLine2, 160);
  const city = cleanText(value.city, 80);
  const state = cleanText(value.state, 80);
  const postalCode = cleanText(value.postalCode, 10);
  if (!labels.has(label) || !recipient || !/^(?:\+91)?[6-9]\d{9}$/.test(phone) || !addressLine1 || !city || !state || !/^\d{6}$/.test(postalCode)) return null;
  return { label: label as SavedAddress["label"], recipient, phone, addressLine1, addressLine2, city, state, postalCode };
}

function response(addresses: SavedAddress[]) {
  return Response.json({ addresses }, { headers: { "Cache-Control": "private, no-store" } });
}

export async function GET() {
  const id = await userId();
  if (!id) return Response.json({ error: "Sign in to view saved addresses." }, { status: 401 });
  return response((await getAccountFoodData(id)).addresses);
}

export async function POST(request: Request) {
  const id = await userId();
  if (!id) return Response.json({ error: "Sign in to save an address." }, { status: 401 });
  const body = await request.json().catch(() => null);
  const parsed = parseAddress(body);
  if (!parsed) return Response.json({ error: "Enter a valid name, phone, address, city, state, and 6-digit postal code." }, { status: 400 });
  const current = (await getAccountFoodData(id)).addresses;
  if (current.length >= 10) return Response.json({ error: "You can save up to 10 addresses." }, { status: 400 });
  const makeDefault = current.length === 0 || Boolean((body as Record<string, unknown>).isDefault);
  const address: SavedAddress = { ...parsed, id: randomUUID(), isDefault: makeDefault };
  const addresses = [...current.map((item) => ({ ...item, isDefault: makeDefault ? false : item.isDefault })), address];
  await updateAccountFoodData(id, { addresses });
  return response(addresses);
}

export async function PATCH(request: Request) {
  const id = await userId();
  if (!id) return Response.json({ error: "Sign in to update addresses." }, { status: 401 });
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object" || Array.isArray(body)) return Response.json({ error: "Invalid address update." }, { status: 400 });
  const input = body as Record<string, unknown>;
  const addresses = (await getAccountFoodData(id)).addresses;
  const index = addresses.findIndex((item) => item.id === input.id);
  if (index < 0) return Response.json({ error: "Address not found." }, { status: 404 });
  if (input.action === "default") {
    const updated = addresses.map((item) => ({ ...item, isDefault: item.id === input.id }));
    await updateAccountFoodData(id, { addresses: updated });
    return response(updated);
  }
  const parsed = parseAddress(input);
  if (!parsed) return Response.json({ error: "Enter a valid name, phone, address, city, state, and 6-digit postal code." }, { status: 400 });
  addresses[index] = { ...parsed, id: addresses[index].id, isDefault: addresses[index].isDefault };
  await updateAccountFoodData(id, { addresses });
  return response(addresses);
}

export async function DELETE(request: Request) {
  const id = await userId();
  if (!id) return Response.json({ error: "Sign in to remove addresses." }, { status: 401 });
  const addressId = new URL(request.url).searchParams.get("id");
  const addresses = (await getAccountFoodData(id)).addresses;
  if (!addressId || !addresses.some((item) => item.id === addressId)) return Response.json({ error: "Address not found." }, { status: 404 });
  let updated = addresses.filter((item) => item.id !== addressId);
  if (!updated.some((item) => item.isDefault) && updated[0]) updated = updated.map((item, index) => ({ ...item, isDefault: index === 0 }));
  await updateAccountFoodData(id, { addresses: updated });
  return response(updated);
}
