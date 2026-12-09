import { NextResponse } from "next/server";
import { getCatalogFromMongo } from "@/lib/catalog";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const { services, pricingPlans } = await getCatalogFromMongo({ includeInactive: false });
    return NextResponse.json({ success: true, services, pricingPlans });
  } catch (error) {
    console.error("Public catalog API error:", error);
    return NextResponse.json({ error: "Failed to load catalog" }, { status: 500 });
  }
}
