import { NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import Stripe from "stripe";

export async function POST(req: Request) {
  if (!stripe) {
    return NextResponse.json({ error: "Stripe non configuré" }, { status: 503 });
  }

  const body = await req.text();
  const signature = req.headers.get("stripe-signature");

  if (!signature) {
    return NextResponse.json({ error: "No signature" }, { status: 400 });
  }

  let event;
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET!;

  try {
    event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
  } catch (err: any) {
    console.error("Webhook signature verification failed:", err.message);
    return NextResponse.json({ error: `Webhook Error: ${err.message}` }, { status: 400 });
  }

  try {
    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object;
        console.log(`Paiement ou abonnement initial validé pour la session: ${session.id}`);
        // Logique de livraison de service ou d'email (ex: Resend) ici
        break;
      }
      case "invoice.paid": {
        const invoice = event.data.object as any;
        console.log(`Facture payée: ${invoice.id} pour l'abonnement: ${invoice.subscription}`);
        // Logique pour prolonger l'abonnement mensuel en BDD
        break;
      }
      case "customer.subscription.created": {
        const subscription = event.data.object;
        console.log(`Nouvel abonnement créé: ${subscription.id}`);
        // Enregistrer l'identifiant de l'abonnement dans la fiche utilisateur en BDD
        break;
      }
      case "customer.subscription.deleted": {
        const subscription = event.data.object;
        console.log(`Abonnement annulé: ${subscription.id}`);
        // Retirer les accès premium de l'utilisateur
        break;
      }
      default:
        console.log(`Unhandled event type: ${event.type}`);
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("Error processing webhook:", error);
    return NextResponse.json({ error: "Webhook handler failed" }, { status: 500 });
  }
}
