import React from "react";
import Link from "next/link";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface CountryCardProps {
  name: string;
  slug: string;
  overview: string;
  tierLevel: 1 | 2;
  tuitionMin: number;
  livingCostMonthly: number;
  workDuringStudy: boolean;
  imageFlagUrl?: string; // Placeholder for now
}

export function CountryCard({
  name,
  slug,
  overview,
  tierLevel,
  tuitionMin,
  livingCostMonthly,
  workDuringStudy,
}: CountryCardProps) {
  return (
    <Card className="hover:shadow-lg transition-all border-slate-200 overflow-hidden flex flex-col h-full bg-white">
      <CardHeader className="bg-slate-50 border-b border-slate-100 pb-4">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-xl font-bold text-slate-900">{name}</h3>
            {tierLevel === 1 && (
              <Badge variant="secondary" className="mt-2 bg-amber-100 text-amber-800 hover:bg-amber-100">
                Guide Détaillé
              </Badge>
            )}
          </div>
          <div className="text-4xl" aria-hidden="true">
            {/* Future placeholder for flags: 🇨🇦 🇫🇷 🇧🇪 🇩🇪 */}
            🌍
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-6 flex-grow">
        <p className="text-slate-600 text-sm leading-relaxed mb-6 line-clamp-3">
          {overview}
        </p>
        
        <div className="space-y-3">
          <div className="flex justify-between items-center text-sm border-b border-slate-50 pb-2">
            <span className="text-slate-500">Scolarité (min)</span>
            <span className="font-semibold text-slate-800">{tuitionMin.toLocaleString()} $/an</span>
          </div>
          <div className="flex justify-between items-center text-sm border-b border-slate-50 pb-2">
            <span className="text-slate-500">Coût de vie</span>
            <span className="font-semibold text-slate-800">{livingCostMonthly.toLocaleString()} $/mois</span>
          </div>
          <div className="flex justify-between items-center text-sm pb-2">
            <span className="text-slate-500">Job Étudiant</span>
            <span className={`font-semibold ${workDuringStudy ? 'text-green-600' : 'text-red-500'}`}>
              {workDuringStudy ? 'Autorisé' : 'Non autorisé'}
            </span>
          </div>
        </div>
      </CardContent>
      <CardFooter className="pt-4 border-t border-slate-100 bg-slate-50">
        <Link 
          href={`/destinations/${slug}`} 
          className="w-full text-center py-2.5 px-4 bg-slate-900 text-white rounded-md font-medium text-sm hover:bg-slate-800 transition-colors"
        >
          Voir les options pour {name}
        </Link>
      </CardFooter>
    </Card>
  );
}
