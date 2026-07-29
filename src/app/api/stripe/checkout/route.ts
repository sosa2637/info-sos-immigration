import { NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { getStripeProducts } from "@/config/stripe-pricing";

export async function POST(req: Request) {
  if (!stripe) {
    return NextResponse.json({ error: "Service de paiement temporairement indisponible." }, { status: 503 });
  }

  try {
    const { productId } = await req.json();

    if (!productId) {
      return NextResponse.json({ error: "Product ID is required" }, { status: 400 });
    }

    const STRIPE_PRODUCTS = getStripeProducts();
    const productConfig = Object.values(STRIPE_PRODUCTS).find(p => p.id === productId);

    console.log("[Stripe Checkout] Requested productId:", productId);
    console.log("[Stripe Checkout] Resolved priceId:", productConfig?.priceId);

    if (!productConfig || !productConfig.priceId) {
      console.error("[Stripe Checkout Error] Invalid product or missing Price ID for", productId);
      return NextResponse.json({ error: "Invalid product or missing Price ID" }, { status: 400 });
    }

    const origin = process.env.NEXT_PUBLIC_SITE_URL || req.headers.get("origin") || "http://localhost:3000";

    // Création de la session Checkout
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: productConfig.mode,
      line_items: [
        {
          price: productConfig.priceId,
          quantity: 1,
        },
      ],
      success_url: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/checkout/cancel`,
    });

    return NextResponse.json({ url: session.url });
  } catch (error: any) {
    console.error("Stripe Checkout Error:", error);
    return NextResponse.json(
      { error: "Internal Server Error", details: error.message },
      { status: 500 }
    );
  }
}
