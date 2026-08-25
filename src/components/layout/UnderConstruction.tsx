"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Wrench } from "lucide-react";

export function UnderConstruction({ title, description }: { title: string; description?: string }) {
  return (
    <div className="flex-grow flex items-center justify-center py-24 px-4 bg-slate-50 min-h-[60vh]">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-md text-center space-y-6"
      >
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-100 mb-2">
          <Wrench className="w-8 h-8 text-slate-500" />
        </div>
        <h1 className="text-3xl font-bold text-slate-900">{title}</h1>
        <p className="text-slate-600 text-lg">
          {description || "Cette page est actuellement en cours de construction. Nous travaillons dur pour vous offrir le meilleur contenu très bientôt."}
        </p>
        <div className="pt-4">
          <Link 
            href="/"
            className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-slate-900 hover:bg-slate-800 transition-colors"
          >
            Retour à l'accueil
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
