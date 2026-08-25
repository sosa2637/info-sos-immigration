import React from "react";
import Link from "next/link";
import { MapPin, Wallet, BookOpen, Languages } from "lucide-react";

type CountryProps = {
  name: string;
  slug: string;
  overview?: string;
  livingCost?: number;
  tuitionFees?: number;
  language?: string;
};

export function CountryCard({ country }: { country: CountryProps }) {
  return (
    <Link href={`/destinations/${country.slug}`} className="group block h-full">
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-lg transition-all h-full flex flex-col relative">
        {/* Placeholder image representation */}
        <div className="h-32 bg-slate-100 relative group-hover:bg-slate-200 transition-colors flex items-center justify-center">
           <MapPin className="w-12 h-12 text-slate-300" />
        </div>
        
        <div className="p-6 flex flex-col flex-grow">
          <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-amber-600 transition-colors">
            {country.name}
          </h3>
          <p className="text-sm text-slate-600 line-clamp-3 mb-4 flex-grow">
            {country.overview || "Aucune description disponible pour ce pays."}
          </p>
          
          <div className="space-y-2 mt-auto">
            {country.livingCost && (
              <div className="flex items-center text-sm text-slate-600">
                <Wallet className="w-4 h-4 mr-2 text-slate-400" />
                Coût de vie : ~{country.livingCost}$ / mois
              </div>
            )}
            {country.tuitionFees && (
              <div className="flex items-center text-sm text-slate-600">
                <BookOpen className="w-4 h-4 mr-2 text-slate-400" />
                Scolarité : ~{country.tuitionFees}$ / an
              </div>
            )}
            {country.language && (
              <div className="flex items-center text-sm text-slate-600">
                <Languages className="w-4 h-4 mr-2 text-slate-400" />
                Langue(s) : {country.language}
              </div>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
