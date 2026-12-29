"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";

interface BuyButtonProps {
  productId: string;
  buttonText: string;
  variant?: "default" | "outline" | "secondary";
  className?: string;
}

export function BuyButton({ productId, buttonText, variant = "default", className }: BuyButtonProps) {
  const [isLoading, setIsLoading] = useState<"stripe" | "saspay" | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleCheckout = async (provider: "stripe" | "saspay") => {
    setIsLoading(provider);
    setError(null);
    try {
      const response = await fetch(provider === "stripe" ? "/api/stripe/checkout" : "/api/saspay/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId }),
      });
      const data = await response.json();
      if (response.ok && data.url) {
        window.location.assign(data.url);
        return;
      }
      setError(data.error || "Une erreur est survenue.");
    } catch {
      setError("Erreur de connexion au serveur.");
    } finally {
      setIsLoading(null);
    }
  };

  return (
    <div className="w-full flex flex-col gap-2">
      <Button
        variant={variant}
        className={className}
        onClick={() => handleCheckout("stripe")}
        disabled={isLoading !== null}
      >
        {isLoading === "stripe" ? "Préparation..." : `${buttonText} · Carte`}
      </Button>
      <Button
        variant="outline"
        className="w-full border-[#173b32] text-[#173b32] hover:bg-[#edf2ec]"
        onClick={() => handleCheckout("saspay")}
        disabled={isLoading !== null}
      >
        {isLoading === "saspay" ? "Préparation..." : productId === "premium_monthly" ? "Payer 12 000 FCFA · 12 mois" : "Payer en FCFA · Mobile Money"}
      </Button>
      {error && <p className="text-red-600 text-xs text-center">{error}</p>}
    </div>
  );
}
