import Link from "next/link";
import { cookies } from "next/headers";
import { RegisterForm } from "@/components/auth/RegisterForm";
import { getLocale, messages } from "@/lib/i18n";

export default async function RegisterPage() {
  const locale = getLocale((await cookies()).get("locale")?.value);
  const t = messages[locale].auth;
  return <main className="min-h-[75vh] bg-slate-50 px-4 py-16"><div className="mx-auto max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm"><p className="text-sm font-semibold uppercase tracking-wider text-amber-600">Info SOS Mobility</p><h1 className="mt-3 text-3xl font-bold text-slate-950">{t.signupTitle}</h1><p className="mt-2 text-sm text-slate-600">{t.signupBody}</p><RegisterForm locale={locale} /><p className="mt-6 text-center text-sm text-slate-600">{t.hasAccount} <Link className="font-semibold text-slate-950 underline" href="/connexion">{t.login}</Link></p></div></main>;
}
