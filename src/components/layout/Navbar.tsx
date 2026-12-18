import React from "react";
import Link from "next/link";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/90 backdrop-blur-md">
      <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <div className="flex items-center gap-7">
          <Link href="/" className="flex items-center gap-2 text-xl font-bold tracking-tight text-slate-950">
            <span className="text-2xl">🌍</span> Info SOS Mobility
          </Link>
          <nav className="hidden items-center gap-5 text-sm font-medium text-slate-600 md:flex">
            <Link href="/destinations" className="hover:text-slate-950">Destinations</Link>
            <Link href="/comparateur/pays" className="hover:text-slate-950">Comparer</Link>
            <Link href="/ressources" className="hover:text-slate-950">Ressources</Link>
          </nav>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/connexion" className="text-sm font-semibold text-slate-700 hover:text-slate-950">Connexion</Link>
          <Link href="/inscription" className="rounded-lg bg-slate-950 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800">Créer un compte</Link>
        </div>
      </div>
    </header>
  );
}