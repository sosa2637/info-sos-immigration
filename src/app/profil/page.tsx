import React from "react";
import { client } from "@/sanity/client";
import { getAllProgramsQuery } from "@/sanity/queries";
import { ProfileSearch } from "@/components/blocks/ProfileSearch";
import { Search } from "lucide-react";

export const metadata = {
  title: "Recherche par Profil | Info SOS Immigration",
  description: "Trouvez les opportunités qui correspondent à votre diplôme et votre budget.",
};

export const revalidate = 60;

// DUMMY TEST DATA (Development ONLY)
const MOCK_PROGRAMS = [
  {
    _id: "test-prog-1",
    name: "Entrée Express [TEST]",
    countryName: "Canada",
    requirements: { diploma: "Master", language: "C1", budget: 15000 },
    pros: ["Rapide", "Permanent"],
    cons: ["Sélectif", "Coûteux"],
  },
  {
    _id: "test-prog-2",
    name: "Permis d'études [TEST]",
    countryName: "Canada",
    requirements: { diploma: "Bac", language: "B2", budget: 20000 },
    pros: ["Accessible", "Voie vers la RP"],
    cons: ["Frais de scolarité", "Temporaire"],
  },
  {
    _id: "test-prog-3",
    name: "Études Universitaires [TEST]",
    countryName: "France",
    requirements: { diploma: "Licence", language: "B2", budget: 8000 },
    pros: ["Frais réduits", "Qualité"],
    cons: ["Démarches longues"],
  },
];

export default async function ProfilPage() {
  let programs = await client.fetch(getAllProgramsQuery);

  if ((!programs || programs.length === 0) && process.env.NODE_ENV === "development") {
    programs = MOCK_PROGRAMS;
  }

  return (
    <div className="bg-slate-50 min-h-screen py-24">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 mb-6 flex justify-center items-center gap-3">
            <Search className="w-10 h-10 text-amber-500" />
            Recherche par Profil
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Indiquez vos critères actuels pour découvrir immédiatement les programmes d'immigration ou d'études pour lesquels vous pourriez être éligible.
          </p>
        </div>

        <ProfileSearch initialPrograms={programs || []} />
      </div>
    </div>
  );
}
