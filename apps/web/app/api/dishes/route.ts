import { headers } from "next/headers";
import { auth } from "../../../lib/auth";
import { getDishes } from "../../../features/swipe/data/dishCatalog";

export const runtime = "nodejs";

export async function GET() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return Response.json({ error: "Sign in to view the menu." }, { status: 401 });
  const dishes = await getDishes();
  return Response.json(dishes, { headers: { "Cache-Control": "private, no-store" } });
}
