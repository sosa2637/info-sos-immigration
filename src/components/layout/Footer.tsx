import Link from "next/link";
import { cookies } from "next/headers";
import { ArrowUpRight, Compass } from "lucide-react";
import { getLocale, messages } from "@/lib/i18n";

export async function Footer() {
  const locale = getLocale((await cookies()).get("locale")?.value);
  const t = messages[locale].footer;
  return <footer className="mt-auto bg-[#142d26] text-[#d8e0d8]">
    <div className="mx-auto grid max-w-[1380px] gap-12 px-5 py-16 sm:px-8 md:grid-cols-[1.5fr_1fr_1fr] lg:px-12 lg:py-20">
      <div><Link href="/" className="inline-flex items-center gap-3"><span className="flex size-10 items-center justify-center rounded-2xl bg-white/10 text-[#e7c99f]"><Compass size={19}/></span><span className="font-heading text-lg font-semibold tracking-tight text-white">Info SOS Mobility</span></Link><p className="mt-6 max-w-sm text-[13px] leading-7 text-[#aebdb2]">{t.intro}</p></div>
      <div><h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#d7b88f]">{t.explore}</h3><ul className="mt-5 space-y-3 text-[13px] text-[#c2cec4]"><li><Link href="/destinations" className="hover:text-white">{messages[locale].nav.destinations}</Link></li><li><Link href="/comparateur/pays" className="hover:text-white">{t.compare}</Link></li><li><Link href="/ressources" className="hover:text-white">{t.resources}</Link></li><li><Link href="/dashboard" className="hover:text-white">{t.account}</Link></li></ul></div>
      <div><h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#d7b88f]">{t.info}</h3><ul className="mt-5 space-y-3 text-[13px] text-[#c2cec4]"><li><Link href="/a-propos" className="hover:text-white">{t.about}</Link></li><li><Link href="/contact" className="hover:text-white">{t.contact}</Link></li><li><Link href="/mentions-legales" className="hover:text-white">{t.legal}</Link></li><li><Link href="/politique-confidentialite" className="hover:text-white">{t.privacy}</Link></li></ul></div>
    </div>
    <div className="border-t border-white/10"><div className="mx-auto flex max-w-[1380px] flex-col gap-4 px-5 py-6 text-[10px] leading-5 text-[#9eafa3] sm:px-8 md:flex-row md:items-center md:justify-between lg:px-12"><p className="max-w-3xl">{t.disclaimer}</p><p className="shrink-0">© {new Date().getFullYear()} Info SOS Mobility. {t.rights}</p></div></div>
  </footer>;
}
