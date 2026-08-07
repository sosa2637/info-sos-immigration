import React from "react";
import { PortableText } from "@portabletext/react";
import { client } from "@/sanity/client";

export const revalidate = 60; // Revalidate every 60 seconds

export default async function FAQPage() {
  const faqs = await client.fetch(`*[_type == "faq"] | order(order asc)`);

  return (
    <div className="bg-white min-h-screen py-24">
      <div className="container mx-auto max-w-4xl px-4">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 mb-12 text-center">
          Questions Fréquentes
        </h1>

        {faqs.length === 0 ? (
          <p className="text-center text-slate-500">Aucune question pour le moment.</p>
        ) : (
          <div className="space-y-8">
            {faqs.map((faq: any) => (
              <div key={faq._id} className="bg-slate-50 p-6 rounded-lg border border-slate-100">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold text-slate-900">{faq.question}</h3>
                  {faq.category && (
                    <span className="bg-slate-200 text-slate-700 px-2 py-1 rounded text-xs font-semibold">
                      {faq.category}
                    </span>
                  )}
                </div>
                <div className="prose prose-slate max-w-none text-slate-600">
                  <PortableText value={faq.answer} />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
