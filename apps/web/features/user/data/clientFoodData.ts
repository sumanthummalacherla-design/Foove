import type { AccountFoodData, AccountFoodDataPatch } from "./accountFoodData";

export async function fetchAccountFoodData(signal?: AbortSignal): Promise<AccountFoodData> {
  const response = await fetch("/api/user-data", { cache: "no-store", signal });
  if (!response.ok) throw new Error(response.status === 401 ? "Please sign in again." : "Could not load your account data.");
  return response.json() as Promise<AccountFoodData>;
}

export async function patchAccountFoodData(patch: AccountFoodDataPatch): Promise<AccountFoodData> {
  const response = await fetch("/api/user-data", {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(patch),
  });
  if (!response.ok) {
    const result = await response.json().catch(() => null) as { error?: string } | null;
    throw new Error(result?.error || "Could not save your account data.");
  }
  return response.json() as Promise<AccountFoodData>;
}
