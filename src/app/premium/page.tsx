import React from "react";
import { PremiumPricingSection } from "@/components/premium/PremiumPricingSection";
import { getDynamicPricing } from "@/services/pricing";

export const metadata = {
  title: "Services Premium | Info SOS Immigration",
  description: "Accélérez votre projet avec nos offres premium: feuilles de route sur mesure, audits express et abonnement VIP.",
};

export default async function PremiumPage() {
  const pricing = await getDynamicPricing();

  return (
    <div className="bg-white min-h-screen pb-24">
      {/* Header */}
      <div className="bg-slate-900 text-slate-50 py-20 px-4 text-center">
        <div className="container mx-auto max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
            Passez à l&apos;étape supérieure
          </h1>
          <p className="text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto">
            La majorité des informations restent gratuites pour tous. 
            Nos services premium s&apos;adressent à ceux qui veulent gagner du temps 
            et sécuriser leur démarche avec une stratégie sur mesure.
          </p>
        </div>
      </div>

      {/* Pricing Section */}
      <div className="container mx-auto max-w-6xl px-4 -mt-12 relative z-10">
        <PremiumPricingSection pricing={pricing} />
      </div>

      {/* FAQ / Réassurance */}
      <div className="container mx-auto max-w-3xl px-4 mt-24 text-center">
        <h2 className="text-2xl font-bold text-slate-900 mb-4">Pourquoi payer ?</h2>
        <p className="text-slate-600 mb-8">
          Contrairement aux agences traditionnelles qui vous facturent des milliers de dollars 
          sans garantie, nous vous fournissons les outils et l&apos;audit nécessaires pour que 
          vous réalisiez vos démarches vous-même, en toute sécurité, à une fraction du prix.
        </p>
        <p className="text-xs text-slate-400">
          Les paiements sont sécurisés par Stripe. Accès immédiat après validation.
        </p>
      </div>
    </div>
  );
}
