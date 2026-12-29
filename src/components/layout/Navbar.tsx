import Link from "next/link";
import { cookies } from "next/headers";
import { ArrowUpRight, Compass } from "lucide-react";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { getLocale, messages } from "@/lib/i18n";

export async function Navbar() {
  const locale = getLocale((await cookies()).get("locale")?.value);
  const t = messages[locale].nav;
  return <header className="sticky top-0 z-50 border-b border-[#e8ebe5]/90 bg-[#fbfcf9]/90 backdrop-blur-xl">
    <div className="mx-auto flex h-[76px] max-w-[1380px] items-center justify-between px-5 sm:px-8 lg:px-12">
      <Link href="/" className="group flex items-center gap-3">
        <span className="flex size-10 items-center justify-center rounded-2xl bg-[#173b32] text-[#f4eee2] transition group-hover:rotate-[-5deg]"><Compass size={20} strokeWidth={1.6}/></span>
        <span className="leading-none"><span className="block font-heading text-[17px] font-semibold tracking-[-0.04em] text-[#17251f]">Info SOS</span><span className="mt-1 block text-[9px] font-semibold uppercase tracking-[0.25em] text-[#8a968d]">Mobility</span></span>
      </Link>
      <nav className="hidden items-center gap-9 text-[13px] font-medium text-[#657169] md:flex">
        <Link href="/destinations" className="transition hover:text-[#173b32]">{t.destinations}</Link>
        <Link href="/comparateur/pays" className="transition hover:text-[#173b32]">{t.compare}</Link>
        <Link href="/ressources" className="transition hover:text-[#173b32]">{t.resources}</Link>
      </nav>
      <div className="flex items-center gap-3 sm:gap-5">
        <LanguageSwitcher locale={locale}/>
        <Link href="/connexion" className="hidden text-[13px] font-semibold text-[#46564c] transition hover:text-[#173b32] sm:inline">{t.login}</Link>
        <Link href="/inscription" className="inline-flex items-center gap-2 rounded-xl bg-[#173b32] px-4 py-2.5 text-[12px] font-semibold text-white transition hover:bg-[#285346] sm:px-5">{t.signup}<ArrowUpRight size={14}/></Link>
      </div>
    </div>
  </header>;
}
