import { NextResponse } from "next/server";
import { getDynamicPricing } from "@/services/pricing";

export async function GET() {
  try {
    const pricing = await getDynamicPricing();

    if (!pricing) {
      return NextResponse.json({ error: "Failed to load pricing from Stripe" }, { status: 500 });
    }

    return NextResponse.json(pricing);
  } catch (error: any) {
    console.error("[Pricing API Error]", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
