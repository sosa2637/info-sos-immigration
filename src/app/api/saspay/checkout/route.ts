import { NextResponse } from "next/server";
import { auth } from "../../../../../auth";
import { prisma } from "@/lib/prisma";
import { createSasPayCheckout, getSasPayConfig } from "@/lib/saspay";

const PRODUCTS: Record<string, { title: string; amount: string | undefined }> = {
  pack_pdf: { title: "Pack Action PDF", amount: process.env.SASPAY_PRICE_PACK_PDF_XAF },
  roadmap: { title: "Roadmap personnalisée", amount: process.env.SASPAY_PRICE_ROADMAP_XAF },
  audit: { title: "Audit express", amount: process.env.SASPAY_PRICE_AUDIT_XAF },
  premium_monthly: { title: "Accès Premium annuel (12 mois)", amount: process.env.SASPAY_PRICE_PREMIUM_XAF },
};

export async function POST(request: Request) {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) return NextResponse.json({ error: "Connecte-toi pour effectuer un paiement." }, { status: 401 });
  if (!getSasPayConfig()) return NextResponse.json({ error: "Le paiement SasPay n'est pas encore configuré." }, { status: 503 });

  try {
    const body = await request.json();
    const productId = typeof body.productId === "string" ? body.productId : "";
    const product = PRODUCTS[productId];
    if (!product) return NextResponse.json({ error: "Offre inconnue." }, { status: 400 });

    const amount = product.amount;
    if (!amount || !/^\d+(\.\d{1,2})?$/.test(amount) || Number(amount) <= 0) {
      return NextResponse.json({ error: "Le tarif FCFA de cette offre n'est pas encore configuré." }, { status: 503 });
    }

    const user = await prisma.user.findUnique({ where: { id: userId }, select: { name: true, email: true } });
    if (!user?.email) return NextResponse.json({ error: "Une adresse e-mail est nécessaire pour payer." }, { status: 400 });

    const payment = await prisma.payment.create({
      data: {
        userId,
        provider: "SASPAY",
        amount: Math.round(Number(amount)),
        currency: "XAF",
        status: "PENDING",
        description: product.title,
      },
    });

    try {
      const checkout = await createSasPayCheckout({
        amount: `${amount.split(".")[0]}.${(amount.split(".")[1] || "").padEnd(2, "0")}`,
        description: product.title,
        email: user.email,
        name: user.name || user.email,
        paymentId: payment.id,
      });

      await prisma.payment.update({
        where: { id: payment.id },
        data: { checkoutReference: checkout.id, rawProviderData: checkout.raw },
      });

      return NextResponse.json({ url: checkout.url });
    } catch (error) {
      await prisma.payment.update({ where: { id: payment.id }, data: { status: "FAILED" } });
      throw error;
    }
  } catch (error) {
    console.error("[SasPay checkout]", error instanceof Error ? error.message : "Unknown error");
    return NextResponse.json({ error: "Impossible d'initialiser le paiement SasPay." }, { status: 502 });
  }
}
