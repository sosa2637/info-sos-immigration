import React from "react";
import { client } from "@/sanity/client";
import { getAllGuidesQuery } from "@/sanity/queries";
import { GuideCard } from "@/components/blocks/GuideCard";
import { BookOpen } from "lucide-react";

export const metadata = {
  title: "Ressources & Guides | Info SOS Immigration",
  description: "Guides détaillés, articles et liens officiels pour réussir votre projet.",
};

export const revalidate = 60;

// DUMMY TEST DATA (Development ONLY)
const MOCK_GUIDES = [
  {
    _id: "test-guide-1",
    title: "Comment obtenir son permis d'études au Canada ? [TEST]",
    slug: "permis-etudes-canada-test",
    tags: ["canada", "etudes"],
  },
  {
    _id: "test-guide-2",
    title: "Préparer son budget étudiant [TEST]",
    slug: "preparer-budget-etudiant-test",
    tags: ["budget", "general"],
  },
];

export default async function RessourcesPage() {
  let guides = await client.fetch(getAllGuidesQuery);

  if ((!guides || guides.length === 0) && process.env.NODE_ENV === "development") {
    guides = MOCK_GUIDES;
  }

  return (
    <div className="bg-slate-50 min-h-screen py-24">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 mb-6 flex justify-center items-center gap-3">
            <BookOpen className="w-10 h-10 text-amber-500" />
            Ressources & Guides
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Consultez nos articles complets et nos fiches pratiques pour ne manquer aucune étape dans vos démarches.
          </p>
        </div>

        {!guides || guides.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-xl border border-slate-200">
            <p className="text-slate-500 text-lg">Aucun guide n'est disponible pour le moment.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {guides.map((guide: any) => (
              <GuideCard key={guide._id} guide={guide} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
