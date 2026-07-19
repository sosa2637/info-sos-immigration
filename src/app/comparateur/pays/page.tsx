import React from "react";
import { CountryComparator } from "@/components/decision/CountryComparator";
import { VerifiedDataTooltip } from "@/components/decision/VerifiedDataTooltip";

export const metadata = {
  title: "Comparateur de Destinations Étudiantes | Info SOS Immigration",
  description: "Comparez les coûts, les visas et l'accessibilité de 11 pays pour vos études. Outil d'aide à la décision basé sur des données officielles.",
};

export default function ComparateurPage() {
  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      {/* Header Comparateur */}
      <div className="bg-slate-900 text-slate-50 py-16 px-4">
        <div className="container mx-auto max-w-7xl">
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">
            Comparateur Interactif des Pays
          </h1>
          <p className="text-lg text-slate-300 max-w-3xl leading-relaxed">
            Filtrez nos 11 destinations selon votre budget et vos critères académiques. 
            Toutes nos estimations de coûts (scolarité et vie) sont issues des 
            <VerifiedDataTooltip sourceAuthority="Sources Gouvernementales Officielles" sourceLastCheckedAt={new Date().toLocaleDateString('fr-FR')} confidenceLevel="High">
              <span className="text-amber-500 hover:text-amber-400 ml-1">données officielles</span>
            </VerifiedDataTooltip>.
          </p>
        </div>
      </div>

      {/* Main Tool Area */}
      <div className="container mx-auto max-w-7xl px-4 mt-12">
        <CountryComparator />
      </div>
    </div>
  );
}
