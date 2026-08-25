import React from "react";
import { notFound } from "next/navigation";
import { client } from "@/sanity/client";
import { getCountryBySlugQuery, getProgramsByCountryQuery } from "@/sanity/queries";
import { ProgramCard } from "@/components/blocks/ProgramCard";
import { MapPin, ArrowLeft } from "lucide-react";
import Link from "next/link";

export const revalidate = 60;

// Dynamic Metadata
export async function generateMetadata({ params }: { params: { slug: string } }) {
  const country = await client.fetch(getCountryBySlugQuery, { slug: params.slug });
  
  if (!country) {
    return {
      title: "Pays introuvable | Info SOS Immigration",
    };
  }

  return {
    title: `${country.name} | Destinations | Info SOS Immigration`,
    description: country.overview || `Découvrez les opportunités d'études et d'immigration pour ${country.name}.`,
  };
}

export default async function CountryPage({ params }: { params: { slug: string } }) {
  const country = await client.fetch(getCountryBySlugQuery, { slug: params.slug });

  if (!country) {
    notFound();
  }

  let programs = await client.fetch(getProgramsByCountryQuery, { countryId: country._id });

  // TEST DATA IN DEV IF EMPTY
  if ((!programs || programs.length === 0) && process.env.NODE_ENV === "development") {
    programs = [
      {
        _id: "test-prog-1",
        name: "Entrée Express [TEST]",
        slug: "entree-express-test",
        requirements: { diploma: "Master", language: "C1", budget: 15000 },
        pros: ["Rapide", "Permanent"],
        cons: ["Sélectif", "Coûteux"],
      },
      {
        _id: "test-prog-2",
        name: "Permis d'études [TEST]",
        slug: "permis-etudes-test",
        requirements: { diploma: "Bac", language: "B2", budget: 20000 },
        pros: ["Accessible", "Voie vers la RP"],
        cons: ["Frais de scolarité", "Temporaire"],
      }
    ];
  }

  return (
    <div className="bg-slate-50 min-h-screen pb-24">
      {/* Header */}
      <div className="bg-slate-900 text-slate-50 py-16 px-4">
        <div className="container mx-auto max-w-7xl">
          <Link href="/destinations" className="inline-flex items-center text-sm text-slate-400 hover:text-white mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" /> Retour aux destinations
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <MapPin className="w-8 h-8 text-amber-500" />
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">{country.name}</h1>
          </div>
          {country.overview && (
            <p className="text-lg text-slate-300 max-w-3xl mt-4 leading-relaxed">
              {country.overview}
            </p>
          )}
        </div>
      </div>

      <div className="container mx-auto max-w-7xl px-4 mt-12">
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-slate-900 mb-6">Programmes disponibles</h2>
          
          {!programs || programs.length === 0 ? (
            <div className="bg-white rounded-xl border border-slate-200 p-12 text-center">
              <p className="text-slate-500 text-lg">Aucun programme n'est encore listé pour ce pays.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {programs.map((program: any) => (
                <ProgramCard key={program._id} program={program} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
