import Link from "next/link";
import { LoginForm } from "@/components/auth/LoginForm";

export default function LoginPage() {
  return (
    <main className="min-h-[75vh] bg-slate-50 px-4 py-16">
      <div className="mx-auto max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-wider text-amber-600">Info SOS Mobility</p>
        <h1 className="mt-3 text-3xl font-bold text-slate-950">Bon retour</h1>
        <p className="mt-2 text-sm text-slate-600">Connecte-toi pour retrouver tes projets de mobilité.</p>
        <LoginForm />
        <p className="mt-6 text-center text-sm text-slate-600">Pas encore de compte ? <Link className="font-semibold text-slate-950 underline" href="/inscription">Créer un compte</Link></p>
      </div>
    </main>
  );
}