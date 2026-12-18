import Link from "next/link";
import { ArrowRight, CheckCircle2, ClipboardList, Globe2, ShieldCheck } from "lucide-react";

const features = [
  { icon: ClipboardList, title: "Centralisez vos démarches", text: "Regroupez les étapes, les documents à préparer et les tâches liées à votre projet." },
  { icon: CheckCircle2, title: "Suivez votre progression", text: "Visualisez ce qui est à faire, ce qui est en cours et ce qui est terminé." },
  { icon: ShieldCheck, title: "Gardez le cap sur les sources", text: "Retrouvez des ressources utiles et vérifiez toujours les exigences auprès des organismes officiels." },
];

export default function Home() {
  return (
    <div className="bg-white">
      <section className="relative overflow-hidden bg-slate-950 px-4 py-24 text-white sm:py-32">
        <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-amber-500/10 blur-3xl" />
        <div className="relative mx-auto max-w-6xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-slate-200"><Globe2 size={16} /> Votre projet de mobilité, mieux organisé</p>
          <h1 className="mt-8 max-w-4xl text-4xl font-bold leading-tight tracking-tight sm:text-6xl">Préparez votre mobilité internationale avec plus de clarté.</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">Un espace personnel pour structurer vos démarches, organiser vos échéances et suivre votre progression, étape après étape.</p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link href="/inscription" className="inline-flex items-center justify-center gap-2 rounded-lg bg-amber-500 px-7 py-4 font-semibold text-slate-950 transition hover:bg-amber-400">Créer mon espace <ArrowRight size={18} /></Link>
            <Link href="/destinations" className="inline-flex items-center justify-center rounded-lg border border-white/20 px-7 py-4 font-semibold text-white transition hover:bg-white/10">Explorer les destinations</Link>
          </div>
          <p className="mt-5 text-xs text-slate-400">Gratuit pour commencer · Vos projets restent dans votre espace personnel</p>
        </div>
      </section>

      <section className="px-4 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-amber-600">Un parcours plus lisible</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Tout votre projet au même endroit.</h2>
            <p className="mt-4 leading-relaxed text-slate-600">La mobilité internationale implique de nombreuses étapes. Info SOS Mobility vous aide à les organiser sans vous promettre de visa, d’admission ou de résultat administratif.</p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {features.map(({ icon: Icon, title, text }) => (
              <article key={title} className="rounded-2xl border border-slate-200 bg-slate-50 p-7">
                <div className="inline-flex rounded-xl bg-white p-3 text-amber-600 shadow-sm"><Icon size={24} /></div>
                <h3 className="mt-5 text-lg font-bold text-slate-950">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-50 px-4 py-16">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div><h2 className="text-2xl font-bold text-slate-950">Prêt à structurer votre projet ?</h2><p className="mt-2 text-slate-600">Créez votre compte et retrouvez votre espace personnel.</p></div>
          <Link href="/inscription" className="inline-flex items-center gap-2 rounded-lg bg-slate-950 px-6 py-3 font-semibold text-white hover:bg-slate-800">Commencer <ArrowRight size={18} /></Link>
        </div>
      </section>
    </div>
  );
}