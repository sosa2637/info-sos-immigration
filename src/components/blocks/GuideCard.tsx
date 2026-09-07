import React from "react";
import Link from "next/link";
import { FileText, Tag, ArrowRight } from "lucide-react";

type GuideProps = {
  _id: string;
  title: string;
  slug: string;
  tags?: string[];
};

export function GuideCard({ guide }: { guide: GuideProps }) {
  return (
    <Link href={`/ressources/${guide.slug}`} className="group block h-full">
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-lg transition-all h-full flex flex-col p-6 relative">
        <div className="flex items-start justify-between mb-4">
          <div className="w-12 h-12 bg-slate-100 text-slate-400 rounded-lg flex items-center justify-center group-hover:bg-amber-100 group-hover:text-amber-600 transition-colors">
            <FileText className="w-6 h-6" />
          </div>
          <ArrowRight className="w-5 h-5 text-slate-300 group-hover:text-amber-600 transition-colors" />
        </div>
        
        <h3 className="text-xl font-bold text-slate-900 mb-4 group-hover:text-amber-600 transition-colors">
          {guide.title}
        </h3>
        
        <div className="mt-auto">
          {guide.tags && guide.tags.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {guide.tags.map((tag, i) => (
                <span
                  key={i}
                  className="inline-flex items-center px-2 py-1 bg-slate-100 text-slate-600 text-xs font-medium rounded-full"
                >
                  <Tag className="w-3 h-3 mr-1" />
                  {tag.charAt(0).toUpperCase() + tag.slice(1)}
                </span>
              ))}
            </div>
          ) : (
            <span className="text-xs text-slate-400">Aucun tag</span>
          )}
        </div>
      </div>
    </Link>
  );
}
