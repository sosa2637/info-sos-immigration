import { stripe } from "@/lib/stripe";

export interface StripePriceInfo {
  id: string;
  priceId: string | undefined;
  amount: number | null;
  currency: string | null;
  interval: "one_time" | "month" | "year" | string | null;
  productName: string | null;
}

export const getStripeProducts = () => ({
  PACK_PDF: {
    id: 'pack_pdf',
    priceId: process.env.STRIPE_PRICE_PACK_PDF,
    mode: 'payment' as const
  },
  ROADMAP: {
    id: 'roadmap',
    priceId: process.env.STRIPE_PRICE_ROADMAP,
    mode: 'payment' as const
  },
  AUDIT: {
    id: 'audit',
    priceId: process.env.STRIPE_PRICE_AUDIT,
    mode: 'payment' as const
  },
  PREMIUM_MONTHLY: {
    id: 'premium_monthly',
    priceId: process.env.STRIPE_PRICE_PREMIUM,
    mode: 'subscription' as const
  }
});

export async function getDynamicPricing(): Promise<Record<string, StripePriceInfo> | null> {
  if (!stripe) {
    console.error("[Pricing Service] Stripe client is not configured.");
    return null;
  }

  const products = getStripeProducts();
  const pricingData: Record<string, StripePriceInfo> = {};

  try {
    const fetchPromises = Object.entries(products).map(async ([key, config]) => {
      if (!config.priceId) {
        pricingData[config.id] = {
          id: config.id,
          priceId: undefined,
          amount: null,
          currency: null,
          interval: null,
          productName: null
        };
        return;
      }

      const price = await stripe!.prices.retrieve(config.priceId, { expand: ["product"] });
      const product = price.product as any; // Expanded product object

      pricingData[config.id] = {
        id: config.id,
        priceId: config.priceId,
        amount: price.unit_amount ? price.unit_amount / 100 : null,
        currency: price.currency,
        interval: price.type === 'recurring' ? (price.recurring?.interval as any) : "one_time",
        productName: product?.name || null
      };
    });

    await Promise.all(fetchPromises);
    return pricingData;
  } catch (error) {
    console.error("[Pricing Service] Failed to load pricing from Stripe:", error);
    return null; // Graceful fallback
  }
}
