import React from "react";
import { notFound } from "next/navigation";
import { client } from "@/sanity/client";
import { getGuideBySlugQuery } from "@/sanity/queries";
import { PortableText } from "@portabletext/react";
import { ArrowLeft, Tag } from "lucide-react";
import Link from "next/link";

export const revalidate = 60;

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const guide = await client.fetch(getGuideBySlugQuery, { slug: params.slug });
  
  if (!guide) {
    return { title: "Guide introuvable | Info SOS Immigration" };
  }

  return {
    title: `${guide.title} | Ressources | Info SOS Immigration`,
    description: "Lisez notre guide complet sur Info SOS Immigration.",
  };
}

// DUMMY TEST DATA (Development ONLY)
const MOCK_GUIDE = {
  _id: "test",
  title: "Guide de test en développement",
  slug: "test-slug",
  tags: ["test", "developpement"],
  content: [
    {
      _type: "block",
      children: [
        {
          _type: "span",
          text: "Ceci est un contenu riche de démonstration car votre base de données Sanity ne contient pas encore de guide pour ce slug. Dans le vrai site, ce texte sera généré par PortableText.",
        },
      ],
    },
  ],
};

export default async function GuidePage({ params }: { params: { slug: string } }) {
  let guide = await client.fetch(getGuideBySlugQuery, { slug: params.slug });

  if (!guide) {
    if (process.env.NODE_ENV === "development") {
      guide = MOCK_GUIDE;
    } else {
      notFound();
    }
  }

  return (
    <div className="bg-slate-50 min-h-screen pb-24">
      {/* Header */}
      <div className="bg-slate-900 text-slate-50 py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <Link href="/ressources" className="inline-flex items-center text-sm text-slate-400 hover:text-white mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" /> Retour aux ressources
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">{guide.title}</h1>
          
          {guide.tags && guide.tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {guide.tags.map((tag: string, i: number) => (
                <span
                  key={i}
                  className="inline-flex items-center px-3 py-1 bg-slate-800 text-slate-300 text-sm font-medium rounded-full"
                >
                  <Tag className="w-4 h-4 mr-1.5" />
                  {tag.charAt(0).toUpperCase() + tag.slice(1)}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="container mx-auto max-w-4xl px-4 mt-12">
        <div className="bg-white rounded-xl border border-slate-200 p-8 md:p-12 shadow-sm">
          <div className="prose prose-slate prose-lg max-w-none prose-headings:font-heading prose-headings:text-slate-900 prose-a:text-amber-600 hover:prose-a:text-amber-700">
            {guide.content ? (
              <PortableText value={guide.content} />
            ) : (
              <p>Le contenu de ce guide est vide.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
