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
