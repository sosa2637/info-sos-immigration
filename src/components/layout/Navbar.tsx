import React from 'react';
import Link from 'next/link';

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between max-w-7xl">
        <div className="flex items-center gap-6">
          <Link href="/" className="font-bold text-xl tracking-tight text-slate-900 flex items-center gap-2">
            <span className="text-2xl">🌐</span>
            Info SOS Immigration
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <Link href="/destinations" className="hover:text-slate-900 transition-colors">Destinations</Link>
            <Link href="/profil" className="hover:text-slate-900 transition-colors">Par Profil</Link>
            <Link href="/comparateur" className="hover:text-slate-900 transition-colors">Comparateur</Link>
            <Link href="/ressources" className="hover:text-slate-900 transition-colors">Ressources</Link>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/premium" className="hidden sm:block text-sm font-medium text-amber-600 hover:text-amber-700 transition-colors">
            Services Premium
          </Link>
          <Link href="/quiz" className="bg-slate-900 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-slate-800 transition-colors">
            Évaluer mon profil
          </Link>
        </div>
      </div>
    </header>
  );
}
