import { getDishes } from "../../../features/swipe/data/dishCatalog";

export const runtime = "nodejs";

export async function GET() {
  const dishes = await getDishes();
  return Response.json(dishes, { headers: { "Cache-Control": "private, no-store" } });
}
