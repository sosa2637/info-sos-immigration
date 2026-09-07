"use client";

import React, { useState } from "react";
import { ProgramCard } from "./ProgramCard";
import { Search, SlidersHorizontal, AlertCircle } from "lucide-react";
import { motion } from "framer-motion";

type Program = {
  _id: string;
  name: string;
  slug?: string;
  countryName?: string;
  requirements?: {
    diploma?: string;
    language?: string;
    budget?: number;
  };
  pros?: string[];
  cons?: string[];
  officialLinks?: { title: string; url: string }[];
};

export function ProfileSearch({ initialPrograms }: { initialPrograms: Program[] }) {
  const [budget, setBudget] = useState<number | "">("");
  const [diploma, setDiploma] = useState<string>("all");

  const filteredPrograms = initialPrograms.filter((prog) => {
    // Check budget
    if (budget !== "" && prog.requirements?.budget) {
      if (prog.requirements.budget > budget) return false;
    }
    // Check diploma
    if (diploma !== "all" && prog.requirements?.diploma) {
      const pDiploma = prog.requirements.diploma.toLowerCase();
      // Simple matching for demo purposes
      if (diploma === "bac" && !pDiploma.includes("bac") && !pDiploma.includes("lycée")) return false;
      if (diploma === "licence" && !pDiploma.includes("licence") && !pDiploma.includes("bachelor")) return false;
      if (diploma === "master" && !pDiploma.includes("master") && !pDiploma.includes("maîtrise")) return false;
    }
    return true;
  });

  return (
    <div className="space-y-8">
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <div className="flex items-center gap-3 mb-6">
          <SlidersHorizontal className="w-5 h-5 text-amber-500" />
          <h2 className="text-xl font-bold text-slate-900">Affiner votre profil</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Budget total estimé (en $)
            </label>
            <div className="relative">
              <input
                type="number"
                value={budget}
                onChange={(e) => setBudget(e.target.value ? Number(e.target.value) : "")}
                placeholder="Ex: 15000"
                className="w-full pl-10 pr-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-colors"
              />
              <span className="absolute left-3 top-3.5 text-slate-400">$</span>
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Niveau d'études actuel
            </label>
            <select
              value={diploma}
              onChange={(e) => setDiploma(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-colors bg-white"
            >
              <option value="all">Tous les niveaux</option>
              <option value="bac">Niveau Bac / Secondaire</option>
              <option value="licence">Niveau Licence / Bachelor</option>
              <option value="master">Niveau Master et +</option>
            </select>
          </div>
        </div>
      </div>

      <div className="pt-4">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-bold text-slate-900">Résultats ({filteredPrograms.length})</h3>
        </div>

        {filteredPrograms.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            className="text-center py-16 bg-white rounded-xl border border-slate-200"
          >
            <AlertCircle className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <h4 className="text-lg font-medium text-slate-900 mb-2">Aucun programme trouvé</h4>
            <p className="text-slate-500">Essayez d'augmenter votre budget ou de changer vos critères.</p>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPrograms.map((program) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                key={program._id}
              >
                {/* Wrap ProgramCard to display country name if available */}
                <div className="h-full flex flex-col relative">
                  {program.countryName && (
                    <div className="absolute -top-3 right-4 z-10 bg-slate-900 text-white text-xs font-bold px-3 py-1 rounded-full">
                      {program.countryName}
                    </div>
                  )}
                  <ProgramCard program={program} />
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
