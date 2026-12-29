const LIVE_BASE_URL = "https://api.saspay.me/api/v1";
const SANDBOX_BASE_URL = "https://sandbox-api.saspay.me/api/v1";

export function getSasPayConfig() {
  const apiKey = process.env.SASPAY_SECRET_KEY;
  if (!apiKey) return null;
  return {
    apiKey,
    baseUrl: apiKey.startsWith("sk_test_") ? SANDBOX_BASE_URL : LIVE_BASE_URL,
  };
}

export async function createSasPayCheckout(input: {
  amount: string;
  description: string;
  email: string;
  name: string;
  paymentId: string;
}) {
  const config = getSasPayConfig();
  if (!config) throw new Error("SASPAY_SECRET_KEY is not configured");

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
  if (!siteUrl) throw new Error("NEXT_PUBLIC_SITE_URL is not configured");

  const response = await fetch(`${config.baseUrl}/checkout-sessions/`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${config.apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      amount: input.amount,
      currency: "XAF",
      country: "CM",
      description: input.description,
      customer_email: input.email,
      customer_name: input.name,
      return_url: `${siteUrl}/checkout/success?provider=saspay`,
      metadata: { payment_id: input.paymentId },
    }),
    cache: "no-store",
  });

  const result = await response.json();
  if (!response.ok || !result?.success || !result?.data?.id || !result?.data?.checkout_url) {
    throw new Error(result?.error?.message || "SasPay could not create the checkout session");
  }

  return {
    id: String(result.data.id),
    url: String(result.data.checkout_url),
    raw: result.data,
  };
}
