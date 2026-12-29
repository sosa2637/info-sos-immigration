import { cookies } from "next/headers";
import { getLocale, messages } from "@/lib/i18n";

export async function DisclaimerBanner() {
  const locale = getLocale((await cookies()).get("locale")?.value);
  return <div className="border-b border-[#e5e8e1] bg-[#f0f2ec] px-4 py-2.5 text-center text-[10px] leading-relaxed tracking-wide text-[#69756e]"><p className="mx-auto max-w-5xl"><span className="mr-2 font-bold uppercase tracking-[0.16em] text-[#9b754b]">{locale === "fr" ? "Information" : "Notice"}</span>{messages[locale].disclaimer}</p></div>;
}
