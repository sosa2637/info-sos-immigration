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
    const transactionId = typeof data?.id === "string" ? data.id : null;

    if (!["transaction.success", "transaction.failed", "transaction.cancelled"].includes(event?.event)) {
      return NextResponse.json({ received: true });
    }
    if (!paymentId) {
      console.error("[SasPay webhook] Missing payment_id metadata");
      return NextResponse.json({ received: true, unmatched: true });
    }

    const payment = await prisma.payment.findFirst({
      where: { id: paymentId, provider: "SASPAY" },
      include: { user: { select: { id: true } } },
    });
    if (!payment) return NextResponse.json({ received: true, unmatched: true });

    if (event.event === "transaction.success") {
      // Never let a later failed/duplicate event downgrade a confirmed payment.
      if (payment.status === "SUCCEEDED") return NextResponse.json({ received: true });

      const amountMatches = Number(data.amount) === payment.amount;
      const currencyMatches = data.currency === "XAF";
      if (!amountMatches || !currencyMatches || !transactionId) {
        console.error("[SasPay webhook] Amount/currency/transaction mismatch", { paymentId });
        return NextResponse.json({ error: "Payment verification mismatch" }, { status: 400 });
      }

      await prisma.$transaction(async (tx) => {
        // Conditional transition makes duplicate or concurrent webhook deliveries idempotent.
        const transition = await tx.payment.updateMany({
          where: { id: payment.id, status: "PENDING" },
          data: {
            status: "SUCCEEDED",
            providerTransactionId: transactionId,
            paidAt: new Date(),
            rawProviderData: event,
          },
        });

        if (transition.count !== 1) return;

        if (payment.description === "Accès Premium annuel (12 mois)") {
          const now = new Date();
          const expires = new Date(now);
          expires.setFullYear(expires.getFullYear() + 1);

          const existing = await tx.subscription.findFirst({
            where: {
              userId: payment.userId,
              provider: "SASPAY",
              planCode: "PREMIUM_ANNUAL",
              status: "ACTIVE",
              currentPeriodEnd: { gt: now },
            },
            orderBy: { currentPeriodEnd: "desc" },
          });

          if (existing) {
            const nextEnd = new Date(existing.currentPeriodEnd || now);
            nextEnd.setFullYear(nextEnd.getFullYear() + 1);
            await tx.subscription.update({
              where: { id: existing.id },
              data: { currentPeriodEnd: nextEnd, amount: payment.amount, currency: "XAF" },
            });
          } else {
            await tx.subscription.create({
              data: {
                userId: payment.userId,
                provider: "SASPAY",
                planCode: "PREMIUM_ANNUAL",
                status: "ACTIVE",
                currency: "XAF",
                amount: payment.amount,
                interval: "year",
                currentPeriodStart: now,
                currentPeriodEnd: expires,
              },
            });
          }
        }
      });
    } else if (payment.status === "PENDING") {
      await prisma.payment.update({
        where: { id: payment.id },
        data: {
          status: event.event === "transaction.failed" ? "FAILED" : "CANCELLED",
          rawProviderData: event,
        },
      });
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("[SasPay webhook] Processing failed", error instanceof Error ? error.message : "Unknown error");
    return NextResponse.json({ error: "Webhook processing failed" }, { status: 500 });
  }
}
