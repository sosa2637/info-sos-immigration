import React from "react";
import { PremiumPricingSection } from "@/components/premium/PremiumPricingSection";
import { getDynamicPricing } from "@/services/pricing";
import { client } from "@/sanity/client";
import { FAQList } from "@/components/blocks/FAQList";

export const metadata = {
  title: "Services Premium | Info SOS Immigration",
  description: "Accélérez votre projet avec nos offres premium: feuilles de route sur mesure, audits express et abonnement VIP.",
};

export const revalidate = 60;

export default async function PremiumPage() {
  const [pricing, faqs] = await Promise.all([
    getDynamicPricing(),
    client.fetch(`*[_type == "faq" && category == "premium"] | order(order asc)`),
  ]);

  return (
    <div className="bg-white min-h-screen pb-24">
      {/* Header */}
      <div className="bg-slate-900 text-slate-50 py-20 px-4 text-center">
        <div className="container mx-auto max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
            Passez à l'étape supérieure
          </h1>
          <p className="text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto">
            La majorité des informations restent gratuites pour tous. 
            Nos services premium s'adressent à ceux qui veulent gagner du temps 
            et sécuriser leur démarche avec une stratégie sur mesure.
          </p>
        </div>
      </div>

      {/* Pricing Section */}
      <div className="container mx-auto max-w-7xl px-4 -mt-12 relative z-10">
        <PremiumPricingSection pricing={pricing} />
      </div>

      {/* FAQ Premium */}
      <div className="container mx-auto max-w-3xl px-4 mt-24">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Questions fréquentes sur les programmes premium</h2>
          <p className="text-slate-600">
            Contrairement aux agences traditionnelles qui vous facturent des milliers de dollars 
            sans garantie, nous vous fournissons les outils et l'audit nécessaires pour que 
            vous réalisiez vos démarches vous-même, en toute sécurité, à une fraction du prix.
          </p>
        </div>
        
        {faqs && faqs.length > 0 && (
          <div className="mt-8">
            <FAQList faqs={faqs} />
          </div>
        )}
        
        <p className="text-xs text-slate-400 text-center mt-8">
          Les paiements sont sécurisés par Stripe. Accès immédiat après validation.
        </p>
      </div>
    </div>
  );
}
