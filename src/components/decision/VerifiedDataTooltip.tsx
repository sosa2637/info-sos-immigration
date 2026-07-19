import React from "react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface VerifiedDataTooltipProps {
  children: React.ReactNode;
  sourceAuthority: string;
  sourceLastCheckedAt: string;
  confidenceLevel: "High" | "Medium" | "Low";
}

export function VerifiedDataTooltip({
  children,
  sourceAuthority,
  sourceLastCheckedAt,
  confidenceLevel,
}: VerifiedDataTooltipProps) {
  return (
    <Tooltip>
      <TooltipTrigger className="underline decoration-slate-300 decoration-dashed underline-offset-4 cursor-help">
        {children}
      </TooltipTrigger>
      <TooltipContent className="max-w-xs bg-slate-900 text-white p-3 border-none shadow-xl">
        <div className="space-y-1">
          <p className="text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">Preuve de donnée</p>
          <div className="flex justify-between items-center text-sm">
            <span className="text-slate-400">Source:</span>
            <span className="font-medium text-amber-500">{sourceAuthority}</span>
          </div>
          <div className="flex justify-between items-center text-sm">
            <span className="text-slate-400">Vérifié le:</span>
            <span className="font-medium">{sourceLastCheckedAt}</span>
          </div>
          <div className="flex justify-between items-center text-sm">
            <span className="text-slate-400">Confiance:</span>
            <span className={`font-medium ${confidenceLevel === 'High' ? 'text-green-400' : 'text-yellow-400'}`}>
              {confidenceLevel}
            </span>
          </div>
        </div>
      </TooltipContent>
    </Tooltip>
  );
}
