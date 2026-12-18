import React from "react";
import Link from "next/link";
import { cookies } from "next/headers";
import { getLocale, messages } from "@/lib/i18n";

export async function Footer() {
  const locale = getLocale((await cookies()).get("locale")?.value);
  const t = messages[locale].footer;
  return (
    <footer className="mt-auto bg-slate-950 py-10 text-slate-300">
      <div className="container mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 md:grid-cols-3">
        <div><Link href="/" className="mb-3 block text-xl font-bold text-white">Info SOS Mobility</Link><p className="max-w-md text-sm leading-relaxed">{t.intro}</p></div>
        <div><h3 className="mb-3 font-semibold text-white">{t.explore}</h3><ul className="space-y-2 text-sm"><li><Link href="/destinations" className="hover:text-white">{messages[locale].nav.destinations}</Link></li><li><Link href="/comparateur/pays" className="hover:text-white">{t.compare}</Link></li><li><Link href="/ressources" className="hover:text-white">{t.resources}</Link></li><li><Link href="/dashboard" className="hover:text-white">{t.account}</Link></li></ul></div>
        <div><h3 className="mb-3 font-semibold text-white">{t.info}</h3><ul className="space-y-2 text-sm"><li><Link href="/a-propos" className="hover:text-white">{t.about}</Link></li><li><Link href="/contact" className="hover:text-white">{t.contact}</Link></li><li><Link href="/mentions-legales" className="hover:text-white">{t.legal}</Link></li><li><Link href="/politique-confidentialite" className="hover:text-white">{t.privacy}</Link></li></ul></div>
      </div>
      <div className="container mx-auto mt-8 max-w-7xl border-t border-slate-800 px-4 pt-6 text-xs text-slate-400"><p>{t.disclaimer}</p><p className="mt-3">© {new Date().getFullYear()} Info SOS Mobility. {t.rights}</p></div>
    </footer>
  );
}
