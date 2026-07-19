import React from "react";
import Link from "next/link";
import { CountryCard } from "@/components/cards/CountryCard";

export default function Home() {
  const dummyCountries = [
    {
      name: "Canada",
      slug: "canada",
      overview: "Une destination de choix offrant d'excellentes opportunités de résidence permanente après diplôme.",
      tierLevel: 1 as const,
      tuitionMin: 12000,
      livingCostMonthly: 1200,
      workDuringStudy: true,
    },
    {
      name: "France",
      slug: "france",
      overview: "Des frais de scolarité subventionnés et un système d'alternance très avantageux.",
      tierLevel: 1 as const,
      tuitionMin: 3000,
      livingCostMonthly: 800,
      workDuringStudy: true,
    },
    {
      name: "Allemagne",
      slug: "allemagne",
      overview: "Études gratuites dans le public et fort besoin en main d'œuvre technique.",
      tierLevel: 1 as const,
      tuitionMin: 0,
      livingCostMonthly: 900,
      workDuringStudy: true,
    },
    {
      name: "Suisse",
      slug: "suisse",
      overview: "Qualité de vie exceptionnelle, mais coût de la vie et exigences d'admission très élevés.",
      tierLevel: 2 as const,
      tuitionMin: 1500,
      livingCostMonthly: 2000,
      workDuringStudy: false,
    }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* HERO SECTION */}
      <section className="bg-slate-900 text-slate-50 py-20 px-4">
        <div className="container mx-auto max-w-5xl text-center space-y-8">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-tight">
            Le référentiel mondial pour votre projet d&apos;études
          </h1>
          <p className="text-lg md:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Votre projet de mobilité a besoin de données, de clarté et de trajectoires réalistes, pas de promesses commerciales. Comparez 11 destinations avec des données 100% officielles.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <Link 
              href="/comparateur/pays" 
              className="bg-amber-600 text-white hover:bg-amber-700 px-8 py-3 rounded-md font-medium text-lg transition-colors shadow-lg"
            >
              📊 Lancer le comparateur
            </Link>
            <Link 
              href="/quiz" 
              className="bg-slate-800 text-slate-200 hover:bg-slate-700 hover:text-white px-8 py-3 rounded-md font-medium text-lg border border-slate-700 transition-colors"
            >
              Évaluer mon profil
            </Link>
          </div>
        </div>
      </section>

      {/* DESTINATIONS PREVIEW */}
      <section className="py-20 px-4 bg-slate-50">
        <div className="container mx-auto max-w-7xl">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-2">Destinations Stratégiques</h2>
              <p className="text-slate-600">Explorez les options les plus demandées (données mises à jour ce mois-ci).</p>
            </div>
            <Link href="/destinations" className="hidden sm:block text-slate-900 font-medium hover:underline underline-offset-4">
              Voir tous les pays &rarr;
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {dummyCountries.map((country) => (
              <CountryCard key={country.slug} {...country} />
            ))}
          </div>
          
          <div className="mt-8 text-center sm:hidden">
            <Link href="/destinations" className="text-slate-900 font-medium hover:underline underline-offset-4">
              Voir tous les pays &rarr;
            </Link>
          </div>
        </div>
      </section>
      
      {/* ANTI-SCAM HIGHLIGHT */}
      <section className="py-16 px-4 bg-white border-y border-slate-200">
        <div className="container mx-auto max-w-4xl text-center space-y-6">
          <div className="inline-flex items-center justify-center p-3 bg-red-50 text-red-600 rounded-full mb-4">
            <span className="text-2xl">🛡️</span>
          </div>
          <h2 className="text-3xl font-bold text-slate-900">Protégez votre projet</h2>
          <p className="text-slate-600 text-lg leading-relaxed">
            Chaque année, des milliers d&apos;étudiants sont victimes de fausses promesses d&apos;admission ou de frais cachés. Sur Info SOS Immigration, chaque chiffre est accompagné d&apos;un certificat de traçabilité pointant vers la source officielle (Gouvernement, Universités).
          </p>
        </div>
      </section>
    </div>
  );
}
