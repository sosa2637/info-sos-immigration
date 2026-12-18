import React from "react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-auto bg-slate-950 py-10 text-slate-300">
      <div className="container mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 md:grid-cols-3">
        <div>
          <Link href="/" className="mb-3 block text-xl font-bold text-white">Info SOS Mobility</Link>
          <p className="max-w-md text-sm leading-relaxed">Un espace pour organiser, suivre et préparer votre projet de mobilité internationale, avec des informations et des ressources à vérifier auprès des sources officielles.</p>
        </div>
        <div>
          <h3 className="mb-3 font-semibold text-white">Explorer</h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/destinations" className="hover:text-white">Destinations</Link></li>
            <li><Link href="/comparateur/pays" className="hover:text-white">Comparateur</Link></li>
            <li><Link href="/ressources" className="hover:text-white">Ressources officielles</Link></li>
            <li><Link href="/dashboard" className="hover:text-white">Mon espace</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="mb-3 font-semibold text-white">Informations</h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/a-propos" className="hover:text-white">À propos</Link></li>
            <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
            <li><Link href="/mentions-legales" className="hover:text-white">Mentions légales</Link></li>
            <li><Link href="/politique-confidentialite" className="hover:text-white">Confidentialité</Link></li>
          </ul>
        </div>
      </div>
      <div className="container mx-auto mt-8 max-w-7xl border-t border-slate-800 px-4 pt-6 text-xs text-slate-400">
        <p>Info SOS Mobility n’est ni un organisme gouvernemental ni un cabinet de conseil juridique en immigration. Vérifiez toujours les exigences auprès des autorités compétentes.</p>
        <p className="mt-3">© {new Date().getFullYear()} Info SOS Mobility. Tous droits réservés.</p>
      </div>
    </footer>
  );
}