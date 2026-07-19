"use client";

import React, { useState } from "react";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { CountryCard } from "@/components/cards/CountryCard";

// Données statiques temporaires (seront remplacées par un fetch Sanity)
const COUNTRIES_DATA = [
  { slug: "canada", name: "Canada", overview: "Une destination de choix pour la résidence permanente.", tierLevel: 1 as const, tuitionMin: 12000, livingCostMonthly: 1200, workDuringStudy: true, language: "Bilingue" },
  { slug: "france", name: "France", overview: "Frais très réduits dans le public et aides au logement.", tierLevel: 1 as const, tuitionMin: 3000, livingCostMonthly: 800, workDuringStudy: true, language: "Français" },
  { slug: "belgique", name: "Belgique", overview: "Enseignement de haute qualité au cœur de l'Europe.", tierLevel: 1 as const, tuitionMin: 4000, livingCostMonthly: 900, workDuringStudy: true, language: "Français" },
  { slug: "allemagne", name: "Allemagne", overview: "Études gratuites dans le public et besoin en main d'œuvre.", tierLevel: 1 as const, tuitionMin: 0, livingCostMonthly: 950, workDuringStudy: true, language: "Anglais/Allemand" },
  { slug: "suisse", name: "Suisse", overview: "Excellence académique mais coût de la vie très élevé.", tierLevel: 2 as const, tuitionMin: 1500, livingCostMonthly: 2200, workDuringStudy: false, language: "Français/Allemand" },
  { slug: "usa", name: "USA", overview: "Les meilleures universités du monde, mais budget conséquent.", tierLevel: 2 as const, tuitionMin: 25000, livingCostMonthly: 1500, workDuringStudy: true, language: "Anglais" },
  { slug: "australie", name: "Australie", overview: "Cadre de vie exceptionnel et salaire étudiant élevé.", tierLevel: 2 as const, tuitionMin: 20000, livingCostMonthly: 1600, workDuringStudy: true, language: "Anglais" },
  { slug: "nouvelle-zelande", name: "Nouvelle-Zélande", overview: "Nature époustouflante et visa post-diplôme attractif.", tierLevel: 2 as const, tuitionMin: 18000, livingCostMonthly: 1300, workDuringStudy: true, language: "Anglais" },
  { slug: "chine", name: "Chine", overview: "Nombreuses bourses disponibles et coût de vie abordable.", tierLevel: 2 as const, tuitionMin: 3000, livingCostMonthly: 500, workDuringStudy: false, language: "Anglais/Mandarin" },
  { slug: "irlande", name: "Irlande", overview: "Destination anglophone en UE avec des secteurs tech forts.", tierLevel: 2 as const, tuitionMin: 10000, livingCostMonthly: 1400, workDuringStudy: true, language: "Anglais" },
  { slug: "pays-bas", name: "Pays-Bas", overview: "Majorité des programmes en anglais et cadre innovant.", tierLevel: 2 as const, tuitionMin: 12000, livingCostMonthly: 1100, workDuringStudy: true, language: "Anglais" },
];

export function CountryComparator() {
  const [maxBudget, setMaxBudget] = useState<number>(30000);
  const [requireWork, setRequireWork] = useState<boolean>(false);
  const [languageFilter, setLanguageFilter] = useState<string>("Tous");

  const filteredCountries = COUNTRIES_DATA.map(country => {
    // Calcul de l'éligibilité
    const isBudgetOk = (country.tuitionMin + (country.livingCostMonthly * 12)) <= maxBudget;
    const isWorkOk = requireWork ? country.workDuringStudy === true : true;
    const isLangOk = languageFilter === "Tous" || country.language.includes(languageFilter);
    
    const isEligible = isBudgetOk && isWorkOk && isLangOk;

    return { ...country, isEligible };
  });

  return (
    <div className="flex flex-col md:flex-row gap-8 items-start">
      {/* SIDEBAR FILTRES */}
      <div className="w-full md:w-1/3 lg:w-1/4 bg-white p-6 rounded-lg border border-slate-200 shadow-sm sticky top-24">
        <h2 className="text-xl font-bold text-slate-900 mb-6">Affiner vos options</h2>
        
        <div className="space-y-8">
          {/* BUDGET */}
          <div>
            <div className="flex justify-between items-center mb-4">
              <label className="font-medium text-slate-700 text-sm">Budget global (1 an)</label>
              <span className="text-amber-600 font-bold">{maxBudget.toLocaleString()} $</span>
            </div>
            <Slider 
              defaultValue={[30000]} 
              max={50000} 
              step={1000} 
              onValueChange={(val) => setMaxBudget(Array.isArray(val) ? val[0] : (val as any)[0])} 
              className="py-4"
            />
            <p className="text-xs text-slate-500 mt-2">Scolarité + Coût de vie estimé.</p>
          </div>

          {/* TRAVAIL */}
          <div>
            <label className="font-medium text-slate-700 text-sm mb-3 block">Job Étudiant</label>
            <div className="flex gap-2">
              <Badge 
                variant={requireWork ? "default" : "outline"} 
                className={`cursor-pointer ${requireWork ? 'bg-slate-900' : ''}`}
                onClick={() => setRequireWork(true)}
              >
                Indispensable
              </Badge>
              <Badge 
                variant={!requireWork ? "default" : "outline"} 
                className={`cursor-pointer ${!requireWork ? 'bg-slate-900' : ''}`}
                onClick={() => setRequireWork(false)}
              >
                Peu importe
              </Badge>
            </div>
          </div>

          {/* LANGUE */}
          <div>
            <label className="font-medium text-slate-700 text-sm mb-3 block">Langue d&apos;enseignement</label>
            <select 
              className="w-full border-slate-200 rounded-md text-sm p-2 bg-slate-50"
              value={languageFilter}
              onChange={(e) => setLanguageFilter(e.target.value)}
            >
              <option value="Tous">Toutes les langues</option>
              <option value="Français">Français</option>
              <option value="Anglais">Anglais</option>
            </select>
          </div>
        </div>
      </div>

      {/* RÉSULTATS */}
      <div className="w-full md:w-2/3 lg:w-3/4">
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredCountries.map(country => (
            <div key={country.slug} className={`transition-all duration-300 ${!country.isEligible ? 'opacity-40 grayscale pointer-events-none relative' : ''}`}>
              {!country.isEligible && (
                <div className="absolute top-4 left-4 z-10 bg-red-100 text-red-800 text-xs font-bold px-2 py-1 rounded shadow-sm">
                  Incompatible avec vos critères
                </div>
              )}
              <CountryCard 
                name={country.name}
                slug={country.slug}
                overview={country.overview}
                tierLevel={country.tierLevel}
                tuitionMin={country.tuitionMin}
                livingCostMonthly={country.livingCostMonthly}
                workDuringStudy={country.workDuringStudy}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
