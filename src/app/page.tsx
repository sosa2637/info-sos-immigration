import Link from "next/link";
import { cookies } from "next/headers";
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Compass, Globe2, MoveUpRight, ShieldCheck, Sparkles } from "lucide-react";
import { getLocale, messages } from "@/lib/i18n";

export default async function Home() {
  const locale = getLocale((await cookies()).get("locale")?.value);
  const t = messages[locale].home;
  const en = locale === "en";
  const steps = en ? ["Clarify your destination", "Organize your next steps", "Move forward with confidence"] : ["Clarifiez votre destination", "Organisez vos prochaines étapes", "Avancez avec confiance"];
  return <div className="overflow-hidden bg-[#f7f7f3]">
    <section className="bg-[#f7f7f3]">
      <div className="mx-auto grid max-w-[1240px] items-center gap-14 px-5 py-20 sm:px-8 lg:grid-cols-[1.05fr_.95fr] lg:gap-20 lg:px-12 lg:py-28">
        <div className="max-w-[620px]">
          <p className="mb-6 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8a704f]">{en ? "A clearer way to plan your move" : "Un espace pour organiser votre mobilité"}</p>
          <h1 className="font-heading text-[clamp(2.8rem,5.6vw,5rem)] font-medium leading-[1.04] tracking-[-0.055em] text-[#19382f]">
            {en ? <>Plan your next move.<br/><span className="italic text-[#8a704f]">One step at a time.</span></> : <>Préparez votre projet.<br/><span className="italic text-[#8a704f]">Une étape à la fois.</span></>}
          </h1>
          <p className="mt-7 max-w-[490px] text-[15px] leading-8 text-[#626e66]">{en ? "Bring your destinations, documents and deadlines together in one practical space. Know what to prepare and what comes next." : "Rassemblez vos destinations, documents et échéances dans un espace pratique. Sachez quoi préparer et quelle sera la prochaine étape."}</p>
          <div className="mt-9 flex flex-wrap items-center gap-5">
            <Link href="/inscription" className="inline-flex items-center gap-3 rounded-lg bg-[#193f34] px-5 py-3.5 text-[13px] font-semibold text-white transition hover:bg-[#285346]">{en ? "Create my space" : "Créer mon espace"}<ArrowUpRight size={15}/></Link>
            <Link href="/destinations" className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#365247] transition hover:text-[#8a704f]">{en ? "Explore destinations" : "Explorer les destinations"}<ArrowRight size={15}/></Link>
          </div>
          <p className="mt-8 text-[12px] leading-6 text-[#7a857d]">{en ? "Practical information and organization tools — not legal advice." : "Des informations pratiques et des outils d’organisation — pas un conseil juridique."}</p>
        </div>
        <div className="mx-auto w-full max-w-[490px]">
          <div className="rounded-2xl border border-[#e2e6df] bg-white p-6 shadow-[0_14px_45px_rgba(28,49,39,0.06)] sm:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-[#edf0eb] pb-5">
              <div><p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#879188]">{en ? "Your workspace" : "Votre espace"}</p><h2 className="mt-2 font-heading text-2xl font-medium text-[#203b31]">{en ? "My mobility project" : "Mon projet de mobilité"}</h2></div>
              <span className="rounded-md bg-[#edf3ee] px-2.5 py-1.5 text-[10px] font-semibold text-[#365d49]">{en ? "In progress" : "En préparation"}</span>
            </div>
            <div className="py-6">
              <div className="mb-3 flex items-center justify-between text-[12px]"><span className="font-medium text-[#43544a]">{en ? "Preparation" : "Préparation"}</span><span className="text-[#7c887f]">2/5</span></div>
              <div className="h-1.5 overflow-hidden rounded-full bg-[#edf0eb]"><div className="h-full w-[40%] rounded-full bg-[#547b65]"/></div>
            </div>
            <div className="space-y-0">
              {[
                {title: en ? "Define my destination" : "Définir ma destination", state: "done"},
                {title: en ? "Check official requirements" : "Consulter les conditions officielles", state: "done"},
                {title: en ? "Prepare my documents" : "Préparer mes documents", state: "next"},
                {title: en ? "Plan my key dates" : "Planifier mes échéances", state: "later"},
              ].map((item,index)=><div key={item.title} className="flex items-center gap-4 border-t border-[#edf0eb] py-4">
                <span className={item.state==="done" ? "flex size-7 items-center justify-center rounded-full bg-[#eaf1eb] text-[#41664f]" : item.state==="next" ? "flex size-7 items-center justify-center rounded-full border border-[#c6d3c8] text-[#41664f]" : "flex size-7 items-center justify-center rounded-full border border-[#e2e7e1] text-[#a1aaa2]"}>{item.state==="done" ? <Check size={14}/> : <span className="text-[11px]">{index+1}</span>}</span>
                <span className={item.state==="next" ? "text-[13px] font-semibold text-[#263e32]" : "text-[13px] text-[#68756c]"}>{item.title}</span>
                {item.state==="next" && <span className="ml-auto text-[10px] font-semibold text-[#8a704f]">{en ? "Next" : "À faire"}</span>}
              </div>)}
            </div>
            <div className="mt-5 rounded-lg bg-[#f7f8f4] px-4 py-3 text-[11px] leading-5 text-[#6d786f]">{en ? "A simple overview to help you stay organized." : "Une vue simple pour garder le fil de vos démarches."}</div>
          </div>
        </div>
      </div>
    </section>
    <section className="mx-auto max-w-[1380px] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
      <div className="grid gap-14 lg:grid-cols-[.85fr_1.15fr] lg:gap-24"><div><p className="editorial-kicker">{t.section}</p><h2 className="editorial-title mt-5 max-w-md text-4xl leading-[1.08] sm:text-5xl">{t.heading}</h2><p className="mt-6 max-w-md text-[14px] leading-8 text-[#69756e]">{t.body}</p><Link href="/inscription" className="mt-8 inline-flex items-center gap-3 text-[13px] font-semibold text-[#173b32] hover:text-[#8a6a45]">{en ? "Start planning" : "Commencer à planifier"}<MoveUpRight size={16}/></Link></div>
        <div className="divide-y divide-[#e1e6de] border-y border-[#e1e6de]">{steps.map((step,index)=><div key={step} className="flex items-center gap-6 py-7 sm:gap-9"><span className="font-heading text-2xl font-light text-[#b4a184]">0{index+1}</span><p className="flex-1 font-heading text-xl font-medium tracking-tight text-[#263b30] sm:text-2xl">{step}</p><span className="flex size-9 items-center justify-center rounded-full border border-[#dce3da] text-[#6d8575]"><Check size={15}/></span></div>)}</div>
      </div>
    </section>
    <section className="bg-[#eeefe8]"><div className="mx-auto grid max-w-[1380px] gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[1fr_1fr] lg:items-center lg:px-12 lg:py-24"><div><p className="editorial-kicker">{en ? "Thoughtfully designed" : "Pensé avec intention"}</p><h2 className="editorial-title mt-5 max-w-lg text-4xl leading-tight sm:text-5xl">{en ? "Clarity for the details. Confidence for the journey." : "De la clarté dans les détails. De la sérénité pour avancer."}</h2></div><div className="grid gap-7 sm:grid-cols-2"><div className="border-l border-[#c8d1c5] pl-5"><Globe2 className="text-[#8d704e]" size={20}/><h3 className="mt-4 font-heading text-lg font-semibold text-[#243c30]">{en ? "Your journey, centralized" : "Votre parcours centralisé"}</h3><p className="mt-2 text-[13px] leading-7 text-[#69756e]">{en ? "Keep your destinations, steps and deadlines together." : "Retrouvez vos destinations, étapes et échéances au même endroit."}</p></div><div className="border-l border-[#c8d1c5] pl-5"><Sparkles className="text-[#8d704e]" size={20}/><h3 className="mt-4 font-heading text-lg font-semibold text-[#243c30]">{en ? "A calmer way to plan" : "Une organisation plus simple"}</h3><p className="mt-2 text-[13px] leading-7 text-[#69756e]">{en ? "A clean overview to help you focus on what matters next." : "Une vue d’ensemble épurée pour vous concentrer sur l’essentiel."}</p></div></div></div></section>
    <section className="px-5 py-24 text-center sm:px-8 lg:py-28"><p className="editorial-kicker">{en ? "Your next chapter starts here" : "Votre prochain chapitre commence ici"}</p><h2 className="editorial-title mx-auto mt-5 max-w-2xl text-4xl leading-tight sm:text-5xl">{t.cta}</h2><p className="mx-auto mt-5 max-w-lg text-[14px] leading-7 text-[#69756e]">{t.ctaBody}</p><Link href="/inscription" className="button-primary mt-8">{t.begin}<ArrowUpRight size={16}/></Link></section>
  </div>;
}
