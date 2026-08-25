import React from "react";
import { client } from "@/sanity/client";
import { FAQList } from "@/components/blocks/FAQList";

export const revalidate = 60;

export default async function FAQPage() {
  const faqs = await client.fetch(`*[_type == "faq"] | order(order asc)`);

  return (
    <div className="bg-slate-50 min-h-screen py-24">
      <div className="container mx-auto max-w-3xl px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 mb-4">
            Questions Fréquentes
          </h1>
          <p className="text-lg text-slate-600">
            Trouvez les réponses à vos questions sur les études, l'immigration et nos services.
          </p>
        </div>

        <FAQList faqs={faqs} />
      </div>
    </div>
  );
}
