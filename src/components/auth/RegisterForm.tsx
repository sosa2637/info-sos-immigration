"use client";

import { FormEvent, useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

export function RegisterForm() {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const router = useRouter();

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    const data = new FormData(event.currentTarget);
    const response = await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: data.get("name"), email: data.get("email"), password: data.get("password") }),
    });
    const result = await response.json();
    if (!response.ok) {
      setError(result.error ?? "Une erreur est survenue.");
      setBusy(false);
      return;
    }
    const login = await signIn("credentials", { email: data.get("email"), password: data.get("password"), redirect: false });
    setBusy(false);
    if (login?.error) {
      router.push("/connexion");
      return;
    }
    router.push("/dashboard");
    router.refresh();
  }

  return (
    <form onSubmit={submit} className="mt-8 space-y-5">
      <label className="block text-sm font-medium text-slate-700">Nom complet
        <input name="name" required minLength={2} maxLength={80} autoComplete="name" className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-slate-900" />
      </label>
      <label className="block text-sm font-medium text-slate-700">Adresse e-mail
        <input name="email" type="email" required autoComplete="email" className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-slate-900" />
      </label>
      <label className="block text-sm font-medium text-slate-700">Mot de passe
        <input name="password" type="password" required minLength={10} maxLength={128} autoComplete="new-password" className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-slate-900" />
        <span className="mt-1 block text-xs text-slate-500">10 caractères minimum.</span>
      </label>
      {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
      <button disabled={busy} className="w-full rounded-lg bg-slate-950 px-4 py-3 font-semibold text-white hover:bg-slate-800 disabled:opacity-60">{busy ? "Création…" : "Créer mon compte"}</button>
      <p className="text-xs leading-relaxed text-slate-500">En créant un compte, tu acceptes nos conditions d’utilisation et notre politique de confidentialité.</p>
    </form>
  );
}