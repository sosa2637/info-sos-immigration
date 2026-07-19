import React from 'react';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12 mt-auto">
      <div className="container mx-auto px-4 max-w-7xl grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="col-span-1 md:col-span-2">
          <Link href="/" className="font-bold text-xl tracking-tight text-white mb-4 block">
            Info SOS Immigration
          </Link>
          <p className="text-sm leading-relaxed max-w-md mb-6">
            La plateforme d&apos;orientation et d&apos;aide à la décision pour les jeunes Africains. 
            Basée exclusivement sur des données officielles vérifiables.
          </p>
          <p className="text-xs text-amber-500 font-medium">
            ⚠️ Nous ne sommes pas un cabinet d&apos;immigration ni un organisme gouvernemental.
          </p>
        </div>
        
        <div>
          <h3 className="font-semibold text-white mb-4">Navigation</h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/destinations" className="hover:text-white transition-colors">Destinations</Link></li>
            <li><Link href="/comparateur" className="hover:text-white transition-colors">Comparateur</Link></li>
            <li><Link href="/quiz" className="hover:text-white transition-colors">Évaluer mon profil</Link></li>
            <li><Link href="/ressources/liens-officiels" className="hover:text-white transition-colors">Liens Officiels</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold text-white mb-4">Légal & Contact</h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/a-propos" className="hover:text-white transition-colors">À propos</Link></li>
            <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            <li><Link href="/mentions-legales" className="hover:text-white transition-colors">Mentions Légales</Link></li>
            <li><Link href="/politique-confidentialite" className="hover:text-white transition-colors">Confidentialité</Link></li>
          </ul>
        </div>
      </div>
      <div className="container mx-auto px-4 max-w-7xl mt-12 pt-8 border-t border-slate-800 text-xs text-center">
        <p>© {new Date().getFullYear()} Info SOS Immigration. Tous droits réservés.</p>
      </div>
    </footer>
  );
}
