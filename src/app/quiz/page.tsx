import React from "react";
import { InteractiveQuiz } from "@/components/blocks/InteractiveQuiz";

export const metadata = {
  title: "Évaluation de Profil | Info SOS Immigration",
  description: "Faites notre quiz interactif pour découvrir la destination d'études idéale pour vous.",
};

export default function QuizPage() {
  return (
    <div className="bg-slate-50 min-h-screen py-24">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 mb-6">
            Trouvez votre destination
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Répondez à quelques questions simples pour que nous puissions vous orienter vers les programmes qui correspondent le mieux à votre profil.
          </p>
        </div>

        <InteractiveQuiz />
      </div>
    </div>
  );
}
