"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function LanguageSwitcher({ locale }: { locale: "fr" | "en" }) {
  const [busy, setBusy] = useState(false);
  const router = useRouter();
  async function changeLocale() {
    if (busy) return;
    setBusy(true);
    const next = locale === "fr" ? "en" : "fr";
    try {
      const response = await fetch("/api/locale", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ locale: next }) });
      if (!response.ok) throw new Error("Locale update failed");
      router.refresh();
    } finally {
      setBusy(false);
    }
  }
  return <button type="button" onClick={changeLocale} disabled={busy} aria-label={locale === "fr" ? "Switch to English" : "Passer en français"} className="rounded-lg border border-slate-300 px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 disabled:opacity-50">{locale === "fr" ? "EN" : "FR"}</button>;
}
