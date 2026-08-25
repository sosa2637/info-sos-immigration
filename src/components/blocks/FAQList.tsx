"use client";

import React, { useState } from "react";
import { PortableText } from "@portabletext/react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";

type FAQ = {
  _id: string;
  question: string;
  answer: any;
  category?: string;
};

const CATEGORIES = [
  { id: "all", label: "Toutes" },
  { id: "etudes", label: "Études" },
  { id: "immigration", label: "Immigration" },
  { id: "cout-de-vie", label: "Coût de vie" },
  { id: "premium", label: "Premium" },
  { id: "general", label: "Général" },
];

export function FAQList({ faqs }: { faqs: FAQ[] }) {
  const [activeCategory, setActiveCategory] = useState("all");
  const [openId, setOpenId] = useState<string | null>(null);

  const filteredFaqs = faqs.filter(
    (faq) => activeCategory === "all" || faq.category === activeCategory
  );

  return (
    <div className="w-full">
      {/* TABS */}
      <div className="flex flex-wrap justify-center gap-2 mb-10">
        {CATEGORIES.map((cat) => {
          // Check if category has items (except for 'all')
          if (cat.id !== "all" && !faqs.some((f) => f.category === cat.id)) return null;

          return (
            <button
              key={cat.id}
              onClick={() => {
                setActiveCategory(cat.id);
                setOpenId(null);
              }}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                activeCategory === cat.id
                  ? "bg-slate-900 text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* ACCORDION LIST */}
      <div className="space-y-4">
        <AnimatePresence mode="popLayout">
          {filteredFaqs.length === 0 ? (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center text-slate-500 py-8"
            >
              Aucune question dans cette catégorie pour le moment.
            </motion.p>
          ) : (
            filteredFaqs.map((faq) => {
              const isOpen = openId === faq._id;
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  key={faq._id}
                  className="bg-white border border-slate-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow"
                >
                  <button
                    onClick={() => setOpenId(isOpen ? null : faq._id)}
                    className="w-full px-6 py-4 flex justify-between items-center text-left focus:outline-none"
                  >
                    <h3 className="text-lg font-bold text-slate-900 pr-4">{faq.question}</h3>
                    <div className="flex-shrink-0 text-slate-400">
                      {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                    </div>
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="px-6 pb-5"
                      >
                        <div className="prose prose-slate max-w-none text-slate-600 pt-2 border-t border-slate-100">
                          <PortableText value={faq.answer} />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
