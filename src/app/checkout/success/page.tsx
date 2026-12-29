import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function CheckoutSuccessPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-4 text-center">
      <div className="w-16 h-16 bg-amber-100 text-amber-700 rounded-full flex items-center justify-center text-3xl mb-6">
        …
      </div>
      <h1 className="text-3xl font-bold text-slate-900 mb-4">Paiement en cours de confirmation</h1>
      <p className="text-slate-600 max-w-md mx-auto mb-8 leading-relaxed">
        Merci pour votre paiement. SasPay doit encore confirmer la transaction auprès de notre serveur.
        Vos accès seront activés uniquement après vérification officielle du paiement.
      </p>
      <div className="flex gap-4 justify-center">
        <Link href="/">
          <Button variant="outline" className="text-slate-900">Retour à l&apos;accueil</Button>
        </Link>
        <Link href="/dashboard">
          <Button className="bg-slate-900 text-white hover:bg-slate-800">Accéder à mon espace</Button>
        </Link>
      </div>
    </div>
  );
}
