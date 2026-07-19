"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";

interface BuyButtonProps {
  productId: string;
  buttonText: string;
  variant?: "default" | "outline" | "secondary";
  className?: string;
  paymentLinkFallback?: string;
}

export function BuyButton({ productId, buttonText, variant = "default", className, paymentLinkFallback }: BuyButtonProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCheckout = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ productId }),
      });

      const data = await response.json();

      if (response.ok && data.url) {
        // Redirection vers Stripe Checkout
        window.location.href = data.url;
      } else {
        // En cas d'erreur de config (ex: MVP sans Stripe configuré), utiliser le Payment Link si fourni
        if (paymentLinkFallback) {
          window.location.href = paymentLinkFallback;
        } else {
          setError(data.error || "Une erreur est survenue.");
        }
      }
    } catch (err) {
      if (paymentLinkFallback) {
        window.location.href = paymentLinkFallback;
      } else {
        setError("Erreur de connexion au serveur.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full flex flex-col gap-2">
      <Button 
        variant={variant} 
        className={className} 
        onClick={handleCheckout} 
        disabled={isLoading}
      >
        {isLoading ? "Préparation..." : buttonText}
      </Button>
      {error && <p className="text-red-500 text-xs text-center">{error}</p>}
    </div>
  );
}
