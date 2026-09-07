"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowLeft, CheckCircle2, RotateCcw } from "lucide-react";
import Link from "next/link";

const QUESTIONS = [
  {
    id: "goal",
    question: "Quel est votre objectif principal ?",
    options: [
      { label: "Étudier à l'étranger", value: "etudes" },
      { label: "Travailler / Immigrer directement", value: "travail" },
    ],
  },
  {
    id: "language",
    question: "Quelle est votre langue principale ?",
    options: [
      { label: "Uniquement Français", value: "fr" },
      { label: "Français et Anglais (Bilingue)", value: "bilingue" },
    ],
  },
  {
    id: "budget",
    question: "Quel est votre budget global disponible ?",
    options: [
      { label: "Moins de 10 000 $", value: "low" },
      { label: "Entre 10 000 $ et 20 000 $", value: "medium" },
      { label: "Plus de 20 000 $", value: "high" },
    ],
  }
];

export function InteractiveQuiz() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [isFinished, setIsFinished] = useState(false);

  const handleSelect = (questionId: string, value: string) => {
    setAnswers({ ...answers, [questionId]: value });
  };

  const handleNext = () => {
    if (currentStep < QUESTIONS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setIsFinished(true);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) setCurrentStep(currentStep - 1);
  };

  const handleReset = () => {
    setAnswers({});
    setCurrentStep(0);
    setIsFinished(false);
  };

  // Very simple recommendation logic for demo purposes
  const getRecommendation = () => {
    if (answers.budget === "low" && answers.language === "fr") {
      return { country: "France", reason: "Idéal pour les budgets modestes et les francophones." };
    }
    if (answers.goal === "travail" && answers.language === "bilingue") {
      return { country: "Canada (Entrée Express)", reason: "Votre profil bilingue est très recherché par l'immigration canadienne." };
    }
    return { country: "Canada (Permis d'études)", reason: "Une voie classique offrant des opportunités de travail post-diplôme." };
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden max-w-2xl mx-auto">
      <div className="h-2 bg-slate-100 w-full">
        <div 
          className="h-full bg-amber-500 transition-all duration-500 ease-out"
          style={{ width: \`\${isFinished ? 100 : ((currentStep) / QUESTIONS.length) * 100}%\` }}
        />
      </div>

      <div className="p-8 md:p-12 min-h-[400px] flex flex-col">
        <AnimatePresence mode="wait">
          {!isFinished ? (
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex-grow flex flex-col"
            >
              <span className="text-sm font-semibold text-amber-600 mb-4 tracking-wider uppercase">
                Question {currentStep + 1} sur {QUESTIONS.length}
              </span>
              <h3 className="text-3xl font-bold text-slate-900 mb-8">
                {QUESTIONS[currentStep].question}
              </h3>
              
              <div className="space-y-4 flex-grow">
                {QUESTIONS[currentStep].options.map((opt, i) => (
                  <button
                    key={i}
                    onClick={() => handleSelect(QUESTIONS[currentStep].id, opt.value)}
                    className={\`w-full text-left p-5 rounded-xl border-2 transition-all flex items-center justify-between \${
                      answers[QUESTIONS[currentStep].id] === opt.value
                        ? "border-amber-500 bg-amber-50 text-slate-900"
                        : "border-slate-200 hover:border-slate-300 text-slate-600"
                    }\`}
                  >
                    <span className="font-medium text-lg">{opt.label}</span>
                    {answers[QUESTIONS[currentStep].id] === opt.value && (
                      <CheckCircle2 className="w-6 h-6 text-amber-500" />
                    )}
                  </button>
                ))}
              </div>

              <div className="flex justify-between mt-8 pt-6 border-t border-slate-100">
                <button
                  onClick={handleBack}
                  disabled={currentStep === 0}
                  className={\`flex items-center px-4 py-2 font-medium \${
                    currentStep === 0 ? "text-slate-300 cursor-not-allowed" : "text-slate-600 hover:text-slate-900"
                  }\`}
                >
                  <ArrowLeft className="w-5 h-5 mr-2" /> Précédent
                </button>
                <button
                  onClick={handleNext}
                  disabled={!answers[QUESTIONS[currentStep].id]}
                  className={\`flex items-center px-6 py-3 rounded-lg font-bold transition-all \${
                    !answers[QUESTIONS[currentStep].id] 
                      ? "bg-slate-100 text-slate-400 cursor-not-allowed" 
                      : "bg-slate-900 text-white hover:bg-slate-800 hover:shadow-lg"
                  }\`}
                >
                  {currentStep === QUESTIONS.length - 1 ? "Voir les résultats" : "Suivant"} 
                  <ArrowRight className="w-5 h-5 ml-2" />
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex-grow flex flex-col items-center justify-center text-center"
            >
              <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mb-6">
                <CheckCircle2 className="w-10 h-10 text-emerald-600" />
              </div>
              <h3 className="text-2xl text-slate-600 mb-2">Notre recommandation</h3>
              <div className="text-4xl font-bold text-slate-900 mb-6">
                {getRecommendation().country}
              </div>
              <p className="text-lg text-slate-600 mb-10 max-w-md">
                {getRecommendation().reason}
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                <Link 
                  href="/destinations"
                  className="px-8 py-4 bg-amber-500 hover:bg-amber-600 text-white rounded-xl font-bold transition-colors shadow-lg shadow-amber-500/20"
                >
                  Explorer cette destination
                </Link>
                <button
                  onClick={handleReset}
                  className="px-8 py-4 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-medium transition-colors flex items-center justify-center"
                >
                  <RotateCcw className="w-5 h-5 mr-2" /> Refaire le test
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
