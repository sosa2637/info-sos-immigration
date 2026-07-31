import React from "react";
import { BuyButton } from "@/components/premium/BuyButton";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import type { StripePriceInfo } from "@/services/pricing";

interface PremiumPricingSectionProps {
  pricing?: Record<string, StripePriceInfo> | null;
}

const formatInterval = (interval: string | null) => {
  if (interval === 'month') return '/ mois';
  if (interval === 'year') return '/ an';
  return 'unique';
};

const formatPrice = (amount: number | null, currency: string | null) => {
  if (amount === null || amount === undefined) return "--";
  return new Intl.NumberFormat('fr-CA', {
    style: 'currency',
    currency: currency ? currency.toUpperCase() : 'CAD',
    maximumFractionDigits: 2
  }).format(amount);
};

export function PremiumPricingSection({ pricing }: PremiumPricingSectionProps) {
  if (!pricing) {
    return (
      <div className="text-center p-8 bg-slate-50 rounded-lg border border-slate-200">
        <h3 className="text-xl font-bold text-slate-900 mb-2">Tarifs momentanément indisponibles</h3>
        <p className="text-slate-500">Veuillez rafraîchir la page ou réessayer plus tard.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {/* Pack PDF */}
      <Card className="flex flex-col border-slate-200">
        <CardHeader className="bg-slate-50 border-b border-slate-100 pb-4 text-center">
          <h3 className="text-lg font-bold text-slate-900">{pricing.pack_pdf?.productName || "Pack Action (PDF)"}</h3>
          <p className="text-sm text-slate-500 mt-1">L'essentiel pour démarrer</p>
        </CardHeader>
        <CardContent className="pt-6 flex-grow flex flex-col items-center">
          <div className="mb-6 text-center">
            <span className="text-3xl font-extrabold text-slate-900">{formatPrice(pricing.pack_pdf?.amount, pricing.pack_pdf?.currency)}</span>
            <span className="text-slate-500 text-sm ml-1">{formatInterval(pricing.pack_pdf?.interval)}</span>
          </div>
          <ul className="text-sm text-slate-600 space-y-3 mb-8 w-full">
            <li className="flex items-center gap-2"><span>✅</span> Checklists pas-à-pas</li>
            <li className="flex items-center gap-2"><span>✅</span> Modèles de lettres (Motivation)</li>
            <li className="flex items-center gap-2"><span>✅</span> Tableau de suivi budget</li>
          </ul>
          <div className="mt-auto w-full">
            <BuyButton 
              productId="pack_pdf" 
              buttonText="Obtenir le Pack" 
              className="w-full bg-slate-900 text-white hover:bg-slate-800"
            />
          </div>
        </CardContent>
      </Card>

      {/* Roadmap */}
      <Card className="flex flex-col border-amber-200 relative shadow-md">
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-amber-500 text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
          Recommandé
        </div>
        <CardHeader className="bg-amber-50/50 border-b border-amber-100 pb-4 text-center pt-6">
          <h3 className="text-lg font-bold text-slate-900">{pricing.roadmap?.productName || "Roadmap Personnalisée"}</h3>
          <p className="text-sm text-slate-500 mt-1">Stratégie sur mesure</p>
        </CardHeader>
        <CardContent className="pt-6 flex-grow flex flex-col items-center">
          <div className="mb-6 text-center">
            <span className="text-3xl font-extrabold text-slate-900">{formatPrice(pricing.roadmap?.amount, pricing.roadmap?.currency)}</span>
            <span className="text-slate-500 text-sm ml-1">{formatInterval(pricing.roadmap?.interval)}</span>
          </div>
          <ul className="text-sm text-slate-600 space-y-3 mb-8 w-full">
            <li className="flex items-center gap-2"><span>✅</span> Tout le Pack Action</li>
            <li className="flex items-center gap-2"><span>✅</span> Stratégie selon votre diplôme</li>
            <li className="flex items-center gap-2"><span>✅</span> Liens directs vers les bourses</li>
          </ul>
          <div className="mt-auto w-full">
            <BuyButton 
              productId="roadmap" 
              buttonText="Générer ma Roadmap" 
              className="w-full bg-amber-600 text-white hover:bg-amber-700"
            />
          </div>
        </CardContent>
      </Card>

      {/* Audit */}
      <Card className="flex flex-col border-slate-200">
        <CardHeader className="bg-slate-50 border-b border-slate-100 pb-4 text-center">
          <h3 className="text-lg font-bold text-slate-900">{pricing.audit?.productName || "Audit Express"}</h3>
          <p className="text-sm text-slate-500 mt-1">Revue de votre dossier</p>
        </CardHeader>
        <CardContent className="pt-6 flex-grow flex flex-col items-center">
          <div className="mb-6 text-center">
            <span className="text-3xl font-extrabold text-slate-900">{formatPrice(pricing.audit?.amount, pricing.audit?.currency)}</span>
            <span className="text-slate-500 text-sm ml-1">{formatInterval(pricing.audit?.interval)}</span>
          </div>
          <ul className="text-sm text-slate-600 space-y-3 mb-8 w-full">
            <li className="flex items-center gap-2"><span>✅</span> Revue de vos relevés de notes</li>
            <li className="flex items-center gap-2"><span>✅</span> Feedback sur vos chances réelles</li>
            <li className="flex items-center gap-2"><span>✅</span> Réponse audio (48h)</li>
          </ul>
          <div className="mt-auto w-full">
            <BuyButton 
              productId="audit" 
              buttonText="Demander un Audit" 
              variant="outline"
              className="w-full border-slate-900 text-slate-900"
            />
          </div>
        </CardContent>
      </Card>

      {/* Abonnement Premium */}
      <Card className="flex flex-col border-slate-200 bg-slate-900 text-slate-100">
        <CardHeader className="border-b border-slate-800 pb-4 text-center">
          <h3 className="text-lg font-bold text-white">{pricing.premium_monthly?.productName || "Accès Premium"}</h3>
          <p className="text-sm text-slate-400 mt-1">L'outil d'orientation ultime</p>
        </CardHeader>
        <CardContent className="pt-6 flex-grow flex flex-col items-center">
          <div className="mb-6 text-center">
            <span className="text-3xl font-extrabold text-white">{formatPrice(pricing.premium_monthly?.amount, pricing.premium_monthly?.currency)}</span>
            <span className="text-slate-400 text-sm ml-1">{formatInterval(pricing.premium_monthly?.interval)}</span>
          </div>
          <ul className="text-sm text-slate-300 space-y-3 mb-8 w-full">
            <li className="flex items-center gap-2"><span>✅</span> Accès total aux comparateurs avancés</li>
            <li className="flex items-center gap-2"><span>✅</span> Historique de vos choix</li>
            <li className="flex items-center gap-2"><span>✅</span> Mises à jour légales mensuelles</li>
            <li className="flex items-center gap-2"><span>✅</span> Sans engagement</li>
          </ul>
          <div className="mt-auto w-full">
            <BuyButton 
              productId="premium_monthly" 
              buttonText="S'abonner" 
              className="w-full bg-white text-slate-900 hover:bg-slate-200"
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
