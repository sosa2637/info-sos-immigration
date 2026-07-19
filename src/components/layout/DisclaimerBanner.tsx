import React from 'react';

export function DisclaimerBanner() {
  return (
    <div className="bg-slate-900 text-slate-50 py-2 px-4 text-center text-sm sm:text-xs">
      <p className="max-w-7xl mx-auto flex items-center justify-center gap-2">
        <span className="font-bold text-amber-500">Important :</span>
        Nous ne sommes pas un organisme gouvernemental ni un cabinet d&apos;immigration. 
        Vérifiez toujours les informations sur les sites officiels.
      </p>
    </div>
  );
}
