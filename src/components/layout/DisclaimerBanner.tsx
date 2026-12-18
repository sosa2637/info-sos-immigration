import { cookies } from "next/headers";
import { getLocale, messages } from "@/lib/i18n";

export async function DisclaimerBanner() {
  const locale = getLocale((await cookies()).get("locale")?.value);
  return <div className="bg-slate-900 px-4 py-2 text-center text-xs text-slate-100"><p className="mx-auto max-w-7xl"><span className="font-bold text-amber-400">{locale === "fr" ? "À savoir :" : "Please note:"}</span> {messages[locale].disclaimer}</p></div>;
}
