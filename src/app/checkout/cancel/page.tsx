import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function CheckoutCancelPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-4 text-center">
      <div className="w-16 h-16 bg-slate-100 text-slate-500 rounded-full flex items-center justify-center text-3xl mb-6">
        ↩️
      </div>
      <h1 className="text-3xl font-bold text-slate-900 mb-4">Paiement Annulé</h1>
      <p className="text-slate-600 max-w-md mx-auto mb-8 leading-relaxed">
        Votre transaction n&apos;a pas été finalisée. Aucun montant n&apos;a été débité de votre carte. 
        Si vous avez rencontré un problème technique, n&apos;hésitez pas à réessayer ou à nous contacter.
      </p>
      <div className="flex gap-4 justify-center">
        <Link href="/premium">
          <Button className="bg-slate-900 text-white hover:bg-slate-800">
            Voir à nouveau les offres
          </Button>
        </Link>
        <Link href="/contact">
          <Button variant="outline" className="text-slate-900">Nous contacter</Button>
        </Link>
      </div>
    </div>
  );
}
