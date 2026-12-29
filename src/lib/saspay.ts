const LIVE_BASE_URL = "https://api.saspay.me/api/v1";
const SANDBOX_BASE_URL = "https://sandbox-api.saspay.me/api/v1";

export function getSasPayConfig() {
  const apiKey = process.env.SASPAY_SECRET_KEY;
  if (!apiKey) return null;
  if (!apiKey.startsWith("sk_test_") && !apiKey.startsWith("sk_live_")) {
    throw new Error("SASPAY_SECRET_KEY must use the documented sk_test_ or sk_live_ prefix");
  }
  return {
    apiKey,
    baseUrl: apiKey.startsWith("sk_test_") ? SANDBOX_BASE_URL : LIVE_BASE_URL,
  };
}

async function readSasPayResponse(response: Response) {
  const payload = await response.json().catch(() => null);
  if (!response.ok) {
    const message = payload?.error?.message || payload?.message || `SasPay HTTP ${response.status}`;
    throw new Error(message);
  }
  return payload;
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
      return_url: `${siteUrl}/checkout/success?provider=saspay&paymentId=${encodeURIComponent(input.paymentId)}`,
      metadata: { payment_id: input.paymentId },
    }),
    cache: "no-store",
  });

  // OpenAPI documents id and checkout_url at the response root.
  const result = await readSasPayResponse(response);
  if (typeof result?.id !== "string" || typeof result?.checkout_url !== "string" || !result.checkout_url) {
    throw new Error("SasPay checkout response is missing id or checkout_url");
  }

  return { id: result.id, url: result.checkout_url, raw: result };
}

export async function getSasPayCheckoutStatus(checkoutId: string) {
  const config = getSasPayConfig();
  if (!config) throw new Error("SASPAY_SECRET_KEY is not configured");
  const response = await fetch(
    `${config.baseUrl}/checkout-sessions/${encodeURIComponent(checkoutId)}/status/`,
    { headers: { Authorization: `Bearer ${config.apiKey}` }, cache: "no-store" },
  );
  return readSasPayResponse(response);
}

export async function verifySasPayTransaction(transactionId: string) {
  const config = getSasPayConfig();
  if (!config) throw new Error("SASPAY_SECRET_KEY is not configured");
  const response = await fetch(
    `${config.baseUrl}/payments/${encodeURIComponent(transactionId)}/verify/`,
    { headers: { Authorization: `Bearer ${config.apiKey}` }, cache: "no-store" },
  );
  return readSasPayResponse(response);
}
