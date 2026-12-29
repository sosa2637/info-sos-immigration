import { NextResponse } from "next/server";
import { createHmac, timingSafeEqual } from "node:crypto";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  const secret = process.env.SASPAY_WEBHOOK_SECRET;
  if (!secret) return NextResponse.json({ error: "Webhook not configured" }, { status: 503 });

  const rawBody = await request.text();
  const signature = request.headers.get("x-webhook-signature") || "";
  const timestamp = request.headers.get("x-webhook-timestamp") || "";
  const timestampNumber = Number(timestamp);

  if (!signature || !Number.isFinite(timestampNumber) || Math.abs(Date.now() / 1000 - timestampNumber) > 300) {
    return NextResponse.json({ error: "Invalid webhook timestamp or signature" }, { status: 401 });
  }

  const expected = createHmac("sha256", secret).update(`${timestamp}.${rawBody}`).digest("hex");
  const receivedBuffer = Buffer.from(signature);
  const expectedBuffer = Buffer.from(expected);
  if (receivedBuffer.length !== expectedBuffer.length || !timingSafeEqual(receivedBuffer, expectedBuffer)) {
    return NextResponse.json({ error: "Invalid webhook signature" }, { status: 401 });
  }

  try {
    const event = JSON.parse(rawBody);
    const data = event?.data || {};
    const paymentId = typeof data?.metadata?.payment_id === "string" ? data.metadata.payment_id : null;
    const checkoutId = typeof data?.checkout_session_id === "string" ? data.checkout_session_id : null;
    const reference = typeof data?.reference === "string" ? data.reference : null;

    if (!["transaction.success", "transaction.failed", "transaction.cancelled"].includes(event?.event)) {
      return NextResponse.json({ received: true });
    }

    const payment = paymentId
      ? await prisma.payment.findFirst({ where: { id: paymentId, provider: "SASPAY" } })
      : checkoutId
        ? await prisma.payment.findFirst({ where: { checkoutReference: checkoutId, provider: "SASPAY" } })
        : reference
          ? await prisma.payment.findFirst({ where: { checkoutReference: reference, provider: "SASPAY" } })
          : null;

    if (!payment) {
      console.error("[SasPay webhook] No matching payment found for event", event.event);
      return NextResponse.json({ received: true, unmatched: true });
    }

    const status = event.event === "transaction.success" ? "SUCCEEDED"
      : event.event === "transaction.failed" ? "FAILED" : "CANCELLED";

    await prisma.payment.update({
      where: { id: payment.id },
      data: {
        status,
        providerTransactionId: typeof data.id === "string" ? data.id : undefined,
        paidAt: status === "SUCCEEDED" ? new Date() : undefined,
        rawProviderData: event,
      },
    });

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("[SasPay webhook] Processing failed", error instanceof Error ? error.message : "Unknown error");
    return NextResponse.json({ error: "Webhook processing failed" }, { status: 500 });
  }
}
