import { NextResponse } from "next/server";
import { createHmac, timingSafeEqual } from "node:crypto";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { getSasPayCheckoutStatus, verifySasPayTransaction } from "@/lib/saspay";

function decimalAmount(value: number) {
  return `${value}.00`;
}

async function activateAnnualPremium(paymentId: string, transaction: Record<string, unknown>, event: unknown) {
  await prisma.$transaction(async (tx) => {
    const payment = await tx.payment.findUnique({ where: { id: paymentId } });
    if (!payment || payment.provider !== "SASPAY" || payment.status !== "PENDING") return;

    const transition = await tx.payment.updateMany({
      where: { id: payment.id, status: "PENDING" },
      data: {
        status: "SUCCEEDED",
        providerTransactionId: String(transaction.id),
        paidAt: new Date(),
        rawProviderData: JSON.parse(JSON.stringify({ webhook: event, verified: transaction })) as Prisma.InputJsonValue,
      },
    });
    if (transition.count !== 1) return;

    if (payment.description !== "Accès Premium annuel (12 mois)") return;

    const now = new Date();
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
      const expires = new Date(now);
      expires.setFullYear(expires.getFullYear() + 1);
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
  });
}

export async function POST(request: Request) {
  const secret = process.env.SASPAY_WEBHOOK_SECRET;
  if (!secret) return NextResponse.json({ error: "Webhook not configured" }, { status: 503 });

  const rawBody = await request.text();
  const signature = request.headers.get("x-webhook-signature") || "";
  const timestamp = request.headers.get("x-webhook-timestamp") || "";
  const eventHeader = request.headers.get("x-webhook-event") || "";
  const timestampNumber = Number(timestamp);

  if (!signature || !Number.isFinite(timestampNumber) || Math.abs(Date.now() / 1000 - timestampNumber) > 300) {
    return NextResponse.json({ error: "Invalid webhook timestamp or signature" }, { status: 401 });
  }

  const expected = createHmac("sha256", secret).update(`${timestamp}.${rawBody}`).digest("hex");
  const receivedBuffer = Buffer.from(signature, "hex");
  const expectedBuffer = Buffer.from(expected, "hex");
  if (receivedBuffer.length !== expectedBuffer.length || !timingSafeEqual(receivedBuffer, expectedBuffer)) {
    return NextResponse.json({ error: "Invalid webhook signature" }, { status: 401 });
  }

  try {
    const event = JSON.parse(rawBody);
    if (eventHeader && eventHeader !== event?.event) {
      return NextResponse.json({ error: "Webhook event header mismatch" }, { status: 400 });
    }
    if (!["transaction.success", "transaction.failed", "transaction.cancelled"].includes(event?.event)) {
      return NextResponse.json({ received: true });
    }

    const transactionId = typeof event?.data?.id === "string" ? event.data.id : null;
    if (!transactionId) return NextResponse.json({ error: "Missing transaction id" }, { status: 400 });

    // SasPay's documented transaction webhook has no local payment_id metadata.
    // Reconcile pending checkout sessions against SasPay's documented status endpoint.
    if (event.event === "transaction.success") {
      const pendingPayments = await prisma.payment.findMany({
        where: { provider: "SASPAY", status: "PENDING", checkoutReference: { not: null } },
        take: 50,
        orderBy: { createdAt: "desc" },
      });

      for (const payment of pendingPayments) {
        if (!payment.checkoutReference) continue;
        const checkoutStatus = await getSasPayCheckoutStatus(payment.checkoutReference);
        if (checkoutStatus?.transaction_id !== transactionId || checkoutStatus?.transaction_status !== "SUCCESS") continue;

        const verified = await verifySasPayTransaction(transactionId);
        const amountMatches = verified?.status === "SUCCESS"
          && verified?.currency === payment.currency
          && verified?.requested_amount === decimalAmount(payment.amount);
        if (!amountMatches) {
          console.error("[SasPay webhook] Verified transaction does not match local payment", { paymentId: payment.id });
          return NextResponse.json({ error: "Payment verification mismatch" }, { status: 400 });
        }

        await activateAnnualPremium(payment.id, verified, event);
        // Non-premium purchases still transition to SUCCEEDED after verification.
        if (payment.description !== "Accès Premium annuel (12 mois)") {
          await prisma.payment.updateMany({
            where: { id: payment.id, status: "PENDING" },
            data: {
              status: "SUCCEEDED",
              providerTransactionId: transactionId,
              paidAt: new Date(),
              rawProviderData: { webhook: event, verified },
            },
          });
        }
        return NextResponse.json({ received: true, verified: true });
      }
    }

    // Failed/cancelled events are acknowledged but do not mutate an order unless it
    // can be securely correlated; the documented event payload has no checkout id.
    return NextResponse.json({ received: true, reconciled: false });
  } catch (error) {
    console.error("[SasPay webhook] Processing failed", error instanceof Error ? error.message : "Unknown error");
    return NextResponse.json({ error: "Webhook processing failed" }, { status: 500 });
  }
}
