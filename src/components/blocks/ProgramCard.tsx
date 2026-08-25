import React from "react";
import { CheckCircle2, XCircle, GraduationCap, Coins, ExternalLink } from "lucide-react";

type ProgramProps = {
  _id: string;
  name: string;
  slug?: string;
  requirements?: {
    diploma?: string;
    language?: string;
    budget?: number;
  };
  pros?: string[];
  cons?: string[];
  officialLinks?: { title: string; url: string }[];
};

export function ProgramCard({ program }: { program: ProgramProps }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm h-full flex flex-col">
      <div className="p-6 border-b border-slate-100 bg-slate-50">
        <h3 className="text-xl font-bold text-slate-900">{program.name}</h3>
      </div>
      
      <div className="p-6 flex-grow flex flex-col gap-6">
        {/* Requirements */}
        {program.requirements && (
          <div className="space-y-3">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-500">Exigences</h4>
            <div className="space-y-2 text-sm text-slate-700">
              {program.requirements.diploma && (
                <div className="flex items-start">
                  <GraduationCap className="w-4 h-4 mr-2 text-slate-400 mt-0.5" />
                  <span>Diplôme: {program.requirements.diploma}</span>
                </div>
              )}
              {program.requirements.language && (
                <div className="flex items-start">
                  <CheckCircle2 className="w-4 h-4 mr-2 text-slate-400 mt-0.5" />
                  <span>Langue: {program.requirements.language}</span>
                </div>
              )}
              {program.requirements.budget && (
                <div className="flex items-start">
                  <Coins className="w-4 h-4 mr-2 text-slate-400 mt-0.5" />
                  <span>Budget min: {program.requirements.budget}$</span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Pros & Cons */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-grow">
          {program.pros && program.pros.length > 0 && (
            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wider text-emerald-600 mb-2">Avantages</h4>
              <ul className="space-y-1">
                {program.pros.map((pro, i) => (
                  <li key={i} className="text-sm text-slate-600 flex items-start">
                    <CheckCircle2 className="w-3 h-3 text-emerald-500 mr-1.5 mt-1 flex-shrink-0" />
                    <span>{pro}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {program.cons && program.cons.length > 0 && (
            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wider text-rose-600 mb-2">Inconvénients</h4>
              <ul className="space-y-1">
                {program.cons.map((con, i) => (
                  <li key={i} className="text-sm text-slate-600 flex items-start">
                    <XCircle className="w-3 h-3 text-rose-500 mr-1.5 mt-1 flex-shrink-0" />
                    <span>{con}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Links */}
        {program.officialLinks && program.officialLinks.length > 0 && (
          <div className="pt-4 border-t border-slate-100">
            <h4 className="text-xs font-semibold text-slate-500 mb-2">Liens officiels</h4>
            <div className="flex flex-wrap gap-2">
              {program.officialLinks.map((link, i) => (
                <a
                  key={i}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs rounded transition-colors"
                >
                  <ExternalLink className="w-3 h-3 mr-1" />
                  {link.title}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
