"use client";
import { FormEvent, useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

export function LoginForm({ locale }: { locale: "fr" | "en" }) {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const router = useRouter();
  const en = locale === "en";
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setError("");
    const data = new FormData(event.currentTarget);
    const result = await signIn("credentials", { email: data.get("email"), password: data.get("password"), redirect: false });
    setBusy(false);
    if (result?.error) { setError(en ? "Incorrect email address or password." : "Adresse e-mail ou mot de passe incorrect."); return; }
    router.push("/dashboard"); router.refresh();
  }
  return <form onSubmit={submit} className="mt-8 space-y-5">
    <label className="block text-sm font-medium text-slate-700">{en ? "Email address" : "Adresse e-mail"}<input name="email" type="email" required autoComplete="email" className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-slate-900" /></label>
    <label className="block text-sm font-medium text-slate-700">{en ? "Password" : "Mot de passe"}<input name="password" type="password" required autoComplete="current-password" className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-slate-900" /></label>
    {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
    <button disabled={busy} className="w-full rounded-lg bg-slate-950 px-4 py-3 font-semibold text-white hover:bg-slate-800 disabled:opacity-60">{busy ? (en ? "Signing in…" : "Connexion…") : (en ? "Log in" : "Se connecter")}</button>
  </form>;
}
