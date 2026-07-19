import React from "react";
import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface CompatibilityBadgeProps {
  score: "Haute" | "Moyenne" | "Faible";
}

export function CompatibilityBadge({ score }: CompatibilityBadgeProps) {
  let badgeColor = "bg-green-100 text-green-800 border-green-200 hover:bg-green-100";
  
  if (score === "Moyenne") {
    badgeColor = "bg-yellow-100 text-yellow-800 border-yellow-200 hover:bg-yellow-100";
  } else if (score === "Faible") {
    badgeColor = "bg-red-100 text-red-800 border-red-200 hover:bg-red-100";
  }

  return (
    <Tooltip>
      <TooltipTrigger>
        <Badge variant="outline" className={`${badgeColor} font-semibold px-3 py-1`}>
          Compatibilité Initiale : {score}
        </Badge>
      </TooltipTrigger>
      <TooltipContent className="max-w-sm bg-slate-900 text-slate-200 p-4 leading-relaxed">
        <p className="mb-2">
          <strong className="text-amber-500">Avertissement :</strong> Cet indicateur croise votre profil financier et académique avec les prérequis officiels du pays. 
        </p>
        <p className="text-xs text-slate-400">
          Il est strictement informatif et ne remplace ni une admission académique, ni la décision finale des autorités d&apos;immigration compétentes.
        </p>
      </TooltipContent>
    </Tooltip>
  );
}
