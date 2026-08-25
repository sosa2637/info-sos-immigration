import React from "react";
import { client } from "@/sanity/client";
import { getAllCountriesQuery } from "@/sanity/queries";
import { CountryCard } from "@/components/blocks/CountryCard";
import { MapPin } from "lucide-react";

export const metadata = {
  title: "Destinations | Info SOS Immigration",
  description: "Découvrez les différents pays, leurs conditions d'études et d'immigration.",
};

export const revalidate = 60; // Revalidate every minute

// DUMMY TEST DATA (Development ONLY)
const MOCK_COUNTRIES = [
  {
    _id: "test1",
    name: "Canada [TEST]",
    slug: "canada-test",
    overview: "Données de test de développement.",
    livingCost: 1500,
    tuitionFees: 12000,
    language: "Français, Anglais",
  },
  {
    _id: "test2",
    name: "France [TEST]",
    slug: "france-test",
    overview: "Données de test de développement.",
    livingCost: 900,
    tuitionFees: 3000,
    language: "Français",
  },
];

export default async function DestinationsPage() {
  let countries = await client.fetch(getAllCountriesQuery);

  // If empty and in development, inject test data
  if ((!countries || countries.length === 0) && process.env.NODE_ENV === "development") {
    countries = MOCK_COUNTRIES;
  }

  return (
    <div className="bg-slate-50 min-h-screen py-24">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 mb-6 flex justify-center items-center gap-3">
            <MapPin className="w-10 h-10 text-amber-500" />
            Destinations d'études
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Explorez nos fiches pays détaillées basées sur des sources officielles.
            Comparez le coût de la vie, les frais de scolarité et trouvez la destination idéale.
          </p>
        </div>

        {!countries || countries.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-xl border border-slate-200">
            <p className="text-slate-500 text-lg">Aucune destination n'est disponible pour le moment.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {countries.map((country: any) => (
              <CountryCard key={country._id} country={country} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
