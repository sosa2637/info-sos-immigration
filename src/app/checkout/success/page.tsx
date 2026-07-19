import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function CheckoutSuccessPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-4 text-center">
      <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-3xl mb-6">
        ✅
      </div>
      <h1 className="text-3xl font-bold text-slate-900 mb-4">Paiement Réussi !</h1>
      <p className="text-slate-600 max-w-md mx-auto mb-8 leading-relaxed">
        Merci pour votre confiance. Votre commande a bien été enregistrée. 
        Vous allez recevoir un email contenant vos accès et vos documents sous quelques minutes.
      </p>
      <div className="flex gap-4 justify-center">
        <Link href="/">
          <Button variant="outline" className="text-slate-900">Retour à l&apos;accueil</Button>
        </Link>
        <Link href="/comparateur/pays">
          <Button className="bg-slate-900 text-white hover:bg-slate-800">
            Explorer les pays
          </Button>
        </Link>
      </div>
    </div>
  );
}
